import type { Project } from "./types";

// Copy: work section handoff, Nov 24. Images are recreations with made-up
// numbers and SKUs, labeled "sample data" inside each image. Never use the
// real dashboard screenshots.
export const discrepancyDashboard: Project = {
  slug: "discrepancy-dashboard",
  published: true,
  date: "2026-10",
  title: "Receipt discrepancy dashboard",
  org: "Starbucks",
  year: "2026",
  cardLine:
    "Years of receipt problems in a Smartsheet log, turned into a dashboard that shows the patterns.",
  summary:
    "I turned years of receipt-discrepancy records on the Nestlé account into a Tableau dashboard that shows which SKUs keep causing problems, what they add up to, and when they spike.",
  spineLabel: "discrepancy dashboard · 2026",
  spec: {
    role: "Distribution Analyst; owned it end to end, from requirements to dashboard",
    tools: ["Smartsheet", "Python", "Streamlit", "Tableau"],
    result:
      "A structured way to spot recurring discrepancy patterns; an automated refresh designed, projected to save about 5 hours a week",
  },
  problem: [
    "Every shortage, overage, damaged delivery, billing adjustment and customer credit on the Nestlé account, part of the Global Coffee Alliance, gets logged in Smartsheet. By 2026 that log held several years of records from four distribution centers, going back to 2022.",
    "But the log was built for recordkeeping. It couldn't show which SKUs kept coming up, what the discrepancies added up to, when they spiked, or which distribution centers they came from. Every answer meant digging through the log by hand.",
  ],
  approach: [
    {
      label: "Started with the questions.",
      text: "With my supervisor, I defined the business questions the dashboard had to answer and the KPIs behind them: credit requests, billing issues, net dollar impact, and how much gets closed out.",
    },
    {
      label: "Cleaned the data.",
      text: "My access didn't allow a direct connection to Smartsheet, so I exported the log to CSV, then reviewed and cleaned the fields. I joined it to the SKU master list, so every record carries its product category, whether it's a core or limited-time item, and the planners who own it.",
    },
    {
      label: "Prototyped in Python.",
      text: "My first version, in Python and Streamlit, broke discrepancies down by type, SKU, planner, dollar value, distribution center and month, with a detail panel for each SKU.",
    },
    {
      label: "Moved it to Tableau.",
      text: "Streamlit allowed more customization, but the team already knew Tableau and could open and maintain it without me. I traded flexibility for something the team would keep using. One switch flips every chart between issue counts and dollar impact, and clicking a SKU or a month filters the rest of the dashboard.",
    },
  ],
  result: [
    "The dashboard gives the team a structured way to spot recurring problems: which SKUs drive the most credits and billing issues, how the net impact moves month to month, and how much gets closed out. It points to where to dig deeper, instead of starting from the raw log.",
    "The next step is refreshing the data automatically as new records come into Smartsheet. That's designed but not built yet, and it's projected to save about 5 hours of manual reporting a week.",
  ],
  media: [
    {
      kind: "image",
      src: "/images/work/discrepancy-dashboard/tableau-sample.png",
      alt: "Recreation of the Tableau dashboard with sample data: four KPI tiles, top SKUs by dollar amount, and a monthly trend",
      caption: "The Tableau dashboard, recreated with sample data.",
    },
    {
      kind: "image",
      src: "/images/work/discrepancy-dashboard/streamlit-sample.png",
      alt: "Recreation of the Streamlit prototype with sample data: KPI tiles, top SKU drivers, and a SKU detail panel",
      caption: "The first version in Python and Streamlit, recreated with sample data.",
    },
    {
      kind: "image",
      src: "/images/work/discrepancy-dashboard/how-it-fits.png",
      alt: "Diagram: Smartsheet log, export and clean, Streamlit prototype set aside, Tableau dashboard in use, automated refresh as the next step",
      caption: "How it fits together, with the automated refresh as the next step.",
    },
  ],
  highlights: {
    title: "at a glance",
    items: [
      { label: "time saved, projected", value: "~5 hrs", note: "a week, once the refresh is built" },
      { label: "history covered", value: "Since 2022", note: "four distribution centers" },
    ],
  },
  tags: ["supply-chain", "data"],
};
