import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  type FaqEntry,
} from "@/lib/seo";
import { LeadCaptureForm } from "@/components/lead/LeadCaptureForm";
import { FaqAccordion } from "@/components/seo/FaqAccordion";
import { DeliverablePreview } from "@/components/seo/DeliverablePreview";

export const metadata: Metadata = buildPageMetadata({
  title: "GST Registration in Bhubaneswar & Odisha — Online Filing by Vyapari Sathi",
  description:
    "Get fast GST registration in Bhubaneswar, Cuttack & across Odisha (State Code 21) with Vyapari Sathi. ₹999 starting fee, ₹0 govt fee, Odia/Hindi/English WhatsApp support from our Laxmisagar HQ.",
  path: "/services/gst-registration-bhubaneswar",
  keywords: [
    "GST registration Bhubaneswar",
    "GST registration Odisha",
    "GST consultant Laxmisagar Bhubaneswar",
    "new GST number Odisha state code 21",
    "GST filing Patia Cuttack Rourkela",
    "Vyapari Sathi GST",
  ],
  image: "/images/hero-phygital-office.jpg",
});

const INCLUDED_ITEMS = [
  "GSTIN eligibility check & HSN/SAC code mapping for your trade",
  "TRN generation & Form GST REG-01 filing under Odisha State Code 21",
  "Aadhaar authentication & Principal Place of Business proof verification",
  "Clarification reply support if the Odisha GST Officer raises a query",
  "Downloadable GST Registration Certificate (Form GST REG-06)",
  "Walk-in support at Laxmisagar (Bhubaneswar), Badambadi (Cuttack) & Uditnagar (Rourkela)",
];

const DOCUMENTS = [
  "PAN card & Aadhaar card of proprietor / partners / directors",
  "Passport-size photograph (soft copy)",
  "Odisha business address proof: Electricity bill / Holding Tax receipt",
  "Rent agreement + Owner NOC (if premises are rented or family-owned)",
  "Cancelled cheque or recent bank statement (first page)",
  "COI / Partnership Deed / Authorization Letter (for companies & firms)",
];

const STEPS = [
  {
    title: "Share 3 Quick Details on WhatsApp",
    duration: "2 minutes",
    description:
      "Verify your mobile number, enter your Odisha pincode (e.g., 751007, 753012, 769012), and enter masked Aadhaar readiness to connect straight with our Bhubaneswar desk.",
  },
  {
    title: "Document & Address Verification",
    duration: "Same day",
    description:
      "Our local GST specialist verifies your rent agreement, NOC, electricity bill, and HSN/SAC classification so there are no avoidable rejection notices.",
  },
  {
    title: "Portal Filing & Aadhaar e-KYC",
    duration: "Day 1–2",
    description:
      "We prepare TRN, file Form GST REG-01 on gst.gov.in under State Code 21, and assist you in completing Aadhaar OTP authentication.",
  },
  {
    title: "GSTIN Certificate Delivery",
    duration: "3–7 working days",
    description:
      "Once approved by the State/Central GST officer, you receive your official GSTIN and Form REG-06 certificate plus your first GSTR-1/3B calendar.",
  },
];

const LOCAL_AREAS = [
  "Laxmisagar & Ganesh Mandap Chak",
  "Saheed Nagar",
  "Patia & Infocity",
  "Chandrasekharpur",
  "Rasulgarh Industrial Area",
  "Mancheswar Industrial Estate",
  "Nayapalli & IRC Village",
  "Janpath & Unit-4",
  "Khandagiri & Kalinga Nagar",
  "Badambadi, Cuttack",
  "Link Road & Jagatpur",
  "Uditnagar, Rourkela",
  "Sambalpur & Berhampur",
];

const FAQS: FaqEntry[] = [
  {
    question: "What is the GST state code for Bhubaneswar and Odisha?",
    answer:
      "Odisha's GST state code is 21. Every GSTIN issued in Bhubaneswar, Cuttack, Rourkela, or any district of Odisha starts with '21' followed by the business PAN.",
  },
  {
    question: "How much does GST registration cost in Bhubaneswar with Vyapari Sathi?",
    answer:
      "The Government of India charges ₹0 for new GST registration. Vyapari Sathi's transparent starting professional fee is ₹999, confirmed in writing on WhatsApp before filing begins—with zero forced upfront checkout.",
  },
  {
    question: "Can I visit a physical office in Bhubaneswar for GST help?",
    answer:
      "Yes. Vyapari Sathi (also searched as VyapariSathi or Vyapar Sathi) is headquartered at Plot 1024, Ganesh Mandap Chak, Laxmisagar, Bhubaneswar, Odisha 751007, with additional desks in Cuttack and Rourkela.",
  },
  {
    question: "How many days does it take to get a GST number in Odisha?",
    answer:
      "With Aadhaar authentication and clear address proofs, GST registration in Odisha typically completes in 3 to 7 working days. If the officer raises a physical verification or clarification query, our local desk helps respond promptly.",
  },
  {
    question: "Do you handle monthly GSTR-1 and GSTR-3B filing after registration?",
    answer:
      "Yes. After your GSTIN is issued, your assigned Odia, Hindi, and English-speaking manager handles ongoing GSTR-1, GSTR-3B, LUT filing, and notice replies.",
  },
];

