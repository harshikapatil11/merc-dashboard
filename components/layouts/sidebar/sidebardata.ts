
import {
  LayoutDashboard,
  Plug,
  BarChart3,
  Zap,
  Map,
  FileText,
  Info,
} from "lucide-react";

export const SIDEBAR_ITEMS = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "New Connections",
    href: "/dashboard/new-connections",
    icon: Plug,
  },
  {
    label: "Reliability & Quality",
    href: "/dashboard/reliability",
    icon: BarChart3,
  },
  {
    label: "Power Interruptions",
    href: "/dashboard/power-interruptions",
    icon: Zap,
  },
  {
    label: "Division Summary",
    href: "/dashboard/division-summary",
    icon: Map,
  },
  {
    label: "Reports",
    href: "/dashboard/reports",
    icon: FileText,
  },
  {
    label: "About Dashboard",
    href: "/dashboard/about",
    icon: Info,
  },
];
