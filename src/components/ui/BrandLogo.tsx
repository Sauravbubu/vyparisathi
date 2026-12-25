import React from "react";
import Image from "next/image";
import { BRAND_CONFIG } from "@/config/brand";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "dark", className }: BrandLogoProps) {
  const isLightHeader = variant === "dark";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src={
          isLightHeader
            ? "/images/logo-emblem.png"
            : "/images/logo-emblem-dark.png"
        }
        alt={`${BRAND_CONFIG.name} emblem`}
        width={44}
        height={44}
        priority
        className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11"
      />

      <span
        aria-hidden="true"
        className={cn(
          "h-8 w-[1.5px] shrink-0 rounded-full",
          isLightHeader ? "bg-[#0A2463]/25" : "bg-white/25"
        )}
      />

      <span className="flex flex-col leading-none">
        <span className="font-heading text-[19px] font-extrabold tracking-tight sm:text-[21px]">
          <span className={isLightHeader ? "text-[#0A2463]" : "text-white"}>
            Vyapari{" "}
          </span>
          <span className={isLightHeader ? "text-[#F06906]" : "text-[#FB923C]"}>
            Sathi
          </span>
        </span>
        <span
          className={cn(
            "mt-0.5 hidden text-[11px] font-semibold tracking-wide sm:block",
            isLightHeader ? "text-slate-600" : "text-slate-300"
          )}
        >
          GST &amp; Business Compliance · 20+ States
        </span>
      </span>
    </span>
  );
}
