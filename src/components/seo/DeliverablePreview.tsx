import React from "react";
import { CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";

export type DeliverableVariant =
  | "gst-odisha"
  | "pvt-ltd-odisha"
  | "trademark-india";

interface DeliverableConfig {
  eyebrow: string;
  title: string;
  docCode: string;
  issuer: string;
  refLabel: string;
  refValue: string;
  statusBadge: string;
  meta: Array<{ label: string; value: string }>;
  timeline: Array<{ step: string; day: string }>;
}

const CONFIGS: Record<DeliverableVariant, DeliverableConfig> = {
  "gst-odisha": {
    eyebrow: "What You Receive",
    title: "GST Registration Certificate",
    docCode: "FORM GST REG-06",
    issuer: "Government of India · State Code 21 (Odisha)",
    refLabel: "GSTIN Number",
    refValue: "21AABCV••••K1Z5",
    statusBadge: "ACTIVE",
    meta: [
      { label: "Jurisdiction", value: "Bhubaneswar / Odisha" },
      { label: "Govt Fee", value: "₹0 (Zero)" },
      { label: "Deliverable", value: "PDF Certificate + Return Calendar" },
    ],
    timeline: [
      { step: "Docs Check", day: "Day 1" },
      { step: "REG-01 Filed", day: "Day 1–2" },
      { step: "Aadhaar e-KYC", day: "Day 2" },
      { step: "GSTIN Issued", day: "Day 3–7" },
    ],
  },
  "pvt-ltd-odisha": {
    eyebrow: "What You Receive",
    title: "Certificate of Incorporation",
    docCode: "SPICe+ · INC-11",
    issuer: "Ministry of Corporate Affairs · ROC Cuttack",
    refLabel: "Corporate Identity No. (CIN)",
    refValue: "U74999OR2026PTC••••••",
    statusBadge: "INCORPORATED",
    meta: [
      { label: "ROC Office", value: "Cuttack (Odisha)" },
      { label: "Included", value: "COI + PAN + TAN + MOA/AOA" },
      { label: "Bonus", value: "2 DSC Tokens + DIN" },
    ],
    timeline: [
      { step: "Name RUN", day: "Day 1–2" },
      { step: "DSC & Docs", day: "Day 3–4" },
      { step: "SPICe+ Filed", day: "Day 5–7" },
      { step: "CIN + PAN", day: "Day 7–12" },
    ],
  },
  "trademark-india": {
    eyebrow: "What You Receive",
    title: "Trademark Application Receipt",
    docCode: "FORM TM-A",
    issuer: "IP India · Trade Marks Registry",
    refLabel: "Application Number",
    refValue: "64••••• (Class 1–45)",
    statusBadge: "™ ENABLED",
    meta: [
      { label: "Registry", value: "Kolkata / Pan-India (5 Offices)" },
      { label: "MSME Govt Fee", value: "₹4,500 / class (50% Rebate)" },
      { label: "Deliverable", value: "TM-A Receipt + ™ Symbol Rights" },
    ],
    timeline: [
      { step: "Class Search", day: "Same Day" },
      { step: "TM-48 Sign", day: "Day 1" },
      { step: "TM-A Filed", day: "24–48 Hrs" },
      { step: "Use ™ Live", day: "Instant" },
    ],
  },
};

export function DeliverablePreview({
  variant,
}: {
  variant: DeliverableVariant;
}) {
  const cfg = CONFIGS[variant];

  return (
    <section className="overflow-hidden rounded-2xl border border-border-subtle bg-gradient-to-br from-surface-tinted via-white to-brand-50/40 p-5 shadow-[var(--shadow-card)] sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-700">
            <FileCheck2 className="h-3.5 w-3.5" />
            {cfg.eyebrow}
          </span>
          <h2 className="mt-0.5 font-heading text-lg font-extrabold text-navy-900 sm:text-xl">
            Sample Official Deliverable &amp; Filing Timeline
          </h2>
        </div>
        <span className="rounded-full border border-emerald-200 bg-wa-50 px-3 py-1 text-[11px] font-bold text-wa-700">
          Verified Output
        </span>
      </div>

      {/* Watermarked Sample Document Card */}
      <div className="relative overflow-hidden rounded-2xl border border-navy-900/15 bg-white p-5 shadow-[var(--shadow-elevated)]">
        {/* Diagonal subtle watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
        >
          <span className="-rotate-12 whitespace-nowrap font-heading text-xl font-extrabold uppercase tracking-[0.22em] text-navy-900/[0.04] sm:text-3xl">
            Sample Preview · Vyapari Sathi
          </span>
        </div>

        {/* Top navy bar */}
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {cfg.issuer}
            </p>
            <h3 className="mt-0.5 font-heading text-lg font-extrabold text-navy-900">
              {cfg.title}
            </h3>
            <p className="mt-0.5 font-mono text-xs font-semibold text-brand-700">
              {cfg.docCode}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-wa-600 px-3 py-1 text-[11px] font-bold text-white shadow-xs">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {cfg.statusBadge}
          </span>
        </div>

        {/* Masked Reference Number */}
        <div className="relative z-10 mt-4 rounded-xl border border-brand-200/80 bg-brand-50/70 px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-800">
            {cfg.refLabel}
          </p>
          <p className="mt-0.5 font-mono text-base font-extrabold tracking-wider text-navy-900 sm:text-lg">
            {cfg.refValue}
          </p>
        </div>

        {/* 3 Metadata Pills */}
        <div className="relative z-10 mt-4 grid gap-2.5 sm:grid-cols-3">
          {cfg.meta.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-border-subtle bg-surface-canvas px-3.5 py-2.5"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {m.label}
              </p>
              <p className="mt-0.5 text-xs font-bold text-navy-900">
                {m.value}
              </p>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="relative z-10 mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-wa-600" />
          Illustrative preview only. Official certificate issued directly by the relevant government portal.
        </p>
      </div>

      {/* 4-Stage Visual Filing Timeline */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {cfg.timeline.map((item, idx) => (
          <div
            key={item.step}
            className="flex flex-col rounded-xl border border-border-subtle bg-white p-3"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 font-heading text-[11px] font-bold text-white">
                {idx + 1}
              </span>
              <span className="text-[11px] font-bold text-brand-700">
                {item.day}
              </span>
            </div>
            <p className="mt-2 font-heading text-xs font-bold text-navy-900">
              {item.step}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
