"use client";

import { Insight } from "@/lib/types";
import {
  Lightbulb,
  TrendingUp,
  AlertTriangle,
  Target,
  Shield,
} from "lucide-react";

interface InsightCardsProps {
  insights: Insight[];
}

export default function InsightCards({ insights }: InsightCardsProps) {
  const getInsightIcon = (tags: string[]) => {
    if (tags.includes("growth") || tags.includes("acceleration"))
      return TrendingUp;
    if (tags.includes("risk") || tags.includes("confidence"))
      return Shield;
    if (tags.includes("opportunity") || tags.includes("whitespace"))
      return Target;
    if (tags.includes("competitive")) return AlertTriangle;
    return Lightbulb;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-l-[#E88D9C] bg-[#F5B5C0]/30";
      case "medium":
        return "border-l-[#7C9FB0] bg-[#A3C4D4]/30";
      case "low":
        return "border-l-[#8A9A5B] bg-[#9FB072]/30";
      default:
        return "border-l-[#CDB5CD] bg-[#E6D5E6]/30";
    }
  };

  const getConfidenceBadge = (confidence: string) => {
    switch (confidence) {
      case "High":
        return <span className="badge-success">High Confidence</span>;
      case "Medium":
        return <span className="badge-warning">Medium Confidence</span>;
      case "Low":
        return <span className="badge-error">Low Confidence</span>;
      default:
        return null;
    }
  };

  if (insights.length === 0) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Strategic Insights</h3>
        <p className="text-text-light text-center py-8">
          Apply filters to generate insights.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Strategic Insights</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {insights.slice(0, 6).map((insight) => {
          const Icon = getInsightIcon(insight.tags);
          return (
            <div
              key={insight.id}
              className={`card border-l-4 ${getPriorityColor(
                insight.priority
              )}`}
            >
              <div className="flex items-start gap-3">
                <div className="bg-accent/10 text-accent p-2 rounded-lg flex-shrink-0">
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-semibold text-sm text-primary">
                      {insight.title}
                    </h4>
                    {getConfidenceBadge(insight.confidence)}
                  </div>
                  <p className="text-sm text-text-light mb-3">
                    {insight.message}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {insight.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-muted-dark rounded text-xs text-text-lighter"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {insights.length > 6 && (
        <p className="text-sm text-text-light text-center">
          +{insights.length - 6} more insights available
        </p>
      )}
    </div>
  );
}
