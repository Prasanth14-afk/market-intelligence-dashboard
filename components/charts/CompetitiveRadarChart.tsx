"use client";

import { useMemo } from "react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { MarketDatum } from "@/lib/types";
import { Activity } from "lucide-react";

interface Props {
  data: MarketDatum[];
  competitors: string[];
}

const COLORS = {
  "Accenture": "#7C9FB0",
  "TCS": "#317873",
  "Cognizant": "#8A9A5B",
  "Infosys": "#CDB5CD",
  "NTT DATA": "#E88D9C",
};

export default function CompetitiveRadarChart({ data, competitors }: Props) {
  const radarData = useMemo(() => {
    const services = ["Cloud", "Analytics", "AI", "Infra"];
    
    return services.map((service) => {
      const serviceData: Record<string, string | number> = { service };
      
      competitors.forEach((competitor) => {
        const filtered = data.filter(
          (d) => d.service === service && d.competitor === competitor
        );
        const totalRevenue = filtered.reduce((sum, d) => sum + d.revenueUSD, 0);
        serviceData[competitor] = Math.round(totalRevenue / 1000); // Convert to billions
      });
      
      return serviceData;
    });
  }, [data, competitors]);

  const CustomTooltip = ({ active, payload }: {
    active?: boolean;
    payload?: Array<{ name: string; value: number; dataKey: string }>;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-primary mb-2">{payload[0].dataKey}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm text-text-light">
              {entry.name}: ${entry.value}B
            </p>
          ))}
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
            <Activity className="text-highlight" size={20} />
            Competitive Positioning Radar
          </h3>
          <p className="text-sm text-text-light mt-1">
            Service line capabilities by competitor (in $B)
          </p>
        </div>
      </div>

      <div className="h-[450px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="service" className="text-sm" />
            <PolarRadiusAxis angle={90} domain={[0, "auto"]} />
            {competitors.map((competitor) => (
              <Radar
                key={competitor}
                name={competitor}
                dataKey={competitor}
                stroke={COLORS[competitor as keyof typeof COLORS] || "#888"}
                fill={COLORS[competitor as keyof typeof COLORS] || "#888"}
                fillOpacity={0.3}
                strokeWidth={2}
              />
            ))}
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value) => <span className="text-sm text-text">{value}</span>}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-text-lighter">
          Radar shows relative competitive strength across service lines. Larger area indicates higher revenue capacity.
        </p>
      </div>
    </div>
  );
}
