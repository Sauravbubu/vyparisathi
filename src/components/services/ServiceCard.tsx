"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, MessageCircle } from "lucide-react";
import type { ComplianceService } from "@/data/services";
import { useLeadModal } from "@/context/LeadModalContext";
import { CategoryArtBadge } from "@/components/ui/CategoryArtBadge";
import { formatINR } from "@/lib/utils";

interface ServiceCardProps {
  service: ComplianceService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { openLeadModal } = useLeadModal();

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border-subtle bg-white p-5 shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-[var(--shadow-elevated)]">
      {/* Top badges & custom brand-locked duotone art */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <CategoryArtBadge category={service.category} size="sm" />
          <span className="truncate rounded-full border border-border-subtle bg-surface-tinted px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-800">
            {service.categoryLabel.split(" ")[0]}
          </span>
        </div>
        {service.badgeText ? (
          <span className="shrink-0 rounded-full border border-brand-200/70 bg-brand-50 px-2.5 py-0.5 text-[11px] font-bold text-brand-700">
            {service.badgeText}
          </span>
        ) : service.popularBadge ? (
          <span className="shrink-0 rounded-full border border-emerald-200/70 bg-wa-50 px-2.5 py-0.5 text-[11px] font-bold text-wa-700">
            Popular
          </span>
        ) : null}
      </div>

      {/* Title & summary */}
      <h3 className="mt-3.5 font-heading text-base font-bold leading-snug text-navy-900 transition group-hover:text-brand-700">
        <Link href={`/services/${service.slug}`} className="rounded-sm">
          {service.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
        {service.shortDescription}
      </p>

      {/* Price & timeline */}
      <div className="mt-4 flex items-end justify-between gap-2 border-t border-orange-100 pt-3.5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Starting Fee
          </p>
          <p className="font-heading text-lg font-extrabold text-navy-900 leading-tight">
            {formatINR(service.startingPrice)}
            {service.priceUnit ? (
              <span className="ml-1 text-xs font-medium text-slate-500">
                {service.priceUnit}
              </span>
            ) : (
              <span className="ml-1 text-[11px] font-medium text-slate-500">
                + govt fee
              </span>
            )}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-orange-50/70 px-2 py-1 text-[11px] font-medium text-slate-600 border border-orange-200/60">
          <Clock className="h-3 w-3 text-slate-400" />
          {service.estimatedTimeline}
        </span>
      </div>

      {/* Action buttons */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl border border-border-subtle bg-white px-3 py-2 text-xs font-semibold text-navy-900 transition hover:border-brand-600 hover:bg-brand-50/40 hover:text-brand-700"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <button
          type="button"
          onClick={() =>
            openLeadModal({
              serviceName: service.title,
              serviceSlug: service.slug,
            })
          }
          className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl bg-wa-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-wa-700"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </button>
      </div>
    </article>
  );
}
