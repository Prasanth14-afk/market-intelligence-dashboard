# Market Intelligence Dashboard for IT/BPS

> A comprehensive web dashboard consolidating secondary research on the IT & BPS market into actionable insights for leadership and sales teams.

## 🎯 Purpose & Outcomes

**Goal:** Build a web dashboard that consolidates secondary research on the IT & BPS market into actionable insights for leadership and sales—mirroring NTT DATA's research + GTM + storytelling focus.

### Deliverables
- **Interactive Web Dashboard** – Real-time filtering, KPIs, charts, and insights
- **10–12 Slide Executive Deck** – Exported visuals and strategic recommendations
- **2–3 Page Brief/Whitepaper** – Methodology, data sources, and GTM recommendations

---

## 🔍 Core Questions to Answer

1. **How is the market evolving?** (size, YoY trends, CAGR, by region/service)
2. **Who is winning and where?** (competitor share, strengths, positioning)
3. **Where should we play?** (hot segments, underpenetrated geos, industry verticals)
4. **What should we say?** (value propositions & proof points backed by data)

---

## 👥 User Roles & Stories

### Leadership (VP/Director)
- **Story:** "I need a 2-minute snapshot of market growth and where to invest."
- **Acceptance:** Sees top KPIs + 3 "What to do next" recommendations on load.

### Sales/GTM
- **Story:** "I need competitive notes and a pitch angle for a target account."
- **Acceptance:** Can filter by region/service and export a slide with value props.

### Marketing/Analyst
- **Story:** "I need credible stats and a chart to cite in content."
- **Acceptance:** Can reference each chart's data source and download visuals.

---

## 📋 Features & Requirements

### MVP Features

#### Filters
- **Year** – Select specific year or range
- **Region** – APAC, EMEA, NA
- **Service Line** – Cloud, Analytics, AI, Infrastructure
- **Competitor** – Multi-select for comparison

#### KPI Tiles
1. **Market Size ($)** – Total revenue for selection
2. **Avg YoY Growth (%)** – Average year-over-year growth
3. **Top 3 Competitors** – By revenue in selection
4. **Fastest-growing Service Line** – Rule-derived

#### Charts
1. **YoY Trend Chart** – Revenue trends across selected filters
2. **Service-Line Share by Competitor** – Stacked bar chart for Year & Region

#### Additional Components
- **Competitor Profiles Table** – Offerings, strengths, focus verticals, notes
- **Insight Cards** – Rule-based recommendations that update with filters
- **Source Traceability** – Each chart displays data source(s)
- **Export Functionality** – Download chart PNGs + templated deck

### Stretch Features (Optional)
- CSV Upload to replace mock data
- Account Lens with tailored value propositions
- Whitepaper Generator (Markdown → PDF)
- Confidence Badges (High/Medium/Low based on source quality)

---

## 🗄️ Data Schema

### MarketDatum
```typescript
{
  year: number;              // e.g., 2023
  region: "APAC" | "EMEA" | "NA";
  service: "Cloud" | "Analytics" | "AI" | "Infra";
  competitor: string;        // e.g., "Accenture", "TCS"
  revenueUSD: number;        // in millions
  yoyGrowthPct: number;      // percentage
  source: string;            // e.g., "Statista 2024; Company AR 2023"
}
```

### CompetitorNote
```typescript
{
  competitor: string;
  offerings: string;         // Short description
  strengths: string;         // Key strengths
  verticals: string[];       // Focus industries
  notes: string;            // Additional insights
  source: string;           // Citation
}
```

### Derived Metrics

**CAGR (N years):**
```
((lastYearRevenue / firstYearRevenue)^(1/N) - 1) * 100
```

**Share by Competitor:**
```
competitorRevenue / totalRevenueInSelection
```

**Hot Segment Rules:**
- **Hot:** avgYoY ≥ 7% (last 3 years)
- **Stable:** 4–6.9%
- **Watch:** < 4%