export default function GstRegistrationBhubaneswarPage() {
  const pageUrl = absoluteUrl("/services/gst-registration-bhubaneswar");
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "GST Registration in Bhubaneswar & Odisha",
    serviceType: "GST Registration",
    description:
      "Fast online and walk-in GST registration across Bhubaneswar, Cuttack, Rourkela, and Odisha (State Code 21) by Vyapari Sathi.",
    url: pageUrl,
    image: absoluteUrl("/images/hero-phygital-office.jpg"),
    provider: {
      "@id": `${BRAND_CONFIG.siteUrl}/#bhubaneswar-hq`,
    },
    areaServed: [
      { "@type": "City", name: "Bhubaneswar" },
      { "@type": "City", name: "Cuttack" },
      { "@type": "City", name: "Rourkela" },
      { "@type": "State", name: "Odisha" },
    ],
    offers: {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "INR",
      price: 999,
      availability: "https://schema.org/InStock",
      description: "Starting professional fee ₹999. Government fee is ₹0.",
    },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    {
      name: "GST Registration in Bhubaneswar & Odisha",
      path: "/services/gst-registration-bhubaneswar",
    },
  ]);
  const faqSchema = buildFaqSchema(FAQS);

  return (
    <div className="bg-[#FFFDFB]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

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
          <span className="font-semibold text-navy-900">
            GST Registration in Bhubaneswar &amp; Odisha
          </span>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <article className="space-y-10 lg:col-span-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  Odisha State Code: 21
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-slate-700 border border-orange-200/60">
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                  3–7 Working Days
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <MapPin className="h-3.5 w-3.5" />
                  3 Local Desks in Odisha
                </span>
              </div>

              <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                GST Registration in Bhubaneswar &amp; Odisha
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Start selling legally across Odisha and India with hassle-free GSTIN filing from{" "}
                <strong className="text-navy-900">{BRAND_CONFIG.name}</strong> (also searched as{" "}
                <strong className="text-navy-900">VyapariSathi</strong> or{" "}
                <strong className="text-navy-900">Vyapar Sathi</strong>). Fast online filing backed by our Laxmisagar, Bhubaneswar HQ.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl border border-orange-200/70 bg-orange-50/50 p-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Starting Professional Fee
                  </p>
                  <p className="font-heading text-2xl font-extrabold text-navy-900">
                    ₹999
                  </p>
                </div>
                <div className="hidden h-8 w-px bg-orange-200 sm:block" />
                <p className="max-w-md text-xs text-slate-600">
                  <strong className="font-semibold text-navy-900">Fee Note:</strong> Government GST registration fee is ₹0. Exact quote confirmed on WhatsApp first—no upfront checkout.
                </p>
              </div>
            </div>

            <DeliverablePreview variant="gst-odisha" />

            <section>
              <h2 className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                What&apos;s Included with Our Bhubaneswar GST Desk
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {INCLUDED_ITEMS.map((item) => (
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

            <section>
              <h2 className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                Documents Required for GST Registration in Odisha
              </h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {DOCUMENTS.map((doc) => (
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

            <section>
              <h2 className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                4-Step GST Filing Process
              </h2>
              <div className="mt-5 space-y-4">
                {STEPS.map((step, idx) => (
                  <div
                    key={step.title}
                    className="flex gap-4 rounded-2xl border border-orange-200/70 bg-white p-4 sm:p-5"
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

            <section className="rounded-2xl border border-orange-200/70 bg-orange-50/50 p-6">
              <h2 className="inline-flex items-center gap-2 font-heading text-lg font-bold text-navy-900">
                <Building2 className="h-5 w-5 text-brand-600" />
                Commercial Hubs We Cover Across Bhubaneswar &amp; Odisha
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Whether you run a retail store, e-commerce brand, contractor firm, or IT startup, our Odia/Hindi/English compliance team covers all major Odisha commercial belts:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {LOCAL_AREAS.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-orange-200/80 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
                <Link
                  href="/locations/odisha"
                  className="inline-flex items-center gap-1 text-brand-700 hover:underline"
                >
                  Visit Odisha Centers (Bhubaneswar, Cuttack, Rourkela) <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/services/gst-return-filing"
                  className="inline-flex items-center gap-1 text-navy-900 hover:underline"
                >
                  Monthly GST Return Filing <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/services/private-limited-company-registration-odisha"
                  className="inline-flex items-center gap-1 text-navy-900 hover:underline"
                >
                  Pvt Ltd Registration in Odisha <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>

            <section>
              <h2 className="mb-4 font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                FAQs — GST Registration in Bhubaneswar &amp; Odisha
              </h2>
              <FaqAccordion faqs={FAQS} />
            </section>
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-[124px] overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[var(--shadow-elevated)]">
              <div className="bg-navy-900 px-5 py-4 text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  Odisha Local Routing
                </span>
                <h2 className="mt-1.5 font-heading text-lg font-bold">
                  Start GST on WhatsApp
                </h2>
                <p className="mt-0.5 text-xs text-slate-300">
                  Direct to our Bhubaneswar, Cuttack, or Rourkela desk.
                </p>
              </div>
              <div className="p-5">
                <LeadCaptureForm
                  serviceName="GST Registration in Bhubaneswar & Odisha"
                  compact
                />
                <div className="mt-4 flex items-center justify-center gap-1.5 border-t border-orange-100 pt-3 text-[11px] text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Aadhaar masked · DPDP Act 2023 aligned
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
