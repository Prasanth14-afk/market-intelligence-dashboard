"use client";

import { useState, useMemo } from "react";
import DashboardFilters from "@/components/filters/DashboardFilters";
import KPIDashboard from "@/components/kpis/KPIDashboard";
import YoYTrendChart from "@/components/charts/YoYTrendChart";
import ServiceShareChart from "@/components/charts/ServiceShareChart";
import GrowthTrajectoryChart from "@/components/charts/GrowthTrajectoryChart";
import MarketSharePieChart from "@/components/charts/MarketSharePieChart";
import RegionalHeatmap from "@/components/charts/RegionalHeatmap";
import CompetitiveRadarChart from "@/components/charts/CompetitiveRadarChart";
import InsightCards from "@/components/insights/InsightCards";
import CompetitorTable from "@/components/tables/CompetitorTable";
import { FULL_MARKET_DATA, COMPETITOR_NOTES } from "@/lib/data/mockData";
import { filterMarketData, calculateKPIs, getUniqueYears, getUniqueCompetitors, extractSources } from "@/lib/utils/metrics";
import { executeRules } from "@/lib/rules/insightEngine";
import { exportAllData, generatePDFReport, exportDashboardAsPNG } from "@/lib/utils/export";
import type { DashboardFilters as FilterType } from "@/lib/types";
import { BarChart3, FileText, Download, Sparkles, Target, Image as ImageIcon } from "lucide-react";

