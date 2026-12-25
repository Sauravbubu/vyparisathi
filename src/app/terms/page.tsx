import React from "react";
import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description: `Terms governing consultation, transparent fee notes, MCA name search guidance, and service delivery across ${BRAND_CONFIG.name}.`,
  path: "/terms",
  image: "/images/cat-licenses-trademark-iso.jpg",
});

export default function TermsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Terms of Service", path: "/terms" },
  ]);

  return (
    <div className="bg-[#FFFDFB]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="border-b border-orange-200/70 bg-gradient-to-b from-orange-50/90 to-[#FFFBF5] py-10 sm:py-12">
        <div className="mx-auto grid max-w-4xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-8">
            <h1 className="font-heading text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Terms of Service
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Last Updated: December 2026 · {BRAND_CONFIG.legalName}
            </p>
          </div>
          <div className="lg:col-span-4">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-orange-200/80 bg-white shadow-xs">
              <OptimizedImage
                src="/images/cat-licenses-trademark-iso.webp"
                alt="Editorial legal-tech illustration of compliance shield, medallion, and brand emblem"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 space-y-8 text-sm leading-relaxed text-slate-700">
        <section className="space-y-2">
          <h2 className="font-heading text-xl font-bold text-navy-900">
            1. Nature of Platform &amp; Advisory Role
          </h2>
          <p>
            {BRAND_CONFIG.name} operates as a phygital business services facilitation platform connecting Indian entrepreneurs, MSMEs, and professionals with qualified Chartered Accountants, Company Secretaries, legal advisors, and local physical service points across 20+ states. We are not a government department or affiliated with MCA, GSTN, IP India, or Income Tax portals.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-xl font-bold text-navy-900">
            2. No Online Payment Gateway &amp; Transparent Fee Notes
          </h2>
          <p>
            We do not collect online payments through this website. Starting prices displayed on service pages indicate baseline professional fees excluding government fees, statutory stamp duties, or DSC token charges where applicable. Your matched regional center shares a final itemized quote on WhatsApp for your written approval before any filing begins.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-xl font-bold text-navy-900">
            3. MCA Name Availability Search Disclaimer
          </h2>
          <p>
            The MCA Name Search Tool provides instant preliminary screening to help founders spot obvious conflicts or restricted terms. Final name approval rests solely with the Registrar of Companies (ROC) / Central Registration Centre (CRC) during official SPICe+ Part A or RUN-LLP examination.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-xl font-bold text-navy-900">
            4. Timelines &amp; Government Processing
          </h2>
          <p>
            Estimated timelines listed for each service reflect typical working days under normal portal conditions. Actual issuance may vary depending on government portal uptime, department officer clarifications, regional holidays, and timely submission of clear documents by the applicant.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-xl font-bold text-navy-900">
            5. Governing Law &amp; Jurisdiction
          </h2>
          <p>
            These terms are governed by the laws of India. Any dispute arising in connection with website usage or facilitation services shall be subject to the exclusive jurisdiction of the competent courts in Bhubaneswar, Odisha (or as agreed in your formal service engagement letter with the local branch).
          </p>
        </section>

        <section className="rounded-2xl border border-orange-200/70 bg-orange-50/60 p-5 space-y-1">
          <h2 className="font-heading text-lg font-bold text-navy-900">
            Questions?
          </h2>
          <p>
            Contact us at <strong>{BRAND_CONFIG.supportEmail}</strong> or call{" "}
            <strong>{BRAND_CONFIG.supportPhone}</strong> ({BRAND_CONFIG.timings}).
          </p>
        </section>
      </article>
    </div>
  );
}
