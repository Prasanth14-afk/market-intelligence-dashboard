import type {
  MarketDatum,
  DashboardFilters,
  KPIMetrics,
  ServiceLine,
  Region,
  SegmentTag,
} from "../types";

/**
 * Calculate CAGR (Compound Annual Growth Rate)
 * Formula: ((endValue / startValue)^(1/years) - 1) * 100
 */
export function calculateCAGR(
  startValue: number,
  endValue: number,
  years: number
): number {
  if (startValue === 0 || years === 0) return 0;
  const cagr = (Math.pow(endValue / startValue, 1 / years) - 1) * 100;
  return Math.round(cagr * 100) / 100;
}

/**
 * Calculate average YoY growth for a dataset
 */
export function calculateAvgYoYGrowth(data: MarketDatum[]): number {
  if (data.length === 0) return 0;
  const sum = data.reduce((acc, item) => acc + item.yoyGrowthPct, 0);
  return Math.round((sum / data.length) * 10) / 10;
}

/**
 * Calculate total revenue for filtered data
 */
export function calculateTotalRevenue(data: MarketDatum[]): number {
  return data.reduce((sum, item) => sum + item.revenueUSD, 0);
}

/**
 * Get top N competitors by revenue
 */
export function getTopCompetitors(
  data: MarketDatum[],
  n: number = 3
): Array<{ competitor: string; revenue: number; share: number }> {
  const competitorRevenue = new Map<string, number>();

  data.forEach((item) => {
    const current = competitorRevenue.get(item.competitor) || 0;
    competitorRevenue.set(item.competitor, current + item.revenueUSD);
  });

  const totalRevenue = Array.from(competitorRevenue.values()).reduce(
    (a, b) => a + b,
    0
  );

  const sorted = Array.from(competitorRevenue.entries())
    .map(([competitor, revenue]) => ({
      competitor,
      revenue: Math.round(revenue),
      share: totalRevenue > 0 ? Math.round((revenue / totalRevenue) * 1000) / 10 : 0,
    }))
    .sort((a, b) => b.revenue - a.revenue);

  return sorted.slice(0, n);
}

/**
 * Get fastest-growing service line
 */
export function getFastestGrowingService(
  data: MarketDatum[]
): { service: ServiceLine; growth: number } | null {
  const serviceGrowth = new Map<ServiceLine, number[]>();

  data.forEach((item) => {
    const growthArray = serviceGrowth.get(item.service) || [];
    growthArray.push(item.yoyGrowthPct);
    serviceGrowth.set(item.service, growthArray);
  });

  let maxGrowth = -Infinity;
  let fastestService: ServiceLine | null = null;

  serviceGrowth.forEach((growthArray, service) => {
    const avgGrowth =
      growthArray.reduce((a, b) => a + b, 0) / growthArray.length;
    if (avgGrowth > maxGrowth) {
      maxGrowth = avgGrowth;
      fastestService = service;
    }
  });

  if (!fastestService) return null;

  return {
    service: fastestService,
    growth: Math.round(maxGrowth * 10) / 10,
  };
}

/**
 * Filter market data based on dashboard filters
 */
export function filterMarketData(
  data: MarketDatum[],
  filters: DashboardFilters
): MarketDatum[] {
  return data.filter((item) => {
    const yearMatch =
      filters.years.length === 0 || filters.years.includes(item.year);
    const regionMatch =
      filters.regions.length === 0 || filters.regions.includes(item.region);
    const serviceMatch =
      filters.services.length === 0 || filters.services.includes(item.service);
    const competitorMatch =
      filters.competitors.length === 0 ||
      filters.competitors.includes(item.competitor);

    return yearMatch && regionMatch && serviceMatch && competitorMatch;
  });
}

/**
 * Calculate KPI metrics from filtered data
 */
export function calculateKPIs(data: MarketDatum[]): KPIMetrics {
  const marketSize = calculateTotalRevenue(data);
  const avgYoyGrowth = calculateAvgYoYGrowth(data);
  const topCompetitors = getTopCompetitors(data, 3);
  const fastestGrowingService = getFastestGrowingService(data) || {
    service: "Cloud" as ServiceLine,
    growth: 0,
  };

  return {
    marketSize: Math.round(marketSize),
    avgYoyGrowth,
    topCompetitors,
    fastestGrowingService,
  };
}

/**
 * Calculate competitor market share
 */
