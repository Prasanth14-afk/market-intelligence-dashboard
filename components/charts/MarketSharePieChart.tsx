"use client";

import { useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import type { MarketDatum } from "@/lib/types";
import { formatCurrency } from "@/lib/utils/metrics";
import { TrendingUp } from "lucide-react";

interface Props {
  data: MarketDatum[];
  sources: string[];
}

const COLORS = ["#7C9FB0", "#317873", "#8A9A5B", "#CDB5CD", "#E88D9C"];

export default function MarketSharePieChart({ data, sources }: Props) {
  const chartData = useMemo(() => {
    const competitorRevenue = new Map<string, number>();
    
    data.forEach((d) => {
      const current = competitorRevenue.get(d.competitor) || 0;
      competitorRevenue.set(d.competitor, current + d.revenueUSD);
    });

    return Array.from(competitorRevenue.entries())
      .map(([name, value]) => ({
        name,
        value,
        percentage: 0,
      }))
      .sort((a, b) => b.value - a.value);
  }, [data]);

  const total = chartData.reduce((sum, item) => sum + item.value, 0);
  
  const dataWithPercentage = chartData.map((item) => ({
    ...item,
    percentage: (item.value / total) * 100,
  }));

  const CustomTooltip = ({ active, payload }: {
    active?: boolean;
    payload?: Array<{ name: string; value: number; payload: { percentage: number } }>;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-primary">{payload[0].name}</p>
          <p className="text-sm text-text-light">
            Revenue: {formatCurrency(payload[0].value)}
          </p>
          <p className="text-sm text-highlight">
            Share: {payload[0].payload.percentage.toFixed(1)}%
          </p>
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
            Competitive Market Share
          </h3>
          <p className="text-sm text-text-light mt-1">
            Revenue distribution by competitor
          </p>
        </div>
      </div>

      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={dataWithPercentage}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percentage }) => `${name} (${percentage.toFixed(1)}%)`}
              outerRadius={120}
              innerRadius={70}
              fill="#8884d8"
              dataKey="value"
              paddingAngle={2}
            >
              {dataWithPercentage.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value) => <span className="text-sm text-text">{value}</span>}
            />
          </PieChart>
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
