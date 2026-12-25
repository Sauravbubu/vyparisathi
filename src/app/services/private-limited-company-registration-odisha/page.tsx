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
import { McaNameSearchWidget } from "@/components/mca/McaNameSearchWidget";
import { FaqAccordion } from "@/components/seo/FaqAccordion";
import { DeliverablePreview } from "@/components/seo/DeliverablePreview";

export const metadata: Metadata = buildPageMetadata({
  title: "Private Limited Company Registration in Odisha — ROC Cuttack Filing",
  description:
    "Incorporate a Private Limited (Pvt Ltd) company in Odisha with Vyapari Sathi. ROC Cuttack SPICe+ filing, DSC, DIN, MOA/AOA, PAN/TAN & Startup Odisha guidance from Bhubaneswar HQ.",
  path: "/services/private-limited-company-registration-odisha",
  keywords: [
    "Private Limited company registration Odisha",
    "Pvt Ltd registration Bhubaneswar",
    "ROC Cuttack company incorporation",
    "SPICe+ filing Odisha stamp duty",
    "startup company registration Cuttack Rourkela",
    "Vyapari Sathi company registration",
  ],
  image: "/images/cat-company-incorporation.jpg",
});

const INCLUDED_ITEMS = [
  "MCA name availability check & SPICe+ Part A name reservation",
  "2 Class-3 Digital Signature Certificates (DSC) with token guidance",
  "Director Identification Numbers (DIN) for up to 2 directors",
  "MOA & AOA drafting aligned with Odisha stamp duty rules",
  "SPICe+ Part B filing with ROC Cuttack (jurisdiction for all Odisha)",
  "Certificate of Incorporation (CIN), Company PAN, TAN & EPFO/ESIC setup",
];

const DOCUMENTS = [
  "PAN card & Aadhaar card of all proposed directors & shareholders",
  "Recent bank statement / utility bill (not older than 2 months)",
  "Passport-size photographs of directors",
  "Odisha registered office proof: Electricity bill / Holding tax receipt",
  "Rent agreement + Owner NOC for registered office address",
  "Director email ID & active Aadhaar-linked mobile numbers",
];

const FAQS: FaqEntry[] = [
  {
    question: "Which ROC handles Private Limited Company registration in Odisha?",
    answer:
      "All companies incorporated in Odisha—including Bhubaneswar, Cuttack, Rourkela, Sambalpur, Puri, and Berhampur—fall under the jurisdiction of the Registrar of Companies (ROC), Cuttack.",
  },
  {
    question: "How long does Pvt Ltd company incorporation take in Odisha?",
    answer:
      "Typically 7 to 12 working days end-to-end, depending on DSC verification, SPICe+ Part A name approval by CRC, and document review by ROC Cuttack.",
  },
  {
    question: "What is the cost of Pvt Ltd registration in Odisha?",
    answer:
      "Vyapari Sathi's starting professional fee is ₹5,999. Applicable MCA government fees, DSC token charges, and Odisha MOA/AOA stamp duties (based on authorized capital) are itemized transparently on WhatsApp before filing.",
  },
  {
    question: "Can I meet your CS team in Bhubaneswar or Cuttack?",
    answer:
      "Yes! Visit our Bhubaneswar HQ (Laxmisagar 751007), Cuttack Center (Badambadi Plaza 753012), or Rourkela Desk (Uditnagar 769012) for in-person consultation and DSC guidance.",
  },
  {
    question: "Do you also help with GST registration and Startup Odisha after incorporation?",
    answer:
      "Yes. Once your CIN, PAN, and TAN are issued, our team helps open a current bank account, file GST under State Code 21, and apply for Udyam MSME / Startup Odisha recognition.",
  },
];

