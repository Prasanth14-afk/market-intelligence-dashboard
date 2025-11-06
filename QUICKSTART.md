# Quick Start Guide - Market Intelligence Dashboard

## 🚀 Getting Started (5 Minutes)

### Prerequisites
- **Node.js** 18.0 or higher ([Download](https://nodejs.org/))
- **npm** 9.0 or higher (comes with Node.js)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation & Setup

1. **Navigate to project directory:**
   ```bash
   cd "Ntt data"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   This will install all required packages (~422 packages, takes 20-30 seconds)

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Visit [http://localhost:3000](http://localhost:3000)

   You should see the Market Intelligence Dashboard with:
   - Global filters (Year, Region, Service Line, Competitor)
   - 4 KPI tiles
   - Strategic insights cards
   - 2 interactive charts
   - Competitor profiles table

---

## 🎯 First Actions

### 1. Explore the Dashboard (2 minutes)
- **No filters applied** = Full dataset view (all years, regions, services, competitors)
- Scroll through to see:
  - Market Size: ~$385B total
  - Top Competitor: Accenture (22.3% share)
  - Fastest Growing: AI services (12.3% YoY)
  - Strategic insights based on data patterns

### 2. Apply Filters (1 minute)
Try these filter combinations to see insights change:

**Example 1: AI Focus**
- Service Line: Click "AI"
- Region: Click "NA"
- Year: Click "2024"
- **Result**: See AI market size in North America for 2024

**Example 2: Competitor Analysis**
- Competitor: Click "Accenture" and "TCS"
- **Result**: Compare top 2 players across all services

**Example 3: Regional Comparison**
- Region: Click "APAC"
- Service Line: Click "Cloud" and "Analytics"
- **Result**: See APAC cloud & analytics trends

### 3. Explore Charts (1 minute)
- **YoY Trend Chart**: Hover over lines to see exact revenue values
- **Service Share Chart**: Stacked bars show revenue mix per competitor
- **Export**: Click "Export" button on any chart to download CSV data

### 4. Read Insights (1 minute)
- Scroll to "Strategic Insights" section
- Each card shows:
  - Priority (high/medium/low) - indicated by left border color
  - Confidence level (High/Medium/Low)
  - Actionable recommendation
  - Relevant tags

---

## 📊 Understanding the Data

### Mock Dataset Overview
- **Years**: 2020-2024 (5 years historical)
- **Competitors**: Accenture, TCS, Cognizant, Infosys, NTT DATA
- **Regions**: NA (North America), EMEA (Europe/Middle East/Africa), APAC (Asia Pacific)
- **Services**: Cloud, Analytics, AI (Artificial Intelligence), Infra (Infrastructure)
- **Total Records**: 300 data points (5 competitors × 3 regions × 4 services × 5 years)

### Data Generation Logic
- **Base Revenue (2020)**: Realistic starting points per competitor/region/service
- **Growth Rates**: Service-specific, region-adjusted
  - AI: 11-13% YoY (explosive growth)
  - Cloud: 6-8% YoY (steady growth)
  - Analytics: 5-7% YoY (moderate growth)
  - Infrastructure: 2-3% YoY (maturing)
- **Variations**: Competitor-specific modifiers (TCS/Accenture slightly higher growth)

---

## 🎨 UI Components Guide

### KPI Tiles
1. **Market Size** (Dollar sign icon, blue) - Total revenue in USD millions
2. **Avg YoY Growth** (Trending up icon, green) - Average year-over-year growth percentage
3. **Market Leader** (Users icon, light blue) - Top competitor by share
4. **Fastest Growing** (Lightning icon, orange) - Service with highest growth

### Insight Cards
- **Left border color** indicates priority:
  - Orange = High priority
  - Light blue = Medium priority
  - Gray = Low priority
- **Badge** shows confidence level (High/Medium/Low)
- **Tags** at bottom categorize insight type (growth, opportunity, risk, etc.)

### Charts
- **YoY Trend** (Line chart): Shows revenue evolution over time by service
- **Service Share** (Stacked bar): Shows revenue distribution by competitor and service
- Both charts include source citations at bottom

### Filters
- **Chip-based**: Click to toggle on/off
- **Active filters** shown in blue
- **Reset All** link appears when filters are applied
- Multiple selections allowed in each category

---

## 🔧 Common Tasks

### Export Chart Data
1. Navigate to desired chart (YoY Trend or Service Share)
2. Apply filters if needed
3. Click "Export" button in top-right of chart
4. CSV file downloads automatically
5. Open in Excel/Google Sheets for further analysis

### Generate Custom Insights
1. Apply filters to focus on specific segment (e.g., AI in APAC)
2. Scroll to "Strategic Insights" section
3. Insights automatically recalculate based on filtered data
4. Look for "High Priority" insights (orange border)

### Compare Competitors
1. In filters, click 2-3 competitor names
2. Check "Service Share by Competitor" chart
3. Each competitor shown as separate bar with service breakdown
4. Hover for exact revenue numbers

### Analyze Regional Trends
1. Select single region (e.g., "APAC")
2. View "YoY Trend Chart" to see growth over time
3. Check KPI tiles for region-specific metrics
4. Read insights for regional recommendations

---

## 📁 Project Structure Reference

```
Ntt data/
├── app/
│   ├── page.tsx              ← Main dashboard page
│   ├── layout.tsx            ← Root layout with header/footer
│   └── globals.css           ← Global styles (Tailwind)
│
├── components/
│   ├── filters/
│   │   └── DashboardFilters.tsx    ← Filter chips
│   ├── kpis/
│   │   └── KPIDashboard.tsx        ← KPI tiles
│   ├── charts/
│   │   ├── YoYTrendChart.tsx       ← Line chart
│   │   └── ServiceShareChart.tsx   ← Stacked bar chart
│   ├── insights/
│   │   └── InsightCards.tsx        ← Insight cards
│   └── tables/
│       └── CompetitorTable.tsx     ← Competitor table
│
├── lib/
│   ├── data/
│   │   └── mockData.ts       ← Mock dataset (300 records)
│   ├── types.ts              ← TypeScript interfaces
│   ├── utils/
│   │   └── metrics.ts        ← Calculation functions
│   └── rules/
│       └── insightEngine.ts  ← Insight generation rules
│
├── docs/
│   ├── executive-deck.md     ← 12-slide deck content
│   ├── market-brief.md       ← 2-3 page brief
│   └── sources.md            ← Data sources list
│
└── README.md                 ← Full project documentation
```

---

## 🎓 Key Concepts

### CAGR (Compound Annual Growth Rate)
Formula: `((End Value / Start Value)^(1/years) - 1) × 100`

Example: If revenue grows from $100M to $150M over 5 years:
CAGR = ((150/100)^(1/5) - 1) × 100 = 8.45%

### Market Share
Formula: `(Competitor Revenue / Total Market Revenue) × 100`

Example: If Accenture has $86B revenue in a $385B market:
Share = (86/385) × 100 = 22.3%

### Segment Tags
- **Hot**: ≥7% avg YoY growth (high-priority)
- **Stable**: 4-6.9% avg YoY growth (monitor)
- **Watch**: <4% avg YoY growth (mature/saturating)

### Insight Confidence
- **High**: 3+ sources, data ≤18 months old
- **Medium**: 2 sources or 18-24 months old
- **Low**: 1 source or >24 months old

---

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
# Kill existing process on port 3000
npx kill-port 3000

# Or use different port
PORT=3001 npm run dev
```

### Dependencies not installing
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Charts not rendering
- Check browser console (F12) for errors
- Ensure data is loading (should see KPI values)
- Try refreshing page (Cmd+R / Ctrl+R)

### Filters not working
- Click "Reset All" to clear filter state
- Refresh page
- Check if data is available for filter combination

---

## 🚀 Next Steps

### For Analysts
1. Review **docs/executive-deck.md** for full findings
2. Read **docs/market-brief.md** for GTM recommendations
3. Check **docs/sources.md** for data lineage

### For Developers
1. Explore **lib/types.ts** for data models
2. Review **lib/utils/metrics.ts** for calculation logic
3. Study **lib/rules/insightEngine.ts** for insight rules
4. Customize components in **components/** folder

### For Leadership
1. Use dashboard for quick market snapshots
2. Export charts for presentations (PNG/CSV)
3. Reference executive deck for strategic discussions

---

## 📞 Support

### Documentation
- **Full README**: See README.md in project root
- **Executive Deck**: docs/executive-deck.md
- **Market Brief**: docs/market-brief.md
- **Data Sources**: docs/sources.md

### Contact
- **Questions**: research-analytics@nttdata.com
- **Issues**: [GitHub Issues] or internal ticketing

---

## ⚡ Quick Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type check (no emit)
npm run type-check
```

---

**You're all set! 🎉**

Open [http://localhost:3000](http://localhost:3000) and start exploring the dashboard.

For detailed documentation, see README.md.
