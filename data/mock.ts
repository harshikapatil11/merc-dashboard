import { CHART_COLORS } from "@/constants/colors";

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
    value: "4,640",
    delta: "+12% from last quarter",
    trend: "up",
    iconName: "Users",
    colorType: "applications",
  },
  {
    title: "Connections Released",
    value: "3,955",
    delta: "+8% against target",
    trend: "up",
    iconName: "PlugZap",
    colorType: "connections",
  },
  {
    title: "Total Charges Collected",
    value: "₹215.9 Cr",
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

/* Re-calculated master records mapped to primary real-world Raigad Divisions */
export const divisionPerformance: DivisionPerformancePoint[] = [
  { name: "Panvel", applications: 980, released: 840, timeTaken: 4.6, charges: 62.0 },
  { name: "Alibag", applications: 945, released: 805, timeTaken: 4.9, charges: 47.0 },
  { name: "Karjat", applications: 910, released: 780, timeTaken: 5.2, charges: 45.0 },
  { name: "Mahad", applications: 930, released: 790, timeTaken: 5.0, charges: 34.0 },
  { name: "Pen", applications: 875, released: 740, timeTaken: 5.6, charges: 27.9 },
];

export const reliabilityTrend: TrendPoint[] = [
  { name: "Apr", applications: 810, released: 690 },
  { name: "May", applications: 845, released: 720 },
  { name: "Jun", applications: 890, released: 760 },
  { name: "Jul", applications: 920, released: 785 },
  { name: "Aug", applications: 980, released: 840 },
];

export const newConnectionsTrend: TrendPoint[] = [
  { name: "Jan", applications: 760, released: 620 },
  { name: "Feb", applications: 790, released: 645 },
  { name: "Mar", applications: 820, released: 680 },
  { name: "Apr", applications: 850, released: 710 },
  { name: "May", applications: 890, released: 750 },
  { name: "Jun", applications: 945, released: 805 },
];

/* Synced accurately with divisionPerformance metrics */
export const processingTimeByDivision = [
  { division: "Panvel", time: 4.6 },
  { division: "Alibag", time: 4.9 },
  { division: "Mahad", time: 5.0 },
  { division: "Karjat", time: 5.2 },
  { division: "Pen", time: 5.6 },
];

/* Normalized breakdown of target total revenue collections */
export const chargesByDivision: SegmentPoint[] = [
  { name: "Panvel", value: 62.0, color: CHART_COLORS.interruption[0] },
  { name: "Alibag", value: 47.0, color: CHART_COLORS.interruption[1] },
  { name: "Karjat", value: 45.0, color: CHART_COLORS.interruption[2] },
  { name: "Mahad", value: 34.0, color: CHART_COLORS.interruption[3] },
  { name: "Pen", value: 27.9, color: CHART_COLORS.barCharges },
];

export const supplyHoursTrend = [
  { name: "W1", applications: 166, released: 95.4 },
  { name: "W2", applications: 166, released: 95.7 },
  { name: "W3", applications: 167, released: 96.1 },
  { name: "W4", applications: 168, released: 96.4 },
  { name: "W5", applications: 169, released: 96.8 },
];

export const divisionReliability = [
  { division: "Panvel", score: 96.4 },
  { division: "Alibag", score: 95.9 },
  { division: "Mahad", score: 95.2 },
  { division: "Karjat", score: 94.8 },
  { division: "Pen", score: 93.7 },
];

export const interruptionHoursByDivision = [
  { division: "Panvel", hours: 18 },
  { division: "Alibag", hours: 21 },
  { division: "Mahad", hours: 20 },
  { division: "Karjat", hours: 24 },
  { division: "Pen", hours: 28 },
];

export const weeklyInterruptionTrend = [
  { name: "W1", interruptions: 5, hours: 14 },
  { name: "W2", interruptions: 6, hours: 16 },
  { name: "W3", interruptions: 4, hours: 12 },
  { name: "W4", interruptions: 5, hours: 13 },
  { name: "W5", interruptions: 4, hours: 10 },
];

export const causeComparison = [
  { division: "Panvel", maintenance: 7, weather: 3, equipment: 4, grid: 2 },
  { division: "Karjat", maintenance: 5, weather: 4, equipment: 6, grid: 3 },
  { division: "Alibag", maintenance: 6, weather: 3, equipment: 5, grid: 2 },
  { division: "Pen", maintenance: 8, weather: 5, equipment: 7, grid: 4 },
  { division: "Mahad", maintenance: 6, weather: 2, equipment: 4, grid: 3 },
];

/* Aggregated compliance performance values matching active regional profiles */
export const divisionSummaryData = [
  { division: "Panvel", score: 94, connections: 3180, reliability: 96.2, interruptions: 18 },
  { division: "Alibag", score: 92, connections: 3020, reliability: 95.6, interruptions: 21 },
  { division: "Mahad", score: 90, connections: 2825, reliability: 95.2, interruptions: 20 },
  { division: "Karjat", score: 89, connections: 2875, reliability: 94.8, interruptions: 24 },
  { division: "Pen", score: 86, connections: 2640, reliability: 93.9, interruptions: 28 },
];

export const interruptionBreakdown: SegmentPoint[] = [
  { name: "Transformer Failures", value: 38, color: CHART_COLORS.interruption[0] },
  { name: "Feeder Tripping", value: 27, color: CHART_COLORS.interruption[1] },
  { name: "Weather Disruption", value: 19, color: CHART_COLORS.interruption[2] },
  { name: "Other Line Faults", value: 16, color: CHART_COLORS.interruption[3] },
];

export const monthlyConnections = divisionPerformance;

/* Master metrics structure for complete high-level overview matrices */
export const divisionMetrics: DivisionMetric[] = [
  { division: "Panvel", connections: 3180, released: 3060, reliability: 96.2, complaints: 24 },
  { division: "Alibag", connections: 3020, released: 2925, reliability: 95.6, complaints: 31 },
  { division: "Mahad", connections: 2825, released: 2710, reliability: 95.2, complaints: 29 },
  { division: "Karjat", connections: 2875, released: 2745, reliability: 94.8, complaints: 38 },
  { division: "Pen", connections: 2640, released: 2550, reliability: 93.9, complaints: 44 },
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