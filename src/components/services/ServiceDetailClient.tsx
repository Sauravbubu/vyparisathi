"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  FileText,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import type { ComplianceService } from "@/data/services";
import { useLocation } from "@/context/LocationContext";
import { LeadCaptureForm } from "@/components/lead/LeadCaptureForm";
import { McaNameSearchWidget } from "@/components/mca/McaNameSearchWidget";
import { ServiceCard } from "@/components/services/ServiceCard";
import { getServiceArtwork } from "@/lib/serviceArtwork";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { cn, formatINR } from "@/lib/utils";

interface ServiceDetailClientProps {
  service: ComplianceService;
  relatedServices: ComplianceService[];
}

export function ServiceDetailClient({
  service,
  relatedServices,
}: ServiceDetailClientProps) {
  const { stateName, isLocalized, activeCentersCount } = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [proposedName, setProposedName] = useState<string | undefined>(undefined);

  const isCompanyReg = service.category === "company-registration";
  const artwork = getServiceArtwork(service.category);

  const handleReserveFromMca = (fullName: string) => {
    setProposedName(fullName);
    const formEl = document.getElementById("sticky-lead-card");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="bg-[#FFFDFB]">
      {/* Breadcrumb bar */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-orange-200/70 bg-gradient-to-b from-orange-50/90 to-[#FFFBF5]"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-3 text-xs text-slate-500 sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-navy-900">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/services" className="hover:text-navy-900">
            Services
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href={`/services?category=${service.category}`}
            className="hover:text-navy-900"
          >
            {service.categoryLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-navy-900">{service.title}</span>
        </div>
      </nav>

      {/* Main 2-column layout */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column (8 cols) */}
          <article className="space-y-10 lg:col-span-8">
            {/* Hero header */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 border border-brand-200">
                  {service.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                  {service.estimatedTimeline}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
                  <MapPin className="h-3.5 w-3.5" />
                  {isLocalized
                    ? `${activeCentersCount} Local Desks in ${stateName}`
                    : "20+ States Physical Support"}
                </span>
              </div>

              <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                {service.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                {service.shortDescription}
              </p>

              {/* Fee highlight */}
              <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl border border-orange-200/70 bg-orange-50/50 p-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Starting Professional Fee
                  </p>
                  <p className="font-heading text-2xl font-extrabold text-navy-900">
                    {formatINR(service.startingPrice)}
                    {service.priceUnit ? (
                      <span className="ml-1 text-sm font-medium text-slate-500">
                        {service.priceUnit}
                      </span>
                    ) : null}
                  </p>
                </div>
                <div className="h-8 w-px bg-orange-200 hidden sm:block" />
                <p className="text-xs text-slate-600 max-w-md">
                  <strong className="font-semibold text-navy-900">Fee Note:</strong>{" "}
                  {service.govtFeeNote}
                </p>
              </div>

              {/* Category Editorial Artwork */}
              <div className="mt-5 overflow-hidden rounded-2xl border border-orange-200/70 bg-orange-50/50 shadow-xs">
                <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
                  <OptimizedImage
                    src={artwork.src}
                    alt={artwork.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-orange-100 bg-white px-4 py-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {artwork.badge}
                  </span>
                  <span className="text-xs text-slate-500">{artwork.caption}</span>
                </div>
              </div>
            </div>

            {/* Embedded MCA Name Search Widget for Company Registration services */}
            {isCompanyReg ? (
              <McaNameSearchWidget
                variant="embedded"
                defaultEntityType={
                  service.slug.includes("llp")
                    ? "LLP"
                    : service.slug.includes("one-person")
                    ? "OPC"
                    : "Pvt Ltd"
                }
                onReserveName={handleReserveFromMca}
              />
            ) : null}

            {/* Overview */}
            <section>
              <h2 className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                What is {service.title}?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {service.overview}
              </p>
            </section>

            {/* What's Included */}
            <section>
              <h2 className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                What&apos;s Included with {BRAND_CONFIG.name}
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.whatsIncluded.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-orange-200/70 bg-orange-50/50 p-3.5 text-sm text-navy-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Documents Required */}
            <section>
              <h2 className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                Documents Required for {service.title}
              </h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {service.documentsRequired.map((doc) => (
                  <div
                    key={doc}
                    className="flex items-start gap-2.5 rounded-xl border border-orange-200/70 bg-white p-3.5 text-sm text-slate-700"
                  >
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Step-by-step process timeline */}
            <section>
              <h2 className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                Step-by-Step {service.title} Process in India
              </h2>
              <div className="mt-5 space-y-4">
                {service.processSteps.map((step, idx) => (
                  <div
                    id={`step-${idx + 1}`}
                    key={step.title}
                    className="relative flex gap-4 rounded-2xl border border-orange-200/70 bg-white p-4 sm:p-5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-900 font-heading text-sm font-bold text-white">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-heading text-base font-bold text-navy-900">
                          {step.title}
                        </h3>
                        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                          {step.duration}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Service FAQs */}
            <section>
              <h2 className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                Frequently Asked Questions on {service.title}
              </h2>
              <div className="mt-4 space-y-3">
                {service.faqs.map((faq, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="overflow-hidden rounded-2xl border border-orange-200/70 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? null : idx)}
                        aria-expanded={open}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="font-heading text-sm font-bold text-navy-900 sm:text-base">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-slate-400 transition-transform",
                            open && "rotate-180 text-brand-600"
                          )}
                        />
                      </button>
                      {open ? (
                        <div className="border-t border-orange-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600">
                          {faq.answer}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>
          </article>

          {/* Right Column (Sticky 3-Field Lead Capture Card) */}
          <aside className="lg:col-span-4">
            <div
              id="sticky-lead-card"
              className="sticky top-[124px] overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[var(--shadow-elevated)]"
            >
              <div className="border-b border-slate-100 bg-navy-900 px-5 py-4 text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  Instant Local Routing
                </span>
                <h2 className="mt-1.5 font-heading text-lg font-bold">
                  Start on WhatsApp
                </h2>
                <p className="mt-0.5 text-xs text-slate-300">
                  Fill in your quick details — redirects straight to WhatsApp.
                </p>
              </div>
              <div className="p-5">
                <LeadCaptureForm
                  serviceName={service.title}
                  proposedCompanyName={proposedName}
                  onClearProposedName={() => setProposedName(undefined)}
                  compact
                />
                <div className="mt-4 flex items-center justify-center gap-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Matched with our nearest state service point
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Services */}
        <section className="mt-16 border-t border-orange-200/70 pt-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                Related Services
              </span>
              <h2 className="mt-1 font-heading text-2xl font-bold text-navy-900">
                Businesses Also Choose
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-semibold text-brand-600 hover:text-brand-800"
            >
              View All →
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((rel) => (
              <ServiceCard key={rel.slug} service={rel} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
