"use client";

import { TrendingUp, DollarSign, Users, Zap } from "lucide-react";
import { formatCurrency, formatPercentage } from "@/lib/utils/metrics";
import type { KPIMetrics } from "@/lib/types";

interface KPIDashboardProps {
  metrics: KPIMetrics;
}

export default function KPIDashboard({ metrics }: KPIDashboardProps) {
  const kpis = [
    {
      icon: DollarSign,
      label: "Market Size",
      value: formatCurrency(metrics.marketSize),
      subtitle: "Total Revenue (USD)",
      color: "text-[#7C9FB0]",
      bgColor: "bg-[#A3C4D4]",
      gradient: "from-[#A3C4D4] to-[#C4DAE8]",
    },
    {
      icon: TrendingUp,
      label: "Avg YoY Growth",
      value: formatPercentage(metrics.avgYoyGrowth),
      subtitle: "Across Selection",
      color: "text-[#317873]",
      bgColor: "bg-[#4A9A95]",
      gradient: "from-[#4A9A95] to-[#6FB5B0]",
    },
    {
      icon: Users,
      label: "Market Leader",
      value: metrics.topCompetitors[0]?.competitor || "N/A",
      subtitle: `${formatPercentage(
        metrics.topCompetitors[0]?.share || 0
      )} share`,
      color: "text-[#8A9A5B]",
      bgColor: "bg-[#9FB072]",
      gradient: "from-[#9FB072] to-[#B8C896]",
    },
    {
      icon: Zap,
      label: "Fastest Growing",
      value: metrics.fastestGrowingService.service,
      subtitle: `${formatPercentage(
        metrics.fastestGrowingService.growth
      )} YoY`,
      color: "text-[#E88D9C]",
      bgColor: "bg-[#F5B5C0]",
      gradient: "from-[#F5B5C0] to-[#FACCD5]",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpis.map((kpi, index) => {
        const Icon = kpi.icon;
        return (
          <div 
            key={index} 
            className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer overflow-hidden relative group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${kpi.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            <div className="relative z-10 flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-text-light mb-2">
                  {kpi.label}
                </p>
                <p className="text-3xl font-bold text-primary mb-1 tracking-tight">
                  {kpi.value}
                </p>
                <p className="text-xs text-text-lighter">{kpi.subtitle}</p>
              </div>
              <div className={`${kpi.bgColor} ${kpi.color} p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <Icon size={28} />
              </div>
            </div>
            <div className={`absolute bottom-0 left-0 right-0 h-1 ${kpi.bgColor} group-hover:h-2 transition-all duration-300`}></div>
          </div>
        );
      })}
    </div>
  );
}
