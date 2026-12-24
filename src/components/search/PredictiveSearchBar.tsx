"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import { searchServices, type ComplianceService } from "@/data/services";
import { useLeadModal } from "@/context/LeadModalContext";
import { useLocation } from "@/context/LocationContext";
import { cn, formatINR } from "@/lib/utils";
import { buildDoubtWhatsAppUrl } from "@/lib/whatsapp";

interface PredictiveSearchBarProps {
  placeholder?: string;
  size?: "md" | "lg";
  autoFocus?: boolean;
  onSelectService?: (service: ComplianceService) => void;
  className?: string;
  initialQuery?: string;
  onQueryChange?: (q: string) => void;
}

export function PredictiveSearchBar({
  placeholder = "Search GST, Pvt Ltd, ITR, Trademark, FSSAI, ISO...",
  size = "lg",
  autoFocus = false,
  onSelectService,
  className,
  initialQuery = "",
  onQueryChange,
}: PredictiveSearchBarProps) {
  const router = useRouter();
  const { openLeadModal } = useLeadModal();
  const { matchedBranch } = useLocation();

  const [query, setQuery] = useState(initialQuery);
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchServices(query).slice(0, 7);
  }, [query]);

  const showDropdown = isFocused && query.trim().length > 0;

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleChange = (val: string) => {
    setQuery(val);
    setActiveIndex(-1);
    onQueryChange?.(val);
  };

  const handleSelect = (service: ComplianceService) => {
    setIsFocused(false);
    if (onSelectService) {
      onSelectService(service);
    } else {
      router.push(`/services/${service.slug}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && results[activeIndex]) {
        handleSelect(results[activeIndex]);
      } else if (results.length > 0) {
        handleSelect(results[0]);
      } else {
        router.push(`/services?q=${encodeURIComponent(query.trim())}`);
        setIsFocused(false);
      }
    } else if (e.key === "Escape") {
      setIsFocused(false);
    }
  };

  const fallbackWaUrl = buildDoubtWhatsAppUrl(
    matchedBranch,
    query.trim() ? `custom service "${query.trim()}"` : undefined
  );

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <div
        className={cn(
          "flex items-center rounded-2xl border bg-white transition",
          isFocused
            ? "border-cobalt-600 ring-4 ring-cobalt-600/10 shadow-md"
            : "border-orange-200/90 shadow-sm hover:border-orange-300",
          size === "lg" ? "px-4 py-1.5" : "px-3.5 py-1"
        )}
      >
        <Search
          className={cn(
            "shrink-0 text-slate-400",
            size === "lg" ? "h-5 w-5" : "h-4 w-4"
          )}
        />
        <input
          type="text"
          value={query}
          autoFocus={autoFocus}
          onFocus={() => setIsFocused(true)}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search compliance services"
          className={cn(
            "w-full bg-transparent px-3 text-navy-900 placeholder:text-slate-400 focus:outline-none",
            size === "lg" ? "py-3 text-sm sm:text-base" : "py-2 text-sm"
          )}
        />
        {query ? (
          <button
            type="button"
            onClick={() => handleChange("")}
            aria-label="Clear search"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-navy-900"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
        <Link
          href={query.trim() ? `/services?q=${encodeURIComponent(query.trim())}` : "/services"}
          className={cn(
            "ml-1 hidden shrink-0 items-center gap-1.5 rounded-xl bg-cobalt-600 font-semibold text-white transition hover:bg-cobalt-700 sm:inline-flex",
            size === "lg" ? "px-4 py-2.5 text-sm" : "px-3 py-1.5 text-xs"
          )}
        >
          Search
        </Link>
      </div>

      {showDropdown ? (
        <div
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-2xl border border-orange-200/80 bg-white shadow-xl"
          role="listbox"
        >
          {results.length > 0 ? (
            <div>
              <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                {results.map((service, idx) => (
                  <li
                    key={service.slug}
                    role="option"
                    aria-selected={idx === activeIndex}
                    className={cn(
                      "flex items-center justify-between gap-3 px-4 py-3 transition",
                      idx === activeIndex ? "bg-cobalt-50/70" : "hover:bg-orange-50/50"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelect(service)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate font-semibold text-sm text-navy-900">
                          {service.title}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                          {service.categoryLabel.split(" ")[0]}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        From{" "}
                        <span className="font-semibold text-navy-900">
                          {formatINR(service.startingPrice)}
                        </span>
                        {service.priceUnit ? ` ${service.priceUnit}` : ""} ·{" "}
                        {service.estimatedTimeline}
                      </p>
                    </button>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsFocused(false);
                          openLeadModal({
                            serviceName: service.title,
                            serviceSlug: service.slug,
                          });
                        }}
                        title={`Start ${service.title} on WhatsApp`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </button>
                      <Link
                        href={`/services/${service.slug}`}
                        onClick={() => setIsFocused(false)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 transition hover:border-cobalt-600 hover:text-cobalt-600"
                      >
                        View
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t border-orange-100 bg-orange-50/60 px-4 py-2.5 text-xs">
                <span className="text-slate-500">
                  Showing top {results.length} matches
                </span>
                <Link
                  href={`/services?q=${encodeURIComponent(query.trim())}`}
                  onClick={() => setIsFocused(false)}
                  className="font-semibold text-cobalt-600 hover:text-cobalt-800"
                >
                  View all results →
                </Link>
              </div>
            </div>
          ) : (
            <div className="px-5 py-6 text-center">
              <p className="text-sm font-semibold text-navy-900">
                Didn&apos;t find &ldquo;{query.trim()}&rdquo;?
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Ask our local team in {matchedBranch.city}, {matchedBranch.stateName} on WhatsApp.
              </p>
              <a
                href={fallbackWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Ask Local Team on WhatsApp
              </a>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
