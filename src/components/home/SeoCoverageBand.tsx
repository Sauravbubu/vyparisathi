import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { STATE_COVERAGES, TOTAL_SERVICE_POINTS, TOTAL_STATES_COVERED } from "@/data/locations";

const QUICK_SERVICE_GROUPS = [
  {
    heading: "Tax, GST & Accounting",
    links: [
      { label: "GST Registration in Bhubaneswar & Odisha", href: "/services/gst-registration-bhubaneswar" },
      { label: "New GST Registration Online", href: "/services/new-gst-registration" },
      { label: "Monthly GST Return Filing (GSTR-1 & 3B)", href: "/services/gst-return-filing" },
      { label: "Income Tax Return (ITR) Filing", href: "/services/itr-filing" },
      { label: "TDS Return Filing (24Q / 26Q)", href: "/services/tds-return-filing" },
      { label: "GST Notice Reply & Tax Audit", href: "/services/gst-notice-reply" },
      { label: "Monthly Bookkeeping (Tally / Zoho)", href: "/services/monthly-bookkeeping" },
    ],
  },
  {
    heading: "Company & Business Setup",
    links: [
      { label: "Pvt Ltd Company Registration in Odisha", href: "/services/private-limited-company-registration-odisha" },
      { label: "Private Limited Company Registration", href: "/services/private-limited-company-registration" },
      { label: "LLP Registration Online", href: "/services/llp-registration" },
      { label: "One Person Company (OPC) Setup", href: "/services/one-person-company-registration" },
      { label: "Sole Proprietorship Registration", href: "/services/sole-proprietorship-registration" },
      { label: "Section 8 NGO Incorporation", href: "/services/section-8-ngo-registration" },
      { label: "Free MCA Company Name Search", href: "/tools/mca-name-search" },
    ],
  },
  {
    heading: "Licenses, Trademark & Growth",
    links: [
      { label: "Trademark Registration Online India", href: "/services/trademark-registration-india" },
      { label: "Trademark Search & Registration", href: "/services/trademark-search-registration" },
      { label: "FSSAI Food License (Basic / State / Central)", href: "/services/fssai-food-license" },
      { label: "Udyam / MSME Registration Online", href: "/services/udyam-msme-registration" },
      { label: "ISO 9001:2015 Certification", href: "/services/iso-9001-2015-certification" },
      { label: "CMA Data & Bank Loan Project Report", href: "/services/cma-data-project-report" },
      { label: "Digital Signature Certificate (DSC)", href: "/services/digital-signature-certificate-dsc" },
    ],
  },
];

export function SeoCoverageBand() {
  return (
    <section
      aria-labelledby="seo-overview-heading"
      className="border-t border-orange-200/70 bg-[#FFFDFB] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Brand & Value Overview */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cobalt-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cobalt-700 border border-cobalt-200">
              <ShieldCheck className="h-3.5 w-3.5" />
              Official Website · vyaparisathi.com
            </span>
            <h2
              id="seo-overview-heading"
              className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl"
            >
              Why Indian Businesses Choose {BRAND_CONFIG.name}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              <strong className="text-navy-900">{BRAND_CONFIG.name}</strong> (also searched as{" "}
              <strong className="text-navy-900">VyapariSathi</strong> or{" "}
              <strong className="text-navy-900">Vyapar Sathi</strong>, official website{" "}
              <span className="font-semibold text-navy-900">vyaparisathi.com</span>) is a
              phygital legal compliance, taxation, and business registration platform serving
              entrepreneurs, startups, traders, and MSMEs in Odisha and across India.
            </p>
            <p>
              By combining CA/CS-led digital filing speed with{" "}
              <strong className="text-navy-900">
                {TOTAL_SERVICE_POINTS}+ local physical service points across {TOTAL_STATES_COVERED}+ states
              </strong>
              , founders get transparent fee breakdowns, local-language WhatsApp support, and
              in-person accountability—without forced upfront online checkout screens.
            </p>
          </div>
        </div>

        {/* High-Intent Service Quick Links Grid */}
        <div className="grid gap-6 border-t border-orange-100 pt-10 md:grid-cols-3">
          {QUICK_SERVICE_GROUPS.map((group) => (
            <div key={group.heading}>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy-900">
                {group.heading}
              </h3>
              <ul className="mt-3.5 space-y-2 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-slate-600 transition hover:text-cobalt-700"
                    >
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Crawlable 20+ States Local Compliance Links */}
        <div className="rounded-2xl border border-orange-200/70 bg-orange-50/60 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 font-heading text-sm font-bold text-navy-900">
              <MapPin className="h-4 w-4 text-emerald-600" />
              GST, Company Registration &amp; Compliance Centers Across {TOTAL_STATES_COVERED}+ Indian States
            </h3>
            <Link
              href="/locations"
              className="text-xs font-semibold text-cobalt-600 hover:text-cobalt-800"
            >
              Open Pincode Locator →
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {STATE_COVERAGES.map((st) => (
              <Link
                key={st.stateCode}
                href={st.stateCode === "OD" ? "/locations/odisha" : `/locations?state=${st.stateCode}`}
                className="rounded-full border border-orange-200/70 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-cobalt-300 hover:bg-cobalt-50 hover:text-cobalt-800"
              >
                {BRAND_CONFIG.name} {st.stateName}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
