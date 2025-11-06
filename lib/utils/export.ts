import type { MarketDatum, KPIMetrics, Insight } from "@/lib/types";
import { formatCurrency, formatPercentage } from "./metrics";

/**
 * Export market data to CSV format
 */
export function exportToCSV(data: MarketDatum[], filename: string = "market-data.csv") {
  const headers = ["Year", "Competitor", "Service", "Region", "Revenue (USD)", "YoY Growth (%)"];
  const rows = data.map((d) => [
    d.year,
    d.competitor,
    d.service,
    d.region,
    d.revenueUSD.toFixed(2),
    d.yoyGrowthPct.toFixed(2),
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.join(",")),
  ].join("\n");

  downloadFile(csvContent, filename, "text/csv");
}

/**
 * Export market data to JSON format
 */
export function exportToJSON(data: MarketDatum[], filename: string = "market-data.json") {
  const jsonContent = JSON.stringify(data, null, 2);
  downloadFile(jsonContent, filename, "application/json");
}

/**
 * Generate and download comprehensive PDF report
 */
export function generatePDFReport(
  data: MarketDatum[],
  kpiMetrics: KPIMetrics,
  insights: Insight[]
) {
  // Since we can't generate actual PDFs in browser without a library,
  // we'll create an HTML report that can be printed to PDF
  const htmlReport = generateHTMLReport(data, kpiMetrics, insights);
  
  // Open in new window for printing
  const printWindow = window.open("", "_blank");
  if (printWindow) {
    printWindow.document.write(htmlReport);
    printWindow.document.close();
    printWindow.focus();
    
    // Auto-trigger print dialog
    setTimeout(() => {
      printWindow.print();
    }, 500);
  }
}

/**
 * Generate HTML report for printing/PDF export
 */
