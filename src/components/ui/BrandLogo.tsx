import React from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "dark", className }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-sm",
          variant === "dark"
            ? "bg-navy-900 text-white"
            : "bg-cobalt-600 text-white"
        )}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 17.5L12 4L20 17.5H4Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M9 17.5L12 12L15 17.5"
            stroke="#10B981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-lg font-extrabold tracking-tight",
            variant === "dark" ? "text-navy-900" : "text-white"
          )}
        >
          {BRAND_CONFIG.name}
        </span>
        <span
          className={cn(
            "mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]",
            variant === "dark" ? "text-cobalt-600" : "text-emerald-400"
          )}
        >
          20+ States · Phygital
        </span>
      </span>
    </span>
  );
}
