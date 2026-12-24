"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  getServicesByCategory,
  type ServiceCategoryId,
} from "@/data/services";
import { ServiceCard } from "@/components/services/ServiceCard";
import { cn } from "@/lib/utils";

export function ServiceExplorer() {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategoryId>("all");
  const [showAllInDefault, setShowAllInDefault] = useState(false);

  const visibleServices = useMemo(() => {
    const list = getServicesByCategory(selectedCategory);
    if (selectedCategory === "all" && !showAllInDefault) {
      const popular = list.filter((s) => s.popularBadge);
      const rest = list.filter((s) => !s.popularBadge);
      return [...popular, ...rest].slice(0, 12);
    }
    return list;
  }, [selectedCategory, showAllInDefault]);

  const activeCategoryObj = SERVICE_CATEGORIES.find(
    (c) => c.id === selectedCategory
  );

  return (
    <section id="services" className="bg-[#FFFDFB] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-cobalt-600">
              Complete Compliance Catalog
            </span>
            <h2 className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              {SERVICES.length} Services Across 10 Categories
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {activeCategoryObj?.description}
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-cobalt-600 hover:text-cobalt-700"
          >
            Open Full Directory
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 11 Horizontal Scrollable Category Filter Tabs */}
        <div className="mt-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Service categories"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              const count =
                cat.id === "all"
                  ? SERVICES.length
                  : SERVICES.filter((s) => s.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    if (cat.id !== "all") setShowAllInDefault(false);
                  }}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm",
                    active
                      ? "border-cobalt-600 bg-cobalt-600 text-white shadow-sm shadow-orange-500/20"
                      : "border-orange-200/80 bg-orange-50/70 text-slate-700 hover:border-orange-300 hover:bg-orange-100/70 hover:text-navy-900"
                  )}
                >
                  <span>{cat.id === "all" ? "ALL" : cat.shortLabel}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                      active
                        ? "bg-white/20 text-white"
                        : "bg-orange-200/60 text-orange-950"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        {/* Show all toggle when viewing ALL */}
        {selectedCategory === "all" && !showAllInDefault ? (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowAllInDefault(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50/70 px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-cobalt-600 hover:bg-white hover:text-cobalt-700"
            >
              Show All {SERVICES.length} Services
              <ChevronDown className="h-4 w-4" />
            </button>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-xl bg-cobalt-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cobalt-700"
            >
              Search &amp; Filter Directory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
