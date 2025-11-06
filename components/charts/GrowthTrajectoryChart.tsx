"use client";

import { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { MarketDatum } from "@/lib/types";
import { formatCurrency } from "@/lib/utils/metrics";
import { TrendingUp } from "lucide-react";

interface Props {
  data: MarketDatum[];
  sources: string[];
}

const COLORS = {
  "Cloud": "#7C9FB0",
  "Analytics": "#317873",
  "AI": "#8A9A5B",
  "Infra": "#CDB5CD",
};

export default function GrowthTrajectoryChart({ data, sources }: Props) {
  const chartData = useMemo(() => {
    const years = [...new Set(data.map((d) => d.year))].sort();
    const services = ["Cloud", "Analytics", "AI", "Infra"];

    return years.map((year) => {
      const yearData: Record<string, string | number> = { year: year.toString() };

      services.forEach((service) => {
        const filtered = data.filter(
          (d) => d.year === year && d.service === service
        );
        yearData[service] = filtered.reduce((sum, d) => sum + d.revenueUSD, 0);
      });

      return yearData;
    });
  }, [data]);

  const CustomTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ name: string; value: number; color: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      const total = payload.reduce((sum, entry) => sum + entry.value, 0);
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-primary mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex justify-between gap-4 text-sm">
              <span style={{ color: entry.color }}>{entry.name}:</span>
              <span className="font-medium">{formatCurrency(entry.value)}</span>
            </div>
          ))}
          <div className="mt-2 pt-2 border-t border-gray-200 flex justify-between font-semibold text-text">
            <span>Total:</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
            <TrendingUp className="text-highlight" size={20} />
            Growth Trajectory by Service Line
          </h3>
          <p className="text-sm text-text-light mt-1">
            Stacked area chart showing cumulative revenue growth
          </p>
        </div>
      </div>

      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              {Object.entries(COLORS).map(([service, color]) => (
                <linearGradient key={service} id={`color${service}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={color} stopOpacity={0.2} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="year"
              stroke="#64748b"
              style={{ fontSize: "12px" }}
            />
            <YAxis
              stroke="#64748b"
              style={{ fontSize: "12px" }}
              tickFormatter={(value: number) => `$${(value / 1000).toFixed(0)}B`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="top" 
              height={36}
              formatter={(value) => <span className="text-sm text-text">{value}</span>}
            />
            <Area
              type="monotone"
              dataKey="Cloud"
              stackId="1"
              stroke={COLORS.Cloud}
              fill={`url(#colorCloud)`}
            />
            <Area
              type="monotone"
              dataKey="Analytics"
              stackId="1"
              stroke={COLORS.Analytics}
              fill={`url(#colorAnalytics)`}
            />
            <Area
              type="monotone"
              dataKey="AI"
              stackId="1"
              stroke={COLORS.AI}
              fill={`url(#colorAI)`}
            />
            <Area
              type="monotone"
              dataKey="Infra"
              stackId="1"
              stroke={COLORS.Infra}
              fill={`url(#colorInfra)`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-text-lighter">
          Sources: {sources.slice(0, 3).join("; ")}
          {sources.length > 3 && ` +${sources.length - 3} more`}
        </p>
      </div>
    </div>
  );
}
