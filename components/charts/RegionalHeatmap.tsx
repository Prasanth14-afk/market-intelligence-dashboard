"use client";

import { useMemo } from "react";
import type { MarketDatum } from "@/lib/types";
import { formatCurrency } from "@/lib/utils/metrics";
import { Globe } from "lucide-react";

interface Props {
  data: MarketDatum[];
}

export default function RegionalHeatmap({ data }: Props) {
  const heatmapData = useMemo(() => {
    const regions = ["NA", "EMEA", "APAC"];
    const services = ["Cloud", "Analytics", "AI", "Infra"];
    
    const matrix: Array<{ region: string; service: string; revenue: number; growth: number }> = [];
    
    regions.forEach((region) => {
      services.forEach((service) => {
        const filtered = data.filter(
          (d) => d.region === region && d.service === service
        );
        const revenue = filtered.reduce((sum, d) => sum + d.revenueUSD, 0);
        const avgGrowth =
          filtered.length > 0
            ? filtered.reduce((sum, d) => sum + d.yoyGrowthPct, 0) / filtered.length
            : 0;
        
        matrix.push({ region, service, revenue, growth: avgGrowth });
      });
    });
    
    return matrix;
  }, [data]);

  const maxRevenue = Math.max(...heatmapData.map((d) => d.revenue));
  const maxGrowth = Math.max(...heatmapData.map((d) => d.growth));

  const getHeatColor = (revenue: number) => {
    const intensity = (revenue / maxRevenue) * 100;
    if (intensity > 75) return "bg-accent/90 text-white";
    if (intensity > 50) return "bg-accent/70 text-white";
    if (intensity > 25) return "bg-accent/40 text-text";
    return "bg-accent/20 text-text";
  };

  const getGrowthIndicator = (growth: number) => {
    const percentage = (growth / maxGrowth) * 100;
    if (percentage > 75) return { label: "Hot", color: "text-red-500", animation: "animate-pulse" };
    if (percentage > 50) return { label: "Strong", color: "text-orange-500", animation: "animate-bounce" };
    if (percentage > 25) return { label: "Growing", color: "text-yellow-500", animation: "" };
    return { label: "Stable", color: "text-blue-500", animation: "" };
  };

  const services = ["Cloud", "Analytics", "AI", "Infra"];
  const regions = ["NA", "EMEA", "APAC"];

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
            <Globe className="text-highlight" size={20} />
            Regional Service Heatmap
          </h3>
          <p className="text-sm text-text-light mt-1">
            Revenue intensity by region and service line
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-3 text-left text-sm font-semibold text-text border-b-2 border-gray-200">
                Region / Service
              </th>
              {services.map((service) => (
                <th
                  key={service}
                  className="p-3 text-center text-sm font-semibold text-text border-b-2 border-gray-200"
                >
                  {service}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {regions.map((region) => (
              <tr key={region}>
                <td className="p-3 text-sm font-semibold text-primary border-b border-gray-200">
                  {region === "NA" ? "North America" : region === "EMEA" ? "Europe/MEA" : "Asia Pacific"}
                </td>
                {services.map((service) => {
                  const cell = heatmapData.find(
                    (d) => d.region === region && d.service === service
                  );
                  const growthInfo = getGrowthIndicator(cell?.growth || 0);
                  return (
                    <td
                      key={`${region}-${service}`}
                      className="border-b border-gray-200"
                    >
                      <div
                        className={`p-3 rounded-lg m-1 text-center transition-all hover:scale-105 cursor-pointer ${getHeatColor(
                          cell?.revenue || 0
                        )}`}
                      >
                        <div className="text-xs font-medium">
                          {formatCurrency(cell?.revenue || 0)}
                        </div>
                        <div className={`text-xs mt-1 font-semibold ${growthInfo.color} ${growthInfo.animation}`}>
                          {growthInfo.label} {cell?.growth.toFixed(1)}%
                        </div>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-6 text-xs text-text-light mb-2">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-accent/20 rounded"></div>
            <span>Low Revenue</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-accent/50 rounded"></div>
            <span>Medium Revenue</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-accent/90 rounded"></div>
            <span>High Revenue</span>
          </div>
        </div>
        <div className="flex items-center gap-6 text-xs text-text-light flex-wrap">
          <span className="font-semibold">Growth Indicators:</span>
          <span className="text-red-500 font-semibold">● Hot (75%+)</span>
          <span className="text-orange-500 font-semibold">● Strong (50-75%)</span>
          <span className="text-yellow-500 font-semibold">● Growing (25-50%)</span>
          <span className="text-blue-500 font-semibold">● Stable (&lt;25%)</span>
        </div>
      </div>
    </div>
  );
}
