"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Download } from "lucide-react";
import type { MarketDatum } from "@/lib/types";
import { formatCurrency } from "@/lib/utils/metrics";

interface ServiceShareChartProps {
  data: MarketDatum[];
  title?: string;
  sources?: string[];
}

export default function ServiceShareChart({
  data,
  title = "Service Line Share by Competitor",
  sources = [],
}: ServiceShareChartProps) {
  // Group by competitor and calculate service share
  const competitorMap = new Map<string, Record<string, number>>();

  data.forEach((item) => {
    if (!competitorMap.has(item.competitor)) {
      competitorMap.set(item.competitor, {});
    }
    const services = competitorMap.get(item.competitor)!;
    services[item.service] = (services[item.service] || 0) + item.revenueUSD;
  });

  const chartData = Array.from(competitorMap.entries()).map(
    ([competitor, services]) => ({
      competitor,
      ...Object.fromEntries(
        Object.entries(services).map(([service, revenue]) => [
          service,
          Math.round(revenue),
        ])
      ),
    })
  );

  const services = Array.from(new Set(data.map((d) => d.service)));

  const colors = {
    Cloud: "#7C9FB0",
    Analytics: "#317873",
    AI: "#8A9A5B",
    Infra: "#CDB5CD",
  };

  const handleExport = () => {
    const csv = [
      ["Competitor", ...services].join(","),
      ...chartData.map((row) =>
        [
          row.competitor,
          ...services.map((s) => (row as Record<string, string | number>)[s] || 0),
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `service-share-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (chartData.length === 0) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        <p className="text-text-light text-center py-8">
          No data available for the selected filters.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-xs text-text-lighter mt-1">
            Revenue Distribution (USD Millions)
          </p>
        </div>
        <button
          onClick={handleExport}
          className="btn-secondary btn-sm flex items-center gap-2"
          title="Export chart data"
        >
          <Download size={16} />
          Export
        </button>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="competitor"
            stroke="#64748b"
            tick={{ fill: "#64748b" }}
            angle={-20}
            textAnchor="end"
            height={80}
          />
          <YAxis
            stroke="#64748b"
            tick={{ fill: "#64748b" }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
          />
          <Tooltip
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            }}
          />
          <Legend wrapperStyle={{ paddingTop: "20px" }} />
          {services.map((service) => (
            <Bar
              key={service}
              dataKey={service}
              stackId="a"
              fill={colors[service as keyof typeof colors]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>

      {sources.length > 0 && (
        <div className="mt-4 pt-4 border-t border-muted-dark">
          <p className="text-xs text-text-lighter">
            <span className="font-medium">Sources:</span>{" "}
            {sources.slice(0, 3).join("; ")}
            {sources.length > 3 && ` +${sources.length - 3} more`}
          </p>
        </div>
      )}
    </div>
  );
}
