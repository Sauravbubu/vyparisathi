"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  checkCompanyNameAvailability,
  type EntityType,
  type McaSearchResult,
} from "@/services/mcaService";
import { useLeadModal } from "@/context/LeadModalContext";
import { cn } from "@/lib/utils";

interface McaNameSearchWidgetProps {
  variant?: "banner" | "embedded" | "full";
  defaultEntityType?: EntityType;
  onReserveName?: (fullProposedName: string) => void;
}

const ENTITY_OPTIONS: Array<{ value: EntityType; label: string }> = [
  { value: "Pvt Ltd", label: "Private Limited" },
  { value: "LLP", label: "LLP" },
  { value: "OPC", label: "OPC" },
];

export function McaNameSearchWidget({
  variant = "full",
  defaultEntityType = "Pvt Ltd",
  onReserveName,
}: McaNameSearchWidgetProps) {
  const { openLeadModal } = useLeadModal();

  const [query, setQuery] = useState("");
  const [entityType, setEntityType] = useState<EntityType>(defaultEntityType);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<McaSearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (query.trim().length < 2) {
      setError("Please enter at least 2 characters to check company name availability.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await checkCompanyNameAvailability(query, entityType);
      setResult(res);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReserve = () => {
    if (!result) return;
    if (onReserveName) {
      onReserveName(result.fullProposedName);
      return;
    }
    const serviceMap: Record<EntityType, { name: string; slug: string }> = {
      "Pvt Ltd": {
        name: "Private Limited (Pvt Ltd) Registration",
        slug: "private-limited-company-registration",
      },
      LLP: {
        name: "LLP Registration",
        slug: "llp-registration",
      },
      OPC: {
        name: "One Person Company (OPC)",
        slug: "one-person-company-registration",
      },
    };
    const svc = serviceMap[result.entityType];
    openLeadModal({
      serviceName: svc.name,
      serviceSlug: svc.slug,
      proposedCompanyName: result.fullProposedName,
    });
  };

  const isBanner = variant === "banner";
  const isEmbedded = variant === "embedded";

  return (
    <div
      className={cn(
        "rounded-2xl border",
        isBanner
          ? "border-navy-800 bg-navy-900 p-6 text-white shadow-xl sm:p-8 lg:p-10"
          : isEmbedded
          ? "border-cobalt-200 bg-gradient-to-br from-cobalt-50/70 to-white p-5 sm:p-6"
          : "border-orange-200/80 bg-white p-6 shadow-sm shadow-orange-100/50 sm:p-8"
      )}
    >
      <div className={cn("flex flex-col gap-3", isBanner && "lg:flex-row lg:items-end lg:justify-between")}>
        <div className="max-w-2xl">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider",
              isBanner
                ? "bg-cobalt-600/20 text-cobalt-300 border border-cobalt-500/30"
                : "bg-cobalt-50 text-cobalt-700 border border-cobalt-200"
            )}
          >
            <Sparkles className="h-3.5 w-3.5" />
            MCA Name Availability Tool
          </span>
          <h3
            className={cn(
              "mt-3 font-heading font-bold tracking-tight",
              isBanner
                ? "text-2xl text-white sm:text-3xl"
                : isEmbedded
                ? "text-lg text-navy-900 sm:text-xl"
                : "text-xl text-navy-900 sm:text-2xl"
            )}
          >
            Check Your Company Name Before Filing
          </h3>
          <p
            className={cn(
              "mt-1.5 text-sm",
              isBanner ? "text-slate-300" : "text-slate-600"
            )}
          >
            Instantly test Pvt Ltd, LLP, or OPC name conflicts and reserve the winning name with your local CS expert on WhatsApp.
          </p>
        </div>

        {isBanner ? (
          <Link
            href="/tools/mca-name-search"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
          >
            Open Full MCA Tool
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>

      {/* Form */}
      <form onSubmit={handleCheck} className="mt-5 space-y-3">
        <div className="flex flex-wrap gap-2">
          {ENTITY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                setEntityType(opt.value);
                setResult(null);
              }}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition border",
                entityType === opt.value
                  ? isBanner
                    ? "bg-cobalt-600 border-cobalt-500 text-white"
                    : "bg-navy-900 border-navy-900 text-white"
                  : isBanner
                  ? "bg-navy-800 border-navy-700 text-slate-300 hover:border-slate-500"
                  : "bg-white border-orange-200/80 text-slate-700 hover:border-orange-300"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setError(null);
              }}
              placeholder="e.g., Kalinga Tech, Nova Foods, Zenith Logistics..."
              className="w-full rounded-xl border border-orange-200/90 bg-white py-3 pl-10 pr-4 text-sm font-medium text-navy-900 placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/20"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-cobalt-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-cobalt-700 disabled:opacity-70"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Checking...
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                Check Availability
              </>
            )}
          </button>
        </div>

        {error ? (
          <p className={cn("text-xs font-medium", isBanner ? "text-rose-300" : "text-rose-600")}>
            {error}
          </p>
        ) : (
          <p className={cn("text-[11px]", isBanner ? "text-slate-400" : "text-slate-500")}>
            Try <span className="font-semibold">Razorpay</span> (taken),{" "}
            <span className="font-semibold">Kalinga Exports</span> (similar found), or your own brand name.
          </p>
        )}
      </form>

      {/* Search Result Panel */}
      {result ? (
        <div
          className={cn(
            "mt-5 rounded-xl border p-4 sm:p-5",
            result.status === "available"
              ? "border-emerald-200 bg-emerald-50 text-navy-900"
              : result.status === "taken"
              ? "border-rose-200 bg-rose-50 text-navy-900"
              : "border-amber-200 bg-amber-50 text-navy-900"
          )}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              {result.status === "available" ? (
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
              ) : result.status === "taken" ? (
                <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
              ) : (
                <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
              )}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide",
                      result.status === "available"
                        ? "bg-emerald-600 text-white"
                        : result.status === "taken"
                        ? "bg-rose-600 text-white"
                        : "bg-amber-600 text-white"
                    )}
                  >
                    {result.status === "available"
                      ? "Available"
                      : result.status === "taken"
                      ? "Conflict / Taken"
                      : "Similar Names Found"}
                  </span>
                  <span className="text-xs font-medium text-slate-600">
                    {result.entityType}
                  </span>
                </div>
                <h4 className="mt-1.5 font-heading text-base font-bold text-navy-900 sm:text-lg">
                  {result.fullProposedName}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {result.summary} {result.advisoryNote}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReserve}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              {onReserveName
                ? "Attach Name to Request"
                : "Reserve This Name on WhatsApp"}
            </button>
          </div>

          {/* Compliance checks */}
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {result.complianceChecks.map((check) => (
              <div
                key={check.label}
                className="flex items-start gap-2 rounded-lg border border-black/5 bg-white/80 px-3 py-2 text-xs"
              >
                {check.passed ? (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                )}
                <div>
                  <p className="font-semibold text-navy-900">{check.label}</p>
                  {check.note ? <p className="text-slate-500">{check.note}</p> : null}
                </div>
              </div>
            ))}
          </div>

          {/* Similar companies list */}
          {result.similarCompanies.length > 0 ? (
            <div className="mt-4 rounded-xl border border-black/10 bg-white p-3.5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                Existing Similar / Conflicting Entities
              </p>
              <div className="divide-y divide-slate-100">
                {result.similarCompanies.map((comp) => (
                  <div
                    key={comp.cin}
                    className="flex flex-col gap-0.5 py-2 text-xs sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-semibold text-navy-900">{comp.name}</p>
                      <p className="text-slate-500">{comp.reason}</p>
                    </div>
                    <div className="shrink-0 font-mono text-[11px] text-slate-600">
                      {comp.cin} · {comp.state}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <p className="mt-3 text-[10px] text-slate-500">
            Note: Preliminary check uses simulated MCA registry rules for instant guidance. Final approval is subject to live ROC/IP India examination during SPICe+ Part A filing.
          </p>
        </div>
      ) : null}
    </div>
  );
}
