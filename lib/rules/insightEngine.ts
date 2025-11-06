import type { MarketDatum, Insight, ConfidenceLevel } from "../types";
import {
  calculateAvgYoYGrowth,
  calculateCompetitorShare,
  groupByService,
  groupByRegion,
  classifySegment,
} from "../utils/metrics";

/**
 * Rule Engine for generating actionable insights
 * Each rule checks specific conditions and generates insights
 */

interface RuleResult {
  triggered: boolean;
  insight?: Insight;
}

/**
 * Rule 1: Fastest-Growing Service
 * IF avgYoY(service) = max(all services)
 * THEN "Fastest-growing service: {service} at {x}% avg YoY—lean GTM and case studies here."
 */
export function rule_FastestGrowingService(data: MarketDatum[]): RuleResult {
  const serviceGroups = groupByService(data);
  let maxGrowth = -Infinity;
  let fastestService = "";

  serviceGroups.forEach((serviceData, service) => {
    const avgGrowth = calculateAvgYoYGrowth(serviceData);
    if (avgGrowth > maxGrowth) {
      maxGrowth = avgGrowth;
      fastestService = service;
    }
  });

  if (maxGrowth > 0) {
    return {
      triggered: true,
      insight: {
        id: "rule-fastest-service",
        title: "Fastest-Growing Service",
        message: `${fastestService} is growing at ${maxGrowth.toFixed(
          1
        )}% avg YoY—lean GTM and case studies here.`,
        priority: "high",
        confidence: determineConfidence(data),
        sources: extractUniqueSources(data),
        tags: ["growth", "opportunity", fastestService],
      },
    };
  }

  return { triggered: false };
}

/**
 * Rule 2: Regional Outlier
 * IF avgYoY(service, region) ≥ avgYoY(service, global) + 2pp
 * THEN "{region} over-indexes in {service} growth—prioritize pipeline generation."
 */
export function rule_RegionalOutlier(data: MarketDatum[]): RuleResult {
  const insights: Insight[] = [];
  const serviceGroups = groupByService(data);

  serviceGroups.forEach((serviceData, service) => {
    const globalAvgGrowth = calculateAvgYoYGrowth(serviceData);
    const regionGroups = groupByRegion(serviceData);

    regionGroups.forEach((regionData, region) => {
      const regionalAvgGrowth = calculateAvgYoYGrowth(regionData);

      if (regionalAvgGrowth >= globalAvgGrowth + 2) {
        insights.push({
          id: `rule-regional-outlier-${region}-${service}`,
          title: "Regional Growth Outlier",
          message: `${region} over-indexes in ${service} growth (${regionalAvgGrowth.toFixed(
            1
          )}% vs ${globalAvgGrowth.toFixed(
            1
          )}% global)—prioritize pipeline generation.`,
          priority: "high",
          confidence: determineConfidence(regionData),
          sources: extractUniqueSources(regionData),
          tags: ["regional", "growth", region, service],
        });
      }
    });
  });

  if (insights.length > 0) {
    return { triggered: true, insight: insights[0] }; // Return first for now
  }

  return { triggered: false };
}

/**
 * Rule 3: Share vs Growth Mismatch
 * IF competitorShare ≥ 25% AND avgYoY ≤ 3%
 * THEN "Leader is stagnating; disruptive positioning opportunity."
 */
export function rule_ShareGrowthMismatch(data: MarketDatum[]): RuleResult {
  const shares = calculateCompetitorShare(data);
  const insights: Insight[] = [];

  Object.entries(shares).forEach(([competitor, share]) => {
    if (share >= 25) {
      const competitorData = data.filter((d) => d.competitor === competitor);
      const avgGrowth = calculateAvgYoYGrowth(competitorData);

      if (avgGrowth <= 3) {
        insights.push({
          id: `rule-share-mismatch-${competitor}`,
          title: "Market Leader Stagnation",
          message: `${competitor} holds ${share.toFixed(
            1
          )}% share but growing at only ${avgGrowth.toFixed(
            1
          )}%—disruptive positioning opportunity.`,
          priority: "high",
          confidence: determineConfidence(competitorData),
          sources: extractUniqueSources(competitorData),
          tags: ["competitive", "opportunity", competitor],
        });
      }
    }
  });

  if (insights.length > 0) {
    return { triggered: true, insight: insights[0] };
  }

  return { triggered: false };
}

/**
 * Rule 4: New Bet Flag
 * IF AI share < 10% AND avgYoY(AI) ≥ 8% in region
 * THEN "Underserved AI demand—craft POV + pilot offers."
 */
export function rule_NewBetFlag(data: MarketDatum[]): RuleResult {
  const insights: Insight[] = [];
  const regionGroups = groupByRegion(data);

  regionGroups.forEach((regionData, region) => {
    const aiData = regionData.filter((d) => d.service === "AI");
    const totalRevenue = regionData.reduce((sum, d) => sum + d.revenueUSD, 0);
    const aiRevenue = aiData.reduce((sum, d) => sum + d.revenueUSD, 0);
    const aiShare = totalRevenue > 0 ? (aiRevenue / totalRevenue) * 100 : 0;
    const aiGrowth = calculateAvgYoYGrowth(aiData);

    if (aiShare < 10 && aiGrowth >= 8) {
      insights.push({
        id: `rule-new-bet-${region}`,
        title: "Underserved AI Opportunity",
        message: `${region}: AI is ${aiShare.toFixed(
          1
        )}% of market but growing ${aiGrowth.toFixed(
          1
        )}%—craft POV + pilot offers.`,
        priority: "high",
        confidence: determineConfidence(aiData),
        sources: extractUniqueSources(aiData),
        tags: ["AI", "opportunity", region, "whitespace"],
      });
    }
  });

  if (insights.length > 0) {
    return { triggered: true, insight: insights[0] };
  }

  return { triggered: false };
}

