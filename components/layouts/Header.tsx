"use client";

import Link from "next/link";
import { Bolt } from "lucide-react";

import { COLORS } from "@/constants/colors";

export default function Header() {
  return (
    <header
      className="flex h-16 items-center justify-between border-b px-6 shadow-[0_8px_30px_-20px_rgba(15,23,42,0.2)]"
      style={{
        backgroundColor: COLORS.headerBackground,
        borderColor: COLORS.headerBorder,
      }}
    >
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard"
          className="flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 hover:opacity-90"
          style={{ backgroundColor: COLORS.primary }}
        >
          <Bolt size={20} color={COLORS.white} />
        </Link>

        <div>
          <h1 className="text-base font-semibold" style={{ color: COLORS.text }}>
            Distribution Licensee Dashboard
          </h1>
          <p className="text-xs" style={{ color: COLORS.textSecondary }}>
            MERC public performance overview
          </p>
        </div>
      </div>

      <Link
        href="/dashboard/about"
        className="rounded-xl px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:opacity-90"
        style={{ backgroundColor: COLORS.aboutButton }}
      >
        About Us
      </Link>
    </header>
  );
}