"use client";

import type { CompetitorNote } from "@/lib/types";
import { ExternalLink } from "lucide-react";

interface CompetitorTableProps {
  competitors: CompetitorNote[];
}

export default function CompetitorTable({
  competitors,
}: CompetitorTableProps) {
  if (competitors.length === 0) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Competitor Profiles</h3>
        <p className="text-text-light text-center py-8">
          No competitor data available.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Competitor Profiles</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-muted-dark">
              <th className="text-left py-3 px-4 font-semibold text-text">
                Competitor
              </th>
              <th className="text-left py-3 px-4 font-semibold text-text">
                Offerings
              </th>
              <th className="text-left py-3 px-4 font-semibold text-text">
                Strengths
              </th>
              <th className="text-left py-3 px-4 font-semibold text-text">
                Focus Verticals
              </th>
              <th className="text-left py-3 px-4 font-semibold text-text">
                Notes
              </th>
            </tr>
          </thead>
          <tbody>
            {competitors.map((comp, index) => (
              <tr
                key={comp.competitor}
                className={`border-b border-muted-dark ${
                  index % 2 === 0 ? "bg-white" : "bg-muted"
                } hover:bg-muted-dark transition-colors`}
              >
                <td className="py-3 px-4 font-medium text-primary">
                  {comp.competitor}
                </td>
                <td className="py-3 px-4 text-text-light max-w-xs">
                  {comp.offerings}
                </td>
                <td className="py-3 px-4 text-text-light max-w-xs">
                  {comp.strengths}
                </td>
                <td className="py-3 px-4">
                  <div className="flex flex-wrap gap-1">
                    {comp.verticals.map((vertical) => (
                      <span
                        key={vertical}
                        className="px-2 py-1 bg-accent/10 text-accent rounded text-xs"
                      >
                        {vertical}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3 px-4 text-text-light max-w-md">
                  <p className="mb-2">{comp.notes}</p>
                  <p className="text-xs text-text-lighter flex items-center gap-1">
                    <ExternalLink size={12} />
                    {comp.source}
                  </p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
