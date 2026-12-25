"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLeadModal } from "@/context/LeadModalContext";
import { PredictiveSearchBar } from "@/components/search/PredictiveSearchBar";
import { BRAND_CONFIG } from "@/config/brand";

export function QuickSearchModal() {
  const router = useRouter();
  const { isSearchOpen, closeQuickSearch } = useLeadModal();

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSearchOpen, closeQuickSearch]);

  return (
    <AnimatePresence>
      {isSearchOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16"
          role="dialog"
          aria-modal="true"
          aria-label="Quick service search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickSearch}
            className="absolute inset-0 bg-navy-950/60 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            className="relative z-10 w-full max-w-lg rounded-2xl border border-border-subtle bg-white p-4 shadow-[var(--shadow-modal)]"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="font-heading text-sm font-bold text-navy-900">
                Search 38+ Business &amp; Compliance Services
              </p>
              <button
                type="button"
                onClick={closeQuickSearch}
                aria-label="Close search"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-navy-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <PredictiveSearchBar
              size="md"
              autoFocus
              onSelectService={(svc) => {
                closeQuickSearch();
                router.push(`/services/${svc.slug}`);
              }}
            />
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-medium text-slate-500">Popular:</span>
              {BRAND_CONFIG.popularSearchTags.map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => {
                    closeQuickSearch();
                    router.push(`/services?q=${encodeURIComponent(tag.query)}`);
                  }}
                  className="rounded-full border border-orange-200/80 bg-orange-50/70 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
