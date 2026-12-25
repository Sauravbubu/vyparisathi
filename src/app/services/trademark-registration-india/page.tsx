import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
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
  title: "Trademark Registration Online in India — Brand Protection & TM-A Filing",
  description:
    "Protect your brand name & logo with Trademark Registration online in India via Vyapari Sathi. Free class search, same-day TM-A filing, instant ™ usage & MSME 50% govt fee rebate.",
  path: "/services/trademark-registration-india",
  keywords: [
    "Trademark registration online India",
    "brand name registration India",
    "logo trademark TM-A filing",
    "trademark registry Kolkata Odisha",
    "MSME trademark fee rebate 4500",
    "Vyapari Sathi trademark",
  ],
  image: "/images/cat-licenses-trademark-iso.jpg",
});

const INCLUDED_ITEMS = [
  "Comprehensive IP India public trademark search across conflicting marks",
  "Right Nice Class selection (Classes 1–45 for goods & services)",
  "Drafting & e-filing of Form TM-A across all 5 Registry jurisdictions",
  "TM application receipt enabling immediate ™ symbol usage",
  "Udyam/MSME & DPIIT Startup 50% government fee rebate guidance",
  "Status tracking & objection reply advisory through 20+ state desks",
];

const DOCUMENTS = [
  "Brand name, tagline, or high-resolution logo artwork",
  "Applicant PAN & Aadhaar (Individual / Proprietor)",
  "Udyam / MSME or DPIIT Startup certificate (for ₹4,500 reduced govt fee)",
  "Signed Power of Attorney (Form TM-48 — prepared by our advocate)",
  "User affidavit & earliest invoice/domain proof (if already in use)",
  "Certificate of Incorporation / LLP Deed (for companies & partnerships)",
];

const JURISDICTIONS = [
  { office: "Kolkata Registry", states: "Odisha, West Bengal, Bihar, Jharkhand, Assam & NE" },
  { office: "Mumbai Registry", states: "Maharashtra, Madhya Pradesh, Chhattisgarh, Goa" },
  { office: "New Delhi Registry", states: "Delhi NCR, UP, Punjab, Haryana, Rajasthan, UK" },
  { office: "Chennai Registry", states: "Tamil Nadu, Karnataka, Telangana, Andhra, Kerala" },
  { office: "Ahmedabad Registry", states: "Gujarat, Dadra & Nagar Haveli, Daman & Diu" },
];

const FAQS: FaqEntry[] = [
  {
    question: "How much is the government fee for trademark registration in India?",
    answer:
      "For individuals, sole proprietors, Udyam/MSME-registered businesses, and DPIIT startups, the government fee is ₹4,500 per class. For non-MSME companies and LLPs, the government fee is ₹9,000 per class. Vyapari Sathi's starting professional fee is ₹1,499 per class.",
  },
  {
    question: "When can I start using the ™ symbol?",
    answer:
      "You can start using the ™ symbol next to your brand name or logo as soon as Form TM-A is filed and the official application number is generated—usually within 24 to 48 hours.",
  },
  {
    question: "Which Trade Marks Registry covers Odisha businesses?",
    answer:
      "Applications from Odisha (Bhubaneswar, Cuttack, Rourkela, etc.) are processed under the Kolkata Trade Marks Registry, and filed completely online through IP India.",
  },
  {
    question: "What if my trademark receives an examination objection?",
    answer:
      "If the Examiner raises a Section 9 or Section 11 objection, our IP advocates prepare a structured written reply with usage evidence and precedent citations.",
  },
  {
    question: "Is Vyapari Sathi different from other similarly named sites?",
    answer:
      "Yes. Vyapari Sathi (also searched as VyapariSathi or Vyapar Sathi) operates officially at https://vyaparisathi.com with physical compliance desks in Bhubaneswar (Odisha) and 20+ Indian states.",
  },
];

