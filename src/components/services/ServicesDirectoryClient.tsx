"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpDown,
  MessageCircle,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  searchServices,
  type ServiceCategoryId,
} from "@/data/services";
import { ServiceCard } from "@/components/services/ServiceCard";
import { useLocation } from "@/context/LocationContext";
import { cn } from "@/lib/utils";
import { buildDoubtWhatsAppUrl } from "@/lib/whatsapp";

type SortMode = "popular" | "fastest" | "name";

export function ServicesDirectoryClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { matchedBranch } = useLocation();

  const initialCategory = (searchParams.get("category") as ServiceCategoryId) || "all";
  const initialQuery = searchParams.get("q") || "";

  const validCategory = SERVICE_CATEGORIES.some((c) => c.id === initialCategory)
    ? initialCategory
    : "all";

  const [category, setCategory] = useState<ServiceCategoryId>(validCategory);
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortMode>("popular");

  // Keep local state in sync when navigating to /services?category=... or ?q=...
  useEffect(() => {
    const paramCat = (searchParams.get("category") as ServiceCategoryId) || "all";
    const nextCat = SERVICE_CATEGORIES.some((c) => c.id === paramCat)
      ? paramCat
      : "all";
    const nextQuery = searchParams.get("q") || "";
    setCategory(nextCat);
    setQuery(nextQuery);
  }, [searchParams]);

  const updateUrl = (nextCat: ServiceCategoryId, nextQ: string) => {
    const params = new URLSearchParams();
    if (nextCat !== "all") params.set("category", nextCat);
    if (nextQ.trim()) params.set("q", nextQ.trim());
    const qs = params.toString();
    router.replace(qs ? `/services?${qs}` : "/services", { scroll: false });
  };

  const handleCategoryChange = (nextCat: ServiceCategoryId) => {
    setCategory(nextCat);
    updateUrl(nextCat, query);
  };

  const handleQueryChange = (nextQ: string) => {
    setQuery(nextQ);
    updateUrl(category, nextQ);
  };

  const filteredServices = useMemo(() => {
    let list = query.trim() ? searchServices(query) : [...SERVICES];

    if (category !== "all") {
      list = list.filter((s) => s.category === category);
    }

    if (sortBy === "popular") {
      list = [...list].sort((a, b) => Number(b.popularBadge) - Number(a.popularBadge));
    } else if (sortBy === "fastest") {
      list = [...list].sort((a, b) => a.turnaroundDays - b.turnaroundDays);
    } else if (sortBy === "name") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [category, query, sortBy]);

  const fallbackWaUrl = buildDoubtWhatsAppUrl(
    matchedBranch,
    query.trim() ? `service "${query.trim()}"` : "compliance services"
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Top search & sort toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search by service name, keyword (e.g. GST, FSSAI, LLP, DSC)..."
            className="w-full rounded-xl border border-orange-200/90 bg-white py-2.5 pl-10 pr-9 text-sm text-navy-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
          />
          {query ? (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-navy-900"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <ArrowUpDown className="h-3.5 w-3.5" />
            Sort:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            aria-label="Sort services"
            className="rounded-xl border border-orange-200/90 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
          >
            <option value="popular">Most Popular</option>
            <option value="fastest">Fast Turnaround</option>
            <option value="name">Name (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Mobile horizontal category chips */}
      <div className="mt-4 -mx-4 px-4 lg:hidden">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {SERVICE_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={cn(
                  "inline-flex min-h-[40px] shrink-0 items-center rounded-full border px-4 py-2 text-xs font-semibold transition",
                  active
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-orange-200/80 bg-white text-slate-700"
                )}
              >
                {cat.id === "all" ? "ALL" : cat.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main layout: Sidebar + Grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-[124px] rounded-2xl border border-border-subtle bg-surface-tinted p-4">
            <div className="mb-3 flex items-center gap-2 px-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Categories
            </div>
            <nav className="space-y-1">
              {SERVICE_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                const count =
                  cat.id === "all"
                    ? SERVICES.length
                    : SERVICES.filter((s) => s.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition",
                      active
                        ? "bg-brand-600 font-semibold text-white shadow-xs"
                        : "text-slate-700 hover:bg-white hover:text-navy-900"
                    )}
                  >
                    <span className="truncate">{cat.label}</span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold",
                        active ? "bg-white/20 text-white" : "bg-orange-200/60 text-orange-950"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Results area */}
        <div className="lg:col-span-9">
          <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
            <p>
              Showing{" "}
              <span className="font-bold text-navy-900">
                {filteredServices.length}
              </span>{" "}
              {filteredServices.length === 1 ? "service" : "services"}
              {query.trim() ? ` for "${query.trim()}"` : ""}
            </p>
            {category !== "all" || query.trim() ? (
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setQuery("");
                  router.replace("/services", { scroll: false });
                }}
                className="font-semibold text-brand-600 hover:text-brand-800"
              >
                Reset filters
              </button>
            ) : null}
          </div>

          {filteredServices.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredServices.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-orange-200/70 bg-orange-50/60 px-6 py-14 text-center">
              <p className="font-heading text-lg font-bold text-navy-900">
                Didn&apos;t find your service?
              </p>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
                Our specialists handle custom state registrations, ROC filings, and notices across 20+ states. Ask our local team on WhatsApp.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href={fallbackWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask Our Local Team on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setCategory("all");
                    setQuery("");
                    router.replace("/services", { scroll: false });
                  }}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-100"
                >
                  Show All Services
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