/**
 * Rule 5: Confidence Badge
 * IF sources < 2 OR latestSourceAge > 18 months
 * THEN Display "Low Confidence" badge
 */
export function rule_ConfidenceBadge(data: MarketDatum[]): RuleResult {
  const sources = extractUniqueSources(data);
  const latestYear = Math.max(...data.map((d) => d.year));
  const currentYear = new Date().getFullYear();
  const sourceAge = currentYear - latestYear;

  let confidence: ConfidenceLevel = "High";
  let message = "Data confidence is high with multiple recent sources.";

  if (sources.length < 2) {
    confidence = "Low";
    message = "Limited data sources—validate before strategic decisions.";
  } else if (sourceAge > 1.5) {
    confidence = "Medium";
    message = `Data is ${sourceAge.toFixed(
      1
    )} years old—consider refreshing sources.`;
  } else if (sources.length < 3) {
    confidence = "Medium";
    message = "Moderate confidence—additional sources recommended.";
  }

  if (confidence !== "High") {
    return {
      triggered: true,
      insight: {
        id: "rule-confidence",
        title: "Data Confidence Assessment",
        message,
        priority: confidence === "Low" ? "high" : "medium",
        confidence,
        sources,
        tags: ["data-quality", "confidence"],
      },
    };
  }

  return { triggered: false };
}

/**
 * Rule 6: Acceleration Signal
 * IF YoY(current) - YoY(previous) ≥ 3pp
 * THEN "Service/competitor showing acceleration"
 */
export function rule_AccelerationSignal(data: MarketDatum[]): RuleResult {
  const insights: Insight[] = [];
  const serviceGroups = groupByService(data);

  serviceGroups.forEach((serviceData, service) => {
    const years = [...new Set(serviceData.map((d) => d.year))].sort();
    if (years.length < 2) return;

    const currentYear = years[years.length - 1];
    const previousYear = years[years.length - 2];

    const currentData = serviceData.filter((d) => d.year === currentYear);
    const previousData = serviceData.filter((d) => d.year === previousYear);

    const currentGrowth = calculateAvgYoYGrowth(currentData);
    const previousGrowth = calculateAvgYoYGrowth(previousData);

    if (currentGrowth - previousGrowth >= 3) {
      insights.push({
        id: `rule-acceleration-${service}`,
        title: "Growth Acceleration Detected",
        message: `${service} accelerating: ${previousGrowth.toFixed(
          1
        )}% → ${currentGrowth.toFixed(1)}% YoY. Double down on GTM.`,
        priority: "high",
        confidence: determineConfidence(currentData),
        sources: extractUniqueSources(currentData),
        tags: ["acceleration", "momentum", service],
      });
    }
  });

  if (insights.length > 0) {
    return { triggered: true, insight: insights[0] };
  }

  return { triggered: false };
}

/**
 * Rule 7: Segment Saturation Warning
 * IF avgYoY < 3% AND segment = "Mature"
 * THEN "Mature segment—shift to adjacent markets"
 */
export function rule_SegmentSaturation(data: MarketDatum[]): RuleResult {
  const insights: Insight[] = [];
  const serviceGroups = groupByService(data);

  serviceGroups.forEach((serviceData, service) => {
    const avgGrowth = calculateAvgYoYGrowth(serviceData);
    const tag = classifySegment(avgGrowth);

    if (tag === "Watch" && avgGrowth < 3) {
      insights.push({
        id: `rule-saturation-${service}`,
        title: "Segment Saturation Risk",
        message: `${service} growing at only ${avgGrowth.toFixed(
          1
        )}%—consider adjacent markets or innovation plays.`,
        priority: "medium",
        confidence: determineConfidence(serviceData),
        sources: extractUniqueSources(serviceData),
        tags: ["risk", "saturation", service],
      });
    }
  });

  if (insights.length > 0) {
    return { triggered: true, insight: insights[0] };
  }

  return { triggered: false };
}

/**
 * Execute all rules and return triggered insights
 */
export function executeRules(data: MarketDatum[]): Insight[] {
  const rules = [
    rule_FastestGrowingService,
    rule_RegionalOutlier,
    rule_ShareGrowthMismatch,
    rule_NewBetFlag,
    rule_ConfidenceBadge,
    rule_AccelerationSignal,
    rule_SegmentSaturation,
  ];

  const insights: Insight[] = [];

  rules.forEach((rule) => {
    const result = rule(data);
    if (result.triggered && result.insight) {
      insights.push(result.insight);
    }
  });

  // Sort by priority
  return insights.sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
}

/**
 * Helper: Determine confidence level based on data characteristics
 */
function determineConfidence(data: MarketDatum[]): ConfidenceLevel {
  const sources = extractUniqueSources(data);
  const latestYear = Math.max(...data.map((d) => d.year));
  const currentYear = new Date().getFullYear();
  const age = currentYear - latestYear;

  if (sources.length >= 3 && age <= 1) return "High";
  if (sources.length >= 2 && age <= 1.5) return "High";
  if (sources.length >= 2 || age <= 2) return "Medium";
  return "Low";
}

/**
 * Helper: Extract unique sources from dataset
 */
function extractUniqueSources(data: MarketDatum[]): string[] {
  const sources = new Set<string>();
  data.forEach((item) => {
    item.source.split(";").forEach((s) => sources.add(s.trim()));
  });
  return Array.from(sources);
}