**Momentum Flag:**
- If YoY(current) - YoY(prev) ≥ 2pp → "Acceleration"

---

## 📊 Data Sources

### Industry Research
- **Gartner, IDC, Everest Group, HfS/ISG, Statista** – Cite report + year
- **Public Filings** – Annual reports/10-Ks (Accenture, Cognizant, TCS, Infosys, NTT DATA)
- **Press & Investor Decks** – Growth narratives, segment revenue
- **Public Datasets** – World Bank/IMF for macro context

### Citation Guidelines
- For paywalled content, summarize publicly available topline metrics
- Mark estimates clearly with assumptions
- Maintain `sources.md` for complete data lineage

---

## 🎨 UX & Design Guidelines

### Minimalistic Color Palette
```
Primary:    #1a1a2e (Deep Navy)
Secondary:  #16213e (Slate Blue)
Accent:     #0f4c75 (Ocean Blue)
Highlight:  #3282b8 (Sky Blue)
Success:    #22c55e (Green)
Warning:    #f59e0b (Amber)
Error:      #ef4444 (Red)
Background: #f8fafc (Light Gray)
Text:       #1e293b (Charcoal)
```

### Design Principles
- **First screen** = KPIs + 3 crisp recommendations
- **Filters always visible** – Changes update immediately
- **Every chart shows:** Title, units, timeframe, source label
- **Insight copy:** Short, actionable, business tone (≤140 chars)
- **Accessibility:** Legible fonts, descriptive alt text, keyboard nav

---

## 🧠 Insight Rules (Rule Engine)

### 1. Fastest-Growing Service
```
IF avgYoY(service) = max(all services)
THEN "Fastest-growing service: {service} at {x}% avg YoY—lean GTM and case studies here."
```

### 2. Regional Outlier
```
IF avgYoY(service, region) ≥ avgYoY(service, global) + 2pp
THEN "{region} over-indexes in {service} growth—prioritize pipeline generation."
```

### 3. Share vs. Growth Mismatch
```
IF competitorShare ≥ 25% AND avgYoY ≤ 3%
THEN "Leader is stagnating; disruptive positioning opportunity."
```

### 4. New Bet Flag
```
IF AI_share < 10% AND avgYoY(AI) ≥ 8% in region
THEN "Underserved AI demand—craft POV + pilot offers."
```

### 5. Confidence Badge
```
IF sources < 2 OR latestSourceAge > 18 months
THEN Display "Low Confidence" badge
```

---

## ✅ Acceptance Criteria

### Dashboard (MVP)
- [x] Global filters working (Year/Region/Service/Competitor)
- [x] KPI tiles (Market size, Avg YoY, Top 3, Fastest-growing)
- [x] YoY Trend chart updates with filters
- [x] Stacked bar: Service-line share by competitor
- [x] Competitor table with notes & sources
- [x] Insight cards trigger per rules
- [x] Source labels shown on each visual
- [x] Export PNG functionality

### Executive Deck (10–12 slides)
1. Title & objective
2. Method & sources (with confidence notes)
3. Market size & CAGR (global)
4. Regional split & growth
5. Service-line growth (last 3–5 years)
6. Competitive share (top 5)
7. Fastest-growing segments
8. White-space opportunities
9. Recommended GTM motions (3–5)
10. Value proposition bullets by target vertical
11. Example case studies / proof points
12. Next steps & risks/assumptions

### Brief/Whitepaper (2–3 pages)
- Executive summary (≤150 words)
- Key findings (bulleted, with data points)
- GTM recommendations (prioritized)
- Data sources & assumptions

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- Modern web browser

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Project Structure
```
market-intelligence-dashboard/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main dashboard page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── filters/          # Filter components
│   ├── kpis/             # KPI tile components
│   ├── charts/           # Chart components
│   ├── insights/         # Insight card components
│   └── tables/           # Table components
├── lib/                   # Utilities and logic
│   ├── data/             # Mock data and schemas
│   ├── metrics/          # Derived metric calculations
│   ├── rules/            # Insight rule engine
│   └── utils/            # Helper functions
├── public/               # Static assets
└── docs/                 # Documentation
    ├── deck/             # Executive deck
    └── brief/            # Whitepaper
```