export function calculateCompetitorShare(
  data: MarketDatum[]
): Record<string, number> {
  const competitorRevenue = new Map<string, number>();
  let totalRevenue = 0;

  data.forEach((item) => {
    const current = competitorRevenue.get(item.competitor) || 0;
    competitorRevenue.set(item.competitor, current + item.revenueUSD);
    totalRevenue += item.revenueUSD;
  });

  const shares: Record<string, number> = {};
  competitorRevenue.forEach((revenue, competitor) => {
    shares[competitor] = totalRevenue > 0 
      ? Math.round((revenue / totalRevenue) * 1000) / 10 
      : 0;
  });

  return shares;
}

/**
 * Classify segment as Hot, Stable, or Watch based on growth
 */
export function classifySegment(avgYoyGrowth: number): SegmentTag {
  if (avgYoyGrowth >= 7) return "Hot";
  if (avgYoyGrowth >= 4) return "Stable";
  return "Watch";
}

/**
 * Calculate segment tags for all service/region combinations
 */
export function calculateSegmentTags(data: MarketDatum[]): Record<string, SegmentTag> {
  const segmentGrowth = new Map<string, number[]>();

  data.forEach((item) => {
    const key = `${item.service}-${item.region}`;
    const growthArray = segmentGrowth.get(key) || [];
    growthArray.push(item.yoyGrowthPct);
    segmentGrowth.set(key, growthArray);
  });

  const tags: Record<string, SegmentTag> = {};
  segmentGrowth.forEach((growthArray, key) => {
    const avgGrowth = growthArray.reduce((a, b) => a + b, 0) / growthArray.length;
    tags[key] = classifySegment(avgGrowth);
  });

  return tags;
}

/**
 * Check for momentum (acceleration in growth)
 * Returns true if growth is accelerating by 2pp or more
 */
export function calculateMomentum(
  data: MarketDatum[],
  serviceOrCompetitor: string,
  type: "service" | "competitor"
): boolean {
  // Sort by year
  const sorted = data
    .filter((item) =>
      type === "service"
        ? item.service === serviceOrCompetitor
        : item.competitor === serviceOrCompetitor
    )
    .sort((a, b) => a.year - b.year);

  if (sorted.length < 2) return false;

  // Compare latest two years
  const current = sorted[sorted.length - 1].yoyGrowthPct;
  const previous = sorted[sorted.length - 2].yoyGrowthPct;

  return current - previous >= 2;
}

/**
 * Group data by year for time series charts
 */
export function groupByYear(data: MarketDatum[]): Map<number, MarketDatum[]> {
  const grouped = new Map<number, MarketDatum[]>();

  data.forEach((item) => {
    const yearData = grouped.get(item.year) || [];
    yearData.push(item);
    grouped.set(item.year, yearData);
  });

  return grouped;
}

/**
 * Group data by service for stacked charts
 */
export function groupByService(
  data: MarketDatum[]
): Map<ServiceLine, MarketDatum[]> {
  const grouped = new Map<ServiceLine, MarketDatum[]>();

  data.forEach((item) => {
    const serviceData = grouped.get(item.service) || [];
    serviceData.push(item);
    grouped.set(item.service, serviceData);
  });

  return grouped;
}

/**
 * Group data by region
 */
export function groupByRegion(data: MarketDatum[]): Map<Region, MarketDatum[]> {
  const grouped = new Map<Region, MarketDatum[]>();

  data.forEach((item) => {
    const regionData = grouped.get(item.region) || [];
    regionData.push(item);
    grouped.set(item.region, regionData);
  });

  return grouped;
}

/**
 * Group data by competitor
 */
export function groupByCompetitor(
  data: MarketDatum[]
): Map<string, MarketDatum[]> {
  const grouped = new Map<string, MarketDatum[]>();

  data.forEach((item) => {
    const competitorData = grouped.get(item.competitor) || [];
    competitorData.push(item);
    grouped.set(item.competitor, competitorData);
  });

  return grouped;
}

/**
 * Format currency (millions)
 */
export function formatCurrency(value: number, decimals: number = 0): string {
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}M`;
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Get unique years from dataset
 */
export function getUniqueYears(data: MarketDatum[]): number[] {
  const years = new Set<number>();
  data.forEach((item) => years.add(item.year));
  return Array.from(years).sort();
}

/**
 * Get unique competitors from dataset
 */
export function getUniqueCompetitors(data: MarketDatum[]): string[] {
  const competitors = new Set<string>();
  data.forEach((item) => competitors.add(item.competitor));
  return Array.from(competitors).sort();
}

/**
 * Extract unique sources from data
 */
export function extractSources(data: MarketDatum[]): string[] {
  const sources = new Set<string>();
  data.forEach((item) => {
    // Split multiple sources separated by semicolon
    item.source.split(";").forEach((s) => sources.add(s.trim()));
  });
  return Array.from(sources).sort();
}
