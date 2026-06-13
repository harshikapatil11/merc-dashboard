import { CHART_COLORS, KPI_COLORS } from "@/constants/colors";

export interface DashboardKPI {
  title: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  iconName: "Users" | "PlugZap" | "Clock3" | "IndianRupee";
  colorType: "applications" | "connections" | "charges" | "updated";
}

export interface DivisionPerformancePoint {
  name: string;
  applications: number;
  released: number;
  timeTaken: number;
  charges: number;
}

export interface TrendPoint {
  name: string;
  applications: number;
  released: number;
}

export interface SegmentPoint {
  name: string;
  value: number;
  color: string;
}

export interface DivisionMetric {
  division: string;
  connections: number;
  released: number;
  reliability: number;
  complaints: number;
}

export interface ReportItem {
  title: string;
  summary: string;
  status: string;
  updated: string;
}

export const dashboardKPIs: DashboardKPI[] = [
  {
    title: "Applications Received",
    value: "49",
    delta: "+12% from last quarter",
    trend: "up",
    iconName: "Users",
    colorType: "applications",
  },
  {
    title: "Connections Released",
    value: "32",
    delta: "+8% against target",
    trend: "up",
    iconName: "PlugZap",
    colorType: "connections",
  },
  {
    title: "Total Charges Collected",
    value: "₹3.2 Cr",
    delta: "+6.4% collection growth",
    trend: "up",
    iconName: "IndianRupee",
    colorType: "charges",
  },
  {
    title: "Last Updated",
    value: "Today",
    delta: "Public snapshot refreshed",
    trend: "up",
    iconName: "Clock3",
    colorType: "updated",
  },
];

export const divisionPerformance: DivisionPerformancePoint[] = [
  { name: "Central", applications: 980, released: 840, timeTaken: 4.6, charges: 48.2 },
  { name: "North", applications: 910, released: 780, timeTaken: 5.2, charges: 41.7 },
  { name: "South", applications: 945, released: 805, timeTaken: 4.9, charges: 43.6 },
  { name: "West", applications: 875, released: 740, timeTaken: 5.6, charges: 39.5 },
  { name: "East", applications: 930, released: 790, timeTaken: 5.0, charges: 42.9 },
];

export const reliabilityTrend: TrendPoint[] = [
  { name: "Apr", applications: 41, released: 28 },
  { name: "May", applications: 43, released: 29 },
  { name: "Jun", applications: 45, released: 31 },
  { name: "Jul", applications: 47, released: 32 },
  { name: "Aug", applications: 49, released: 34 },
];

export const interruptionBreakdown: SegmentPoint[] = [
  { name: "Transformer", value: 38, color: CHART_COLORS.interruption[0] },
  { name: "Feeder", value: 27, color: CHART_COLORS.interruption[1] },
  { name: "Weather", value: 19, color: CHART_COLORS.interruption[2] },
  { name: "Other", value: 16, color: CHART_COLORS.interruption[3] },
];

export const monthlyConnections = divisionPerformance;

export const divisionMetrics: DivisionMetric[] = [
  { division: "Central", connections: 3180, released: 3060, reliability: 96.2, complaints: 24 },
  { division: "North", connections: 2875, released: 2745, reliability: 94.8, complaints: 38 },
  { division: "South", connections: 3020, released: 2925, reliability: 95.6, complaints: 31 },
  { division: "West", connections: 2640, released: 2550, reliability: 93.9, complaints: 44 },
  { division: "East", connections: 2825, released: 2710, reliability: 95.2, complaints: 29 },
];

export const reportItems: ReportItem[] = [
  {
    title: "Monthly Licensee Performance",
    summary: "Covers connection release, quality, and tariff collection trends.",
    status: "Ready",
    updated: "2 hrs ago",
  },
  {
    title: "Interruption Root Cause Analysis",
    summary: "Breakdown of outages by feeder, weather, and equipment failure.",
    status: "Reviewed",
    updated: "Today",
  },
  {
    title: "Division Compliance Snapshot",
    summary: "Highlights compliance performance and pending corrective actions.",
    status: "Updated",
    updated: "Yesterday",
  },
];

export const lastUpdated = {
  date: "11 Jun 2026",
  time: "06:30 PM",
};