---

## 📊 Replacing Mock Data with CSV

### CSV Format
The dashboard expects CSV files with the following columns:

**market-data.csv:**
```csv
year,region,service,competitor,revenueUSD,yoyGrowthPct,source
2023,NA,Cloud,Accenture,12500,8.5,"Accenture AR 2023"
2023,APAC,AI,TCS,3200,12.3,"TCS Q4 2023 Report"
```

**competitor-notes.csv:**
```csv
competitor,offerings,strengths,verticals,notes,source
Accenture,"Cloud migration, AI consulting","Global reach, innovation labs","Financial Services;Healthcare","Strong AI partnerships","Company website 2024"
```

### Upload Process
1. Navigate to dashboard settings (gear icon)
2. Click "Upload Data"
3. Select your CSV file(s)
4. Validate data format
5. Confirm import

---

## 📈 Evaluation Rubric (Self-Score 1–5)

| Dimension | Score | Notes |
|-----------|-------|-------|
| **Analytical depth** | /5 | Trends, CAGR, white-space identification |
| **Credibility** | /5 | Clear sourcing, confidence flags, dated citations |
| **Clarity** | /5 | Insightful copy, readable visuals, intuitive filters |
| **Actionability** | /5 | GTM recommendations link to evidence |
| **Polish** | /5 | Cohesive deck, tidy README, smooth interactions |

---

## 🎯 GTM Toolkit Content

### Who to Target
"NA enterprise, 10k+ FTE, legacy infra, analytics modernization appetite."

### What to Pitch
"AI + analytics ops bundle; outcome-based pricing for PoCs."

### Proof Points
"2 case studies; benchmark: +6–9% efficiency, −15% infra cost."

### Next Steps
"3-month campaign; 10 named accounts; SDR + SME pairing."

---

## 🔧 Known Limitations & Assumptions

### Assumptions
- Mock data is representative of market trends (2020-2024)
- Regional categorization follows standard geo-definitions
- Competitor revenue estimates based on publicly available data
- Service line definitions aligned with Gartner taxonomy

### Limitations
- Dashboard uses static data (refresh requires re-import)
- Export functionality limited to PNG (PPT requires manual assembly)
- No real-time API integration
- Limited to 5-year historical view

### Future Enhancements
- Real-time data connectors (API integrations)
- Advanced analytics (predictive modeling, scenario planning)
- Collaborative features (annotations, shared views)
- Mobile-responsive optimization
- Multi-language support

---

## 📝 License & Attribution

This project is built for internal NTT DATA use. All data sources are cited inline and in `sources.md`.

### Third-Party Assets
- **Charts:** Recharts (MIT License)
- **UI Components:** shadcn/ui (MIT License)
- **Icons:** Lucide React (ISC License)

---

## 📞 Support & Contribution

For questions or contributions, please contact:
- **Project Lead:** [Your Name]
- **Team:** Market Intelligence & GTM Analytics

---

## 📅 Development Timeline

- **Day 1–2:** Data model + mock dataset; filters & KPIs
- **Day 3–4:** Charts + insight rules; source labeling
- **Day 5:** Competitor notes + export; polish UI
- **Day 6:** Build deck + 2-pager; QA
- **Day 7:** Final pass; walkthrough video

---

## 🌟 What "Done" Looks Like

- ✅ A non-technical stakeholder can answer the Core Questions in ≤5 minutes
- ✅ Every chart and KPI has a visible source
- ✅ At least 5 fixed insight messages generated by rules
- ✅ Deck includes 3 concrete GTM moves tied to data
- ✅ README documents data lineage and assumptions

---

**Built with** ❤️ **using Next.js, TypeScript, and Tailwind CSS**
