"use client";

import { Region, ServiceLine } from "@/lib/types";
import { X } from "lucide-react";

interface DashboardFiltersProps {
  selectedYears: number[];
  selectedRegions: Region[];
  selectedServices: ServiceLine[];
  selectedCompetitors: string[];
  availableYears: number[];
  availableCompetitors: string[];
  onYearsChange: (years: number[]) => void;
  onRegionsChange: (regions: Region[]) => void;
  onServicesChange: (services: ServiceLine[]) => void;
  onCompetitorsChange: (competitors: string[]) => void;
  onReset: () => void;
}

const REGIONS: Region[] = ["APAC", "EMEA", "NA"];
const SERVICES: ServiceLine[] = ["Cloud", "Analytics", "AI", "Infra"];

export default function DashboardFilters({
  selectedYears,
  selectedRegions,
  selectedServices,
  selectedCompetitors,
  availableYears,
  availableCompetitors,
  onYearsChange,
  onRegionsChange,
  onServicesChange,
  onCompetitorsChange,
  onReset,
}: DashboardFiltersProps) {
  const toggleYear = (year: number) => {
    if (selectedYears.includes(year)) {
      onYearsChange(selectedYears.filter((y) => y !== year));
    } else {
      onYearsChange([...selectedYears, year]);
    }
  };

  const toggleRegion = (region: Region) => {
    if (selectedRegions.includes(region)) {
      onRegionsChange(selectedRegions.filter((r) => r !== region));
    } else {
      onRegionsChange([...selectedRegions, region]);
    }
  };

  const toggleService = (service: ServiceLine) => {
    if (selectedServices.includes(service)) {
      onServicesChange(selectedServices.filter((s) => s !== service));
    } else {
      onServicesChange([...selectedServices, service]);
    }
  };

  const toggleCompetitor = (competitor: string) => {
    if (selectedCompetitors.includes(competitor)) {
      onCompetitorsChange(selectedCompetitors.filter((c) => c !== competitor));
    } else {
      onCompetitorsChange([...selectedCompetitors, competitor]);
    }
  };

  const hasActiveFilters =
    selectedYears.length > 0 ||
    selectedRegions.length > 0 ||
    selectedServices.length > 0 ||
    selectedCompetitors.length > 0;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-sm text-text-light hover:text-accent transition-colors flex items-center gap-1"
          >
            <X size={16} />
            Reset All
          </button>
        )}
      </div>

      <div className="space-y-4">
        {/* Year Filter */}
        <div>
          <label className="block text-sm font-medium text-text-light mb-2">
            Year
          </label>
          <div className="flex flex-wrap gap-2">
            {availableYears.map((year) => (
              <button
                key={year}
                onClick={() => toggleYear(year)}
                className={
                  selectedYears.includes(year)
                    ? "filter-chip-active"
                    : "filter-chip"
                }
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* Region Filter */}
        <div>
          <label className="block text-sm font-medium text-text-light mb-2">
            Region
          </label>
          <div className="flex flex-wrap gap-2">
            {REGIONS.map((region) => (
              <button
                key={region}
                onClick={() => toggleRegion(region)}
                className={
                  selectedRegions.includes(region)
                    ? "filter-chip-active"
                    : "filter-chip"
                }
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Service Line Filter */}
        <div>
          <label className="block text-sm font-medium text-text-light mb-2">
            Service Line
          </label>
          <div className="flex flex-wrap gap-2">
            {SERVICES.map((service) => (
              <button
                key={service}
                onClick={() => toggleService(service)}
                className={
                  selectedServices.includes(service)
                    ? "filter-chip-active"
                    : "filter-chip"
                }
              >
                {service}
              </button>
            ))}
          </div>
        </div>

        {/* Competitor Filter */}
        <div>
          <label className="block text-sm font-medium text-text-light mb-2">
            Competitor
          </label>
          <div className="flex flex-wrap gap-2">
            {availableCompetitors.map((competitor) => (
              <button
                key={competitor}
                onClick={() => toggleCompetitor(competitor)}
                className={
                  selectedCompetitors.includes(competitor)
                    ? "filter-chip-active"
                    : "filter-chip"
                }
              >
                {competitor}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