function generateHTMLReport(
  data: MarketDatum[],
  kpiMetrics: KPIMetrics,
  insights: Insight[]
): string {
  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>IT & BPS Market Intelligence Report</title>
  <style>
    @media print {
      @page { margin: 1cm; }
      body { margin: 0; }
      .page-break { page-break-before: always; }
    }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    .header {
      background: linear-gradient(135deg, #0f4c75 0%, #3282b8 100%);
      color: white;
      padding: 40px;
      border-radius: 10px;
      margin-bottom: 30px;
    }
    .header h1 {
      margin: 0 0 10px 0;
      font-size: 32px;
    }
    .header p {
      margin: 5px 0;
      opacity: 0.9;
    }
    .section {
      margin: 30px 0;
    }
    .section h2 {
      color: #0f4c75;
      border-bottom: 2px solid #3282b8;
      padding-bottom: 10px;
      margin-bottom: 20px;
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin: 20px 0;
    }
    .kpi-card {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      border-left: 4px solid #3282b8;
    }
    .kpi-card h3 {
      margin: 0 0 10px 0;
      font-size: 14px;
      color: #666;
      text-transform: uppercase;
    }
    .kpi-card .value {
      font-size: 28px;
      font-weight: bold;
      color: #0f4c75;
    }
    .insight {
      background: #fff9e6;
      border-left: 4px solid #f59e0b;
      padding: 15px;
      margin: 10px 0;
      border-radius: 4px;
    }
    .insight h4 {
      margin: 0 0 5px 0;
      color: #f59e0b;
    }
    .insight p {
      margin: 5px 0;
      color: #666;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
    }
    th, td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #ddd;
    }
    th {
      background-color: #0f4c75;
      color: white;
      font-weight: 600;
    }
    tr:hover {
      background-color: #f5f5f5;
    }
    .footer {
      margin-top: 50px;
      padding-top: 20px;
      border-top: 2px solid #ddd;
      text-align: center;
      color: #666;
      font-size: 12px;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>IT & BPS Market Intelligence Report</h1>
    <p>Comprehensive Market Analysis & Competitive Intelligence</p>
    <p>Generated: ${currentDate}</p>
    <p>Data Points: ${data.length} | Coverage: ${Math.min(...data.map(d => d.year))}-${Math.max(...data.map(d => d.year))}</p>
  </div>

  <div class="section">
    <h2>Executive Summary</h2>
    <div class="kpi-grid">
      <div class="kpi-card">
        <h3>Total Market Size</h3>
        <div class="value">${formatCurrency(kpiMetrics.marketSize)}</div>
      </div>
      <div class="kpi-card">
        <h3>Average Growth</h3>
        <div class="value">${formatPercentage(kpiMetrics.avgYoyGrowth)}</div>
      </div>
      <div class="kpi-card">
        <h3>Active Competitors</h3>
        <div class="value">${kpiMetrics.topCompetitors.length}</div>
      </div>
      <div class="kpi-card">
        <h3>Top Performer</h3>
        <div class="value" style="font-size: 18px;">${kpiMetrics.topCompetitors[0]?.competitor || "N/A"}</div>
      </div>
    </div>
  </div>

  <div class="section">
    <h2>Key Insights</h2>
    ${insights.slice(0, 10).map(insight => `
      <div class="insight">
        <h4>${insight.title}</h4>
        <p>${insight.message}</p>
        <p><small><strong>Priority:</strong> ${insight.priority.toUpperCase()} | <strong>Confidence:</strong> ${insight.confidence}</small></p>
      </div>
    `).join("")}
  </div>

  <div class="section page-break">
    <h2>Top Competitors by Market Share</h2>
    <table>
      <thead>
        <tr>
          <th>Rank</th>
          <th>Competitor</th>
          <th>Total Revenue</th>
          <th>Market Share</th>
          <th>YoY Growth</th>
        </tr>
      </thead>
      <tbody>
        ${kpiMetrics.topCompetitors.map((comp, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td><strong>${comp.competitor}</strong></td>
            <td>${formatCurrency(comp.revenue)}</td>
            <td>${formatPercentage(comp.share)}</td>
            <td>-</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  </div>

  <div class="section page-break">
    <h2>Market Data Summary</h2>
    <table>
      <thead>
        <tr>
          <th>Year</th>
          <th>Competitor</th>
          <th>Service</th>
          <th>Region</th>
          <th>Revenue</th>
          <th>Growth</th>
        </tr>
      </thead>
      <tbody>
        ${data.slice(0, 50).map(d => `
          <tr>
            <td>${d.year}</td>
            <td>${d.competitor}</td>
            <td>${d.service}</td>
            <td>${d.region}</td>
            <td>${formatCurrency(d.revenueUSD)}</td>
            <td>${formatPercentage(d.yoyGrowthPct)}</td>
          </tr>
        `).join("")}
        ${data.length > 50 ? `
          <tr>
            <td colspan="6" style="text-align: center; color: #666;">
              ... ${data.length - 50} more rows (showing first 50)
            </td>
          </tr>
        ` : ""}
      </tbody>
    </table>
  </div>

  <div class="footer">
    <p>This report was generated by the IT & BPS Market Intelligence Dashboard</p>
    <p>Data sources include annual reports, industry analyst reports, and market research</p>
    <p>© ${new Date().getFullYear()} Market Intelligence Platform</p>
  </div>
</body>
</html>
  `;
}

/**
 * Export dashboard as PNG image using html2canvas
 */
export async function exportDashboardAsPNG(elementId: string = "dashboard-content") {
  try {
    // Dynamically import html2canvas
    const html2canvas = (await import("html2canvas")).default;
    
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error("Dashboard element not found");
    }

    // Temporarily hide elements with no-print class
    const printElements = element.querySelectorAll(".no-print");
    printElements.forEach((el) => {
      (el as HTMLElement).style.display = "none";
    });

    const canvas = await html2canvas(element, {
      scale: 2, // Higher quality
      backgroundColor: "#ffffff",
      logging: false,
      useCORS: true,
    });

    // Restore hidden elements
    printElements.forEach((el) => {
      (el as HTMLElement).style.display = "";
    });

    // Convert canvas to blob and download
    canvas.toBlob((blob: Blob | null) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = `dashboard-${new Date().toISOString().split("T")[0]}.png`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
      }
    });
  } catch (error) {
    console.error("Error exporting dashboard as PNG:", error);
    alert("Failed to export dashboard as PNG. Please try again.");
  }
}

/**
 * Helper function to download a file
 */
function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.download = filename;
  link.href = url;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Export all data in multiple formats (ZIP would require additional library)
 */
export function exportAllData(data: MarketDatum[]) {
  const timestamp = new Date().toISOString().split("T")[0];
  exportToCSV(data, `market-data-${timestamp}.csv`);
  setTimeout(() => {
    exportToJSON(data, `market-data-${timestamp}.json`);
  }, 500);
}
