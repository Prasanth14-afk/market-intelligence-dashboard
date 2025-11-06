"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Download } from "lucide-react";
import type { MarketDatum } from "@/lib/types";
import { groupByYear, formatCurrency } from "@/lib/utils/metrics";

interface YoYTrendChartProps {
  data: MarketDatum[];
  title?: string;
  sources?: string[];
}

export default function YoYTrendChart({
  data,
  title = "Year-over-Year Revenue Trend",
  sources = [],
}: YoYTrendChartProps) {
  // Group data by year and aggregate by service
  const yearGroups = groupByYear(data);
  const chartData: Array<Record<string, string | number>> = [];

  yearGroups.forEach((yearData, year) => {
    const dataPoint: Record<string, string | number> = { year };

    // Aggregate by service
    const services = new Set(yearData.map((d) => d.service));
    services.forEach((service) => {
      const serviceRevenue = yearData
        .filter((d) => d.service === service)
        .reduce((sum, d) => sum + d.revenueUSD, 0);
      dataPoint[service] = Math.round(serviceRevenue);
    });

    chartData.push(dataPoint);
  });

  // Sort by year
  chartData.sort((a, b) => (a.year as number) - (b.year as number));

  const services = Array.from(
    new Set(data.map((d) => d.service))
  );

  const colors = {
    Cloud: "#7C9FB0",
    Analytics: "#317873",
    AI: "#8A9A5B",
    Infra: "#CDB5CD",
  };

  const handleExport = () => {
    // Simple export to CSV
    const csv = [
      ["Year", ...services].join(","),
      ...chartData.map((row) =>
        [row.year, ...services.map((s) => row[s] || 0)].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `yoy-trend-${Date.now()}.csv`;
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
          <p className="text-xs text-text-lighter mt-1">Revenue in USD Millions</p>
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
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="year"
            stroke="#64748b"
            tick={{ fill: "#64748b" }}
          />
                    <YAxis
            stroke="#64748b"
            style={{ fontSize: "12px" }}
            tickFormatter={(value: number) => formatCurrency(value)}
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
            <Line
              key={service}
              type="monotone"
              dataKey={service}
              stroke={colors[service as keyof typeof colors]}
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>

      {sources.length > 0 && (
        <div className="mt-4 pt-4 border-t border-muted-dark">
          <p className="text-xs text-text-lighter">
            <span className="font-medium">Sources:</span> {sources.slice(0, 3).join("; ")}
            {sources.length > 3 && ` +${sources.length - 3} more`}
          </p>
        </div>
      )}
    </div>
  );
}
