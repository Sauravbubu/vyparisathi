import React from "react";
import type { ServiceCategoryId } from "@/data/services";
import { cn } from "@/lib/utils";

interface CategoryArtBadgeProps {
  category: Exclude<ServiceCategoryId, "all">;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Multi-layered duotone SVG emblems locked strictly to:
 * - Brand Saffron-Orange: #F06906
 * - Deep Trust Navy:      #0F172A
 * - Verified WhatsApp:    #16A34A
 */
export function CategoryArtBadge({
  category,
  size = "sm",
  className,
}: CategoryArtBadgeProps) {
  const iconSize = size === "md" ? "h-7 w-7" : "h-5 w-5";
  const boxSize = size === "md" ? "h-12 w-12 rounded-2xl" : "h-9 w-9 rounded-xl";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center border border-border-subtle bg-gradient-to-br from-brand-50 via-white to-surface-tinted shadow-[var(--shadow-card)]",
        boxSize,
        className
      )}
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconSize}
      >
        {category === "gst-services" && (
          <>
            <rect x="5" y="4" width="17" height="22" rx="3" fill="#0F172A" fillOpacity="0.1" stroke="#0F172A" strokeWidth="1.8" />
            <path d="M9.5 11H17.5M9.5 15.5H15.5M9.5 20H13.5" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="22.5" cy="21.5" r="5.5" fill="#F06906" />
            <path d="M20.2 21.5L21.8 23.1L24.9 19.9" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {category === "income-tax-tds" && (
          <>
            <rect x="5" y="5" width="22" height="22" rx="4" fill="#F06906" fillOpacity="0.12" stroke="#0F172A" strokeWidth="1.8" />
            <path d="M10.5 10.5H21.5M10.5 14.5H18.5" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M11 22.5L14.5 19L17.5 21L21.5 17" stroke="#F06906" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="21.5" cy="17" r="2" fill="#16A34A" />
          </>
        )}
        {category === "accounting" && (
          <>
            <rect x="4" y="6" width="24" height="20" rx="3" fill="#0F172A" fillOpacity="0.08" stroke="#0F172A" strokeWidth="1.8" />
            <rect x="8.5" y="16" width="3.5" height="6" rx="1" fill="#F06906" />
            <rect x="14.25" y="12.5" width="3.5" height="9.5" rx="1" fill="#0F172A" />
            <rect x="20" y="10" width="3.5" height="12" rx="1" fill="#16A34A" />
          </>
        )}
        {category === "company-registration" && (
          <>
            <path d="M5 26V11.5L15 6V26H5Z" fill="#0F172A" fillOpacity="0.12" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M15 13H26.5V26H15V13Z" fill="#F06906" fillOpacity="0.16" stroke="#F06906" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M9 14H11.5M9 18H11.5M9 22H11.5" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M19.5 17.5H22.5M19.5 21.5H22.5" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
        {category === "financial-consulting" && (
          <>
            <circle cx="15" cy="16" r="10" fill="#F06906" fillOpacity="0.12" stroke="#0F172A" strokeWidth="1.8" />
            <path d="M10.5 19.5L14 15.5L17 17.5L22.5 11.5" stroke="#F06906" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M19.5 11.5H22.5V14.5" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {category === "licenses-registrations" && (
          <>
            <path d="M16 4L25 8V15.5C25 21.2 21.1 25.9 16 28C10.9 25.9 7 21.2 7 15.5V8L16 4Z" fill="#F06906" fillOpacity="0.14" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M12.5 16L15 18.5L20 13.5" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {category === "trademark" && (
          <>
            <circle cx="16" cy="16" r="10.5" fill="#0F172A" fillOpacity="0.08" stroke="#0F172A" strokeWidth="1.8" />
            <circle cx="16" cy="16" r="7" fill="#F06906" fillOpacity="0.18" stroke="#F06906" strokeWidth="1.5" />
            <text x="16" y="19.5" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="800" fontFamily="sans-serif">
              TM
            </text>
          </>
        )}
        {category === "iso" && (
          <>
            <circle cx="16" cy="13.5" r="8" fill="#F06906" fillOpacity="0.15" stroke="#F06906" strokeWidth="1.8" />
            <path d="M12.5 20L10.5 27.5L16 24.5L21.5 27.5L19.5 20" fill="#0F172A" fillOpacity="0.15" stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M13 13.5L15 15.5L19.5 11" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {category === "digital-web-app" && (
          <>
            <rect x="4" y="6" width="24" height="16.5" rx="3" fill="#0F172A" fillOpacity="0.1" stroke="#0F172A" strokeWidth="1.8" />
            <path d="M4 11H28" stroke="#0F172A" strokeWidth="1.6" />
            <circle cx="8" cy="8.5" r="1" fill="#F06906" />
            <circle cx="11.5" cy="8.5" r="1" fill="#16A34A" />
            <path d="M12 16.5L14.5 14.5M14.5 14.5L12 12.5" stroke="#F06906" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17.5 18H21.5" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M11 26H21" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
        {category === "others" && (
          <>
            <rect x="6" y="5" width="20" height="22" rx="3" fill="#F06906" fillOpacity="0.12" stroke="#0F172A" strokeWidth="1.8" />
            <path d="M11 11.5H21M11 16H21M11 20.5H16" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="21.5" cy="21" r="4" fill="#16A34A" />
            <path d="M19.8 21L21 22.2L23.3 19.9" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>
    </span>
  );
}
