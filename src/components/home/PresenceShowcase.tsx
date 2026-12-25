"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  STATE_COVERAGES,
  TOTAL_SERVICE_POINTS,
  TOTAL_STATES_COVERED,
  getServicePointsByState,
} from "@/data/locations";
import { useLocation } from "@/context/LocationContext";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { cn } from "@/lib/utils";
import { buildBranchDirectWhatsAppUrl } from "@/lib/whatsapp";

export function PresenceShowcase() {
  const { stateCode, setByState, isLocalized } = useLocation();
  const activeStateCode = isLocalized ? stateCode : "OD";
  const activeState =
    STATE_COVERAGES.find((s) => s.stateCode === activeStateCode) ||
    STATE_COVERAGES[0];
  const branches = getServicePointsByState(activeState.stateCode);

  return (
    <section className="border-y border-border-subtle bg-surface-tinted py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              <MapPin className="h-3.5 w-3.5" />
              Physical Service Point Presence
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              {TOTAL_SERVICE_POINTS}+ Local Centers Across {TOTAL_STATES_COVERED}+ Indian States
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Select your state to preview real local offices you can call, message on WhatsApp, or walk into for document review.
            </p>
          </div>
          <Link
            href="/locations"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
          >
            Open Pincode Locator
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Interactive 20-State Grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:col-span-8">
            {STATE_COVERAGES.map((st) => {
              const selected = st.stateCode === activeState.stateCode;
              return (
                <button
                  key={st.stateCode}
                  type="button"
                  onClick={() => setByState(st.stateCode)}
                  className={cn(
                    "group flex flex-col items-start rounded-xl border p-3 text-left transition",
                    selected
                      ? "border-brand-600 bg-brand-600 text-white shadow-md shadow-brand-600/20"
                      : "border-orange-200/70 bg-white text-navy-900 hover:border-brand-300 hover:bg-brand-50/50"
                  )}
                >
                  <span
                    className={cn(
                      "text-[10px] font-bold uppercase tracking-wider",
                      selected ? "text-orange-100" : "text-slate-400"
                    )}
                  >
                    {st.region}
                  </span>
                  <span className="mt-0.5 font-heading text-sm font-bold leading-snug">
                    {st.stateName}
                  </span>
                  <span
                    className={cn(
                      "mt-1 inline-flex items-center gap-1 text-[11px] font-medium",
                      selected ? "text-white" : "text-emerald-700"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        selected ? "bg-white" : "bg-emerald-500"
                      )}
                    />
                    {st.activeCenters} {st.activeCenters === 1 ? "center" : "centers"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active State Branches Preview Panel */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col rounded-2xl border border-orange-200/80 bg-white p-5 shadow-sm shadow-orange-100/50">
              <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-xl border border-navy-800 bg-navy-900">
                <OptimizedImage
                  src="/images/india-phygital-network.webp"
                  alt="Map visualization of active local service points across 20+ Indian states"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-navy-950/70 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  20+ States · Active Local Network
                </span>
              </div>

              <div className="border-b border-orange-100 pb-3.5">
                <p className="text-xs font-bold text-brand-600">
                  {activeState.greeting}
                </p>
                <h3 className="mt-0.5 font-heading text-lg font-bold text-navy-900">
                  {activeState.stateName} Service Points
                </h3>
                <p className="text-xs text-slate-500">
                  Regional Language: {activeState.languageLabel} &amp; English
                </p>
              </div>

              <div className="mt-4 flex-1 space-y-3">
                {branches.map((br) => (
                  <div
                    key={br.id}
                    className="rounded-xl border border-orange-100 bg-orange-50/60 p-3.5"
                  >
                    <p className="font-heading text-sm font-bold text-navy-900">
                      {br.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{br.address}</p>
                    <p className="mt-1 text-[11px] font-medium text-slate-500">
                      Pincodes: {br.pincodeCoverage}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <a
                        href={buildBranchDirectWhatsAppUrl(br)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp Desk
                      </a>
                      <a
                        href={`tel:${br.phone}`}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-orange-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 hover:bg-orange-50"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Call
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href={activeState.stateCode === "OD" ? "/locations/odisha" : `/locations?state=${activeState.stateCode}`}
                className="mt-4 inline-flex items-center justify-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-800"
              >
                {activeState.stateCode === "OD"
                  ? "Explore Odisha Hubs (Bhubaneswar, Cuttack & Rourkela)"
                  : `View all pincodes covered in ${activeState.stateName}`}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
