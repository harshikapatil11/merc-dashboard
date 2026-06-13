"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { COLORS } from "@/constants/colors";
import { SIDEBAR_ITEMS } from "./sidebardata";

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className="flex flex-col transition-all duration-300"
      style={{
        width: collapsed ? "86px" : "280px",
        backgroundColor: COLORS.sidebarBackground,
      }}
    >
      <div className="border-b border-white/10 p-4">
        <div className="flex items-center justify-between gap-3">
          {!collapsed && (
            <div>
              <h2 className="text-lg font-semibold text-white">Distribution</h2>
              <p className="text-xs text-white/70">Public Dashboard</p>
            </div>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-md p-2 text-white transition hover:bg-white/10"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-2">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
                item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  title={collapsed ? item.label : ""}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 transition-all hover:bg-white/10"
                  style={{
                    backgroundColor: active ? COLORS.sidebarActive : "transparent",
                    color: COLORS.white,
                  }}
                >
                  <Icon size={18} />
                  {!collapsed && <span className="text-sm">{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {!collapsed && (
      <div className="px-4 pb-6">
        <div
          className="rounded-xl p-3 text-xs"
          style={{ backgroundColor: COLORS.darker }}
        >
          <p className="text-white/70">Last Updated</p>
          <p className="mt-1 font-semibold text-white">11 Jun 2026</p>
          <p className="text-white/70">06:30 PM</p>
        </div>
      </div>
    )}
    </aside>
  );
}