export default function TrademarkRegistrationIndiaPage() {
  const pageUrl = absoluteUrl("/services/trademark-registration-india");
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Trademark Registration Online in India",
    serviceType: "Trademark Registration",
    description:
      "Online TM-A trademark search, Nice class advisory, and brand/logo registration across all 5 Indian Trade Marks Registry offices by Vyapari Sathi.",
    url: pageUrl,
    image: absoluteUrl("/images/cat-licenses-trademark-iso.jpg"),
    provider: {
      "@id": `${BRAND_CONFIG.siteUrl}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    offers: {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "INR",
      price: 1499,
      availability: "https://schema.org/InStock",
      description:
        "Starting professional fee ₹1,499/class. Govt fee: ₹4,500 (Individual/MSME/Startup) or ₹9,000 (Others).",
    },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    {
      name: "Trademark Registration Online India",
      path: "/services/trademark-registration-india",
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
            Trademark Registration Online in India
          </span>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <article className="space-y-10 lg:col-span-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  IP India E-Filing · All 45 Classes
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-slate-700 border border-orange-200/60">
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                  ™ Receipt in 24–48 Hrs
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <MapPin className="h-3.5 w-3.5" />
                  20+ States IP Support
                </span>
              </div>

              <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Trademark Registration Online in India
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Lock down legal ownership of your brand name, logo, and tagline across India with{" "}
                <strong className="text-navy-900">{BRAND_CONFIG.name}</strong> (also searched as{" "}
                <strong className="text-navy-900">VyapariSathi</strong> or{" "}
                <strong className="text-navy-900">Vyapar Sathi</strong>). Free similarity screening, Form TM-A filing, and advocate-backed support.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl border border-orange-200/70 bg-orange-50/50 p-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Starting Professional Fee
                  </p>
                  <p className="font-heading text-2xl font-extrabold text-navy-900">
                    ₹1,499
                    <span className="ml-1 text-sm font-medium text-slate-500">
                      / class
                    </span>
                  </p>
                </div>
                <div className="hidden h-8 w-px bg-orange-200 sm:block" />
                <p className="max-w-md text-xs text-slate-600">
                  <strong className="font-semibold text-navy-900">Govt Fee:</strong> ₹4,500/class for Individuals, MSME/Udyam &amp; DPIIT Startups; ₹9,000/class for other companies. Confirmed transparently on WhatsApp first.
                </p>
              </div>
            </div>

            <DeliverablePreview variant="trademark-india" />

            <section>
              <h2 className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                What&apos;s Included with Our Trademark Desk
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
                Documents Required for Form TM-A Filing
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

            <section className="rounded-2xl border border-orange-200/70 bg-orange-50/50 p-6">
              <h2 className="inline-flex items-center gap-2 font-heading text-lg font-bold text-navy-900">
                <Award className="h-5 w-5 text-brand-600" />
                Pan-India Coverage Across All 5 Trade Marks Registry Offices
              </h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {JURISDICTIONS.map((j) => (
                  <div
                    key={j.office}
                    className="rounded-xl border border-orange-200/70 bg-white p-3.5 text-xs"
                  >
                    <p className="font-heading text-sm font-bold text-navy-900">
                      {j.office}
                    </p>
                    <p className="mt-1 text-slate-600">{j.states}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
                <Link
                  href="/services/trademark-objection-reply"
                  className="inline-flex items-center gap-1 text-brand-700 hover:underline"
                >
                  Trademark Objection Reply <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/services/udyam-msme-registration"
                  className="inline-flex items-center gap-1 text-navy-900 hover:underline"
                >
                  Get Udyam MSME for 50% Fee Rebate <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/locations/odisha"
                  className="inline-flex items-center gap-1 text-navy-900 hover:underline"
                >
                  Odisha Local Centers <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>

            <section>
              <h2 className="mb-4 font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                FAQs — Trademark Registration Online India
              </h2>
              <FaqAccordion faqs={FAQS} />
            </section>
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-[124px] overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[var(--shadow-elevated)]">
              <div className="bg-navy-900 px-5 py-4 text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  Free Class Search
                </span>
                <h2 className="mt-1.5 font-heading text-lg font-bold">
                  Protect Your Brand Today
                </h2>
                <p className="mt-0.5 text-xs text-slate-300">
                  Check availability &amp; file TM-A on WhatsApp.
                </p>
              </div>
              <div className="p-5">
                <LeadCaptureForm
                  serviceName="Trademark Registration Online in India"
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