export default function PvtLtdOdishaPage() {
  const pageUrl = absoluteUrl("/services/private-limited-company-registration-odisha");
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Private Limited Company Registration in Odisha",
    serviceType: "Company Incorporation",
    description:
      "End-to-end Private Limited (Pvt Ltd) incorporation in Odisha filed with ROC Cuttack by Vyapari Sathi — covering Bhubaneswar, Cuttack, Rourkela, Sambalpur & Berhampur.",
    url: pageUrl,
    image: absoluteUrl("/images/cat-company-incorporation.jpg"),
    provider: {
      "@id": `${BRAND_CONFIG.siteUrl}/#bhubaneswar-hq`,
    },
    areaServed: [
      { "@type": "State", name: "Odisha" },
      { "@type": "City", name: "Bhubaneswar" },
      { "@type": "City", name: "Cuttack" },
      { "@type": "City", name: "Rourkela" },
    ],
    offers: {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "INR",
      price: 5999,
      availability: "https://schema.org/InStock",
      description:
        "Starting professional fee ₹5,999 plus applicable MCA/ROC Cuttack govt fees, DSC & Odisha stamp duty.",
    },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    {
      name: "Private Limited Company Registration in Odisha",
      path: "/services/private-limited-company-registration-odisha",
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
            Private Limited Company Registration in Odisha
          </span>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <article className="space-y-10 lg:col-span-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  ROC Cuttack Jurisdiction
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-slate-700 border border-orange-200/60">
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                  7–12 Working Days
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <MapPin className="h-3.5 w-3.5" />
                  Bhubaneswar · Cuttack · Rourkela
                </span>
              </div>

              <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Private Limited Company Registration in Odisha
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Launch an investor-ready Pvt Ltd company under ROC Cuttack with{" "}
                <strong className="text-navy-900">{BRAND_CONFIG.name}</strong> (also searched as{" "}
                <strong className="text-navy-900">VyapariSathi</strong> or{" "}
                <strong className="text-navy-900">Vyapar Sathi</strong>). Fast SPICe+ e-filing backed by CA/CS desks in Bhubaneswar, Cuttack &amp; Rourkela.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl border border-orange-200/70 bg-orange-50/50 p-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Starting Professional Fee
                  </p>
                  <p className="font-heading text-2xl font-extrabold text-navy-900">
                    ₹5,999
                  </p>
                </div>
                <div className="hidden h-8 w-px bg-orange-200 sm:block" />
                <p className="max-w-md text-xs text-slate-600">
                  <strong className="font-semibold text-navy-900">Fee Note:</strong> Excludes DSC, ROC Cuttack govt fee &amp; Odisha stamp duty (calculated by authorized share capital). Itemized quote shared on WhatsApp before you pay a rupee.
                </p>
              </div>
            </div>

            <DeliverablePreview variant="pvt-ltd-odisha" />

            <McaNameSearchWidget variant="embedded" defaultEntityType="Pvt Ltd" />

            <section>
              <h2 className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                What&apos;s Included in Odisha Pvt Ltd Incorporation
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
                Documents Required for Directors &amp; Registered Office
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
                <Building2 className="h-5 w-5 text-brand-600" />
                Why Founders Across Odisha Choose Our Local CS Desk
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Incorporating in Odisha requires accurate object clause drafting, Odisha-specific MOA/AOA stamp duty calculation, and clean utility-bill verification for ROC Cuttack. From Infocity startups in Patia and traders in Badambadi to steel &amp; manufacturing ventures in Rourkela, our team speaks Odia, Hindi, and English so nothing gets lost in ticket queues.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
                <Link
                  href="/locations/odisha"
                  className="inline-flex items-center gap-1 text-brand-700 hover:underline"
                >
                  Odisha Service Points <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/services/gst-registration-bhubaneswar"
                  className="inline-flex items-center gap-1 text-navy-900 hover:underline"
                >
                  GST Registration Bhubaneswar <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/services/llp-registration"
                  className="inline-flex items-center gap-1 text-navy-900 hover:underline"
                >
                  Compare LLP Registration <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>

            <section>
              <h2 className="mb-4 font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                FAQs — Pvt Ltd Company Registration in Odisha
              </h2>
              <FaqAccordion faqs={FAQS} />
            </section>
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-[124px] overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[var(--shadow-elevated)]">
              <div className="bg-navy-900 px-5 py-4 text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  ROC Cuttack Specialist
                </span>
                <h2 className="mt-1.5 font-heading text-lg font-bold">
                  Incorporate on WhatsApp
                </h2>
                <p className="mt-0.5 text-xs text-slate-300">
                  Get exact Odisha stamp duty &amp; checklist first.
                </p>
              </div>
              <div className="p-5">
                <LeadCaptureForm
                  serviceName="Private Limited Company Registration in Odisha"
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