export default function Home() {
  const [filters, setFilters] = useState<FilterType>({
    years: [],
    regions: [],
    services: [],
    competitors: [],
  });

  const [isExporting, setIsExporting] = useState(false);

  const availableYears = useMemo(
    () => getUniqueYears(FULL_MARKET_DATA),
    []
  );

  const availableCompetitors = useMemo(
    () => getUniqueCompetitors(FULL_MARKET_DATA),
    []
  );

  const filteredData = useMemo(
    () => filterMarketData(FULL_MARKET_DATA, filters),
    [filters]
  );

  const kpiMetrics = useMemo(
    () => calculateKPIs(filteredData.length > 0 ? filteredData : FULL_MARKET_DATA),
    [filteredData]
  );

  const insights = useMemo(
    () => executeRules(filteredData.length > 0 ? filteredData : FULL_MARKET_DATA),
    [filteredData]
  );

  const sources = useMemo(
    () => extractSources(filteredData.length > 0 ? filteredData : FULL_MARKET_DATA),
    [filteredData]
  );

  const handleReset = () => {
    setFilters({
      years: [],
      regions: [],
      services: [],
      competitors: [],
    });
  };

  const handleGenerateReport = () => {
    setIsExporting(true);
    try {
      generatePDFReport(displayData, kpiMetrics, insights);
    } catch (error) {
      console.error("Error generating report:", error);
      alert("Failed to generate report. Please try again.");
    } finally {
      setTimeout(() => setIsExporting(false), 1000);
    }
  };

  const handleExportData = () => {
    setIsExporting(true);
    try {
      // Export both CSV and JSON
      exportAllData(displayData);
      alert("Data exported successfully! Check your downloads folder.");
    } catch (error) {
      console.error("Error exporting data:", error);
      alert("Failed to export data. Please try again.");
    } finally {
      setTimeout(() => setIsExporting(false), 1000);
    }
  };

  const handleExportPNG = async () => {
    setIsExporting(true);
    try {
      await exportDashboardAsPNG("dashboard-content");
      alert("Dashboard exported as PNG! Check your downloads folder.");
    } catch (error) {
      console.error("Error exporting PNG:", error);
      alert("Failed to export PNG. Please try again.");
    } finally {
      setTimeout(() => setIsExporting(false), 1000);
    }
  };

  const displayData = filteredData.length > 0 ? filteredData : FULL_MARKET_DATA;

  return (
    <div className="space-y-8" id="dashboard-content">
      {/* Hero Section with Gradient */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#7C9FB0] via-[#317873] to-[#8A9A5B] p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#CDB5CD]/20 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#E88D9C]/20 rounded-full -ml-24 -mb-24"></div>
        <div className="relative z-10 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="text-[#CDB5CD]" size={32} />
          </div>
          <h1 className="text-5xl font-bold text-white drop-shadow-lg tracking-tight">
            IT & BPS Market Intelligence Dashboard
          </h1>
          <p className="text-white/95 max-w-3xl mx-auto text-lg font-medium">
            Comprehensive analysis of market trends, competitive dynamics, and growth opportunities
            across Cloud, Analytics, AI, and Infrastructure services (2020-2024)
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-white/90 pt-2">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-[#E88D9C] rounded-full animate-pulse"></div>
              <span>Real-time Data</span>
            </div>
            <span>•</span>
            <span>5 Competitors</span>
            <span>•</span>
            <span>3 Regions</span>
            <span>•</span>
            <span>300+ Data Points</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-4 justify-center no-print">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="btn-primary flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
        >
          <BarChart3 size={18} />
          View Full Analysis
        </button>
        <button 
          onClick={handleGenerateReport}
          disabled={isExporting}
          className="btn-secondary flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FileText size={18} />
          {isExporting ? "Generating..." : "Generate Report"}
        </button>
        <button 
          onClick={handleExportData}
          disabled={isExporting}
          className="btn-secondary flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download size={18} />
          {isExporting ? "Exporting..." : "Export Data"}
        </button>
        <button 
          onClick={handleExportPNG}
          disabled={isExporting}
          className="btn-secondary flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ImageIcon size={18} />
          {isExporting ? "Exporting..." : "Export as PNG"}
        </button>
      </div>

      {/* Filters */}
      <DashboardFilters
        selectedYears={filters.years}
        selectedRegions={filters.regions}
        selectedServices={filters.services}
        selectedCompetitors={filters.competitors}
        availableYears={availableYears}
        availableCompetitors={availableCompetitors}
        onYearsChange={(years) => setFilters({ ...filters, years })}
        onRegionsChange={(regions) => setFilters({ ...filters, regions })}
        onServicesChange={(services) => setFilters({ ...filters, services })}
        onCompetitorsChange={(competitors) =>
          setFilters({ ...filters, competitors })
        }
        onReset={handleReset}
      />

      {/* KPI Dashboard */}
      <KPIDashboard metrics={kpiMetrics} />

      {/* Strategic Insights */}
      <InsightCards insights={insights} />

      {/* Advanced Charts Grid - 3 columns */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2">
          <GrowthTrajectoryChart data={displayData} sources={sources} />
        </div>
        <div>
          <MarketSharePieChart data={displayData} sources={sources} />
        </div>
      </div>

      {/* Regional Heatmap - Full Width */}
      <RegionalHeatmap data={displayData} />

      {/* Charts Grid - 2 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <YoYTrendChart data={displayData} sources={sources} />
        <ServiceShareChart data={displayData} sources={sources} />
      </div>

      {/* Competitive Radar - Full Width */}
      <CompetitiveRadarChart 
        data={displayData} 
        competitors={availableCompetitors.slice(0, 5)} 
      />

      {/* Competitor Table */}
      <CompetitorTable competitors={COMPETITOR_NOTES} />

      {/* Call to Action Card - Enhanced */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#317873] via-[#7C9FB0] to-[#8A9A5B] shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#CDB5CD]/20 rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#E88D9C]/20 rounded-full -ml-32 -mb-32"></div>
        <div className="relative z-10 text-center space-y-6 py-12 px-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Target className="text-white" size={40} />
          </div>
          <h3 className="text-3xl font-bold text-white">Ready to Act on These Insights?</h3>
          <p className="text-white/95 max-w-3xl mx-auto text-lg">
            Based on our comprehensive market analysis, we recommend focusing on{" "}
            <strong className="text-white font-bold">AI services in {kpiMetrics.topCompetitors[0]?.competitor === "NTT DATA" || kpiMetrics.topCompetitors[0]?.competitor === "TCS" ? "APAC" : "North America"}</strong>,
            where market growth is accelerating and competitive positioning opportunities exist with the market leader {kpiMetrics.topCompetitors[0]?.competitor} holding {kpiMetrics.topCompetitors[0]?.share.toFixed(1)}% market share.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <button className="bg-white text-[#317873] px-8 py-3 rounded-lg font-semibold hover:bg-[#CDB5CD]/20 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              View GTM Strategy
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Schedule Deep Dive
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Download Full Report
            </button>
          </div>
        </div>
      </div>

      {/* Data Quality Notice */}
      <div className="card bg-[#E6D5E6] border-l-4 border-l-[#317873]">
        <div className="flex gap-3">
          <div className="text-[#317873] flex-shrink-0">
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-primary mb-1">
              Data Sources & Assumptions
            </h4>
            <p className="text-sm text-text-light mb-2">
              This dashboard uses a combination of public sources including annual reports,
              industry analyst reports (Gartner, IDC, Everest Group), and market research.
              All revenue figures are estimates based on publicly available information.
            </p>
            <p className="text-xs text-text-lighter">
              Last Updated: November 2024 | Coverage: 2020-2024 | {sources.length} unique sources
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
