import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { getServicePointsByState } from "@/data/locations";
import { SERVICES } from "@/data/services";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  type FaqEntry,
} from "@/lib/seo";
import { buildBranchDirectWhatsAppUrl } from "@/lib/whatsapp";
import { FaqAccordion } from "@/components/seo/FaqAccordion";

export const metadata: Metadata = buildPageMetadata({
  title: "Vyapari Sathi Odisha — Bhubaneswar, Cuttack & Rourkela Compliance Centers",
  description:
    "Visit or WhatsApp Vyapari Sathi's 3 Odisha compliance hubs in Bhubaneswar (Laxmisagar HQ), Cuttack (Badambadi), and Rourkela (Uditnagar) for GST, Pvt Ltd, ITR, FSSAI & Trademark.",
  path: "/locations/odisha",
  keywords: [
    "Vyapari Sathi Odisha",
    "Vyapari Sathi Bhubaneswar HQ",
    "GST consultant Bhubaneswar Cuttack Rourkela",
    "CA CS office Laxmisagar Bhubaneswar",
    "ROC Cuttack filing consultant",
    "business registration Odisha",
  ],
  image: "/images/india-phygital-network.jpg",
});

const ODISHA_FAQS: FaqEntry[] = [
  {
    question: "Where is the Vyapari Sathi head office in Odisha?",
    answer:
      "Our head office is at Plot 1024, Ganesh Mandap Chak, Laxmisagar, Bhubaneswar, Odisha 751007. We also operate local centers in Cuttack (Badambadi Plaza 753012) and Rourkela (Uditnagar 769012).",
  },
  {
    question: "Do your Odisha centers provide support in Odia language?",
    answer:
      "Yes! All three Odisha desks support Odia, Hindi, and English over WhatsApp, phone, and walk-in consultations.",
  },
  {
    question: "Which compliance authorities govern businesses in Odisha?",
    answer:
      "Odisha GST registrations fall under State Code 21, Private Limited / LLP / OPC incorporations are handled by ROC Cuttack, trademarks fall under the Kolkata Trade Marks Registry, and retail/office setups follow the Odisha Shops & Commercial Establishments Act.",
  },
  {
    question: "What is the official website for Vyapari Sathi Odisha?",
    answer:
      "The only official website for Vyapari Sathi (also searched as VyapariSathi or Vyapar Sathi) is https://vyaparisathi.com.",
  },
];

const FEATURED_ODISHA_LINKS = [
  {
    title: "GST Registration in Bhubaneswar & Odisha",
    href: "/services/gst-registration-bhubaneswar",
    desc: "State Code 21 registration, address verification & REG-06 delivery.",
  },
  {
    title: "Private Limited Company Registration in Odisha",
    href: "/services/private-limited-company-registration-odisha",
    desc: "ROC Cuttack SPICe+ filing, DSC, DIN & Odisha stamp duty clarity.",
  },
  {
    title: "Trademark Registration Online in India",
    href: "/services/trademark-registration-india",
    desc: "IP India TM-A filing via Kolkata Registry with MSME 50% rebate.",
  },
];

export default function OdishaLocationsPage() {
  const odishaPoints = getServicePointsByState("OD");
  const coreServices = SERVICES.filter((s) => s.popularBadge).slice(0, 12);

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${BRAND_CONFIG.name} Odisha Service Points`,
    numberOfItems: odishaPoints.length,
    itemListElement: odishaPoints.map((pt, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": ["ProfessionalService", "LocalBusiness"],
        name: pt.name,
        url: absoluteUrl("/locations/odisha"),
        telephone: pt.phone,
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: pt.address,
          addressLocality: pt.city,
          addressRegion: "Odisha",
          postalCode: pt.primaryPincode,
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: pt.coordinates.lat,
          longitude: pt.coordinates.lng,
        },
      },
    })),
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "20+ State Centers", path: "/locations" },
    { name: "Odisha Centers", path: "/locations/odisha" },
  ]);
  const faqSchema = buildFaqSchema(ODISHA_FAQS);

  return (
    <div className="min-h-[70vh] bg-[#FFF8F1]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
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
        className="border-b border-orange-200/70 bg-orange-50/90"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-3 text-xs text-slate-500 sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-navy-900">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/locations" className="hover:text-navy-900">
            20+ State Centers
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-navy-900">Odisha</span>
        </div>
      </nav>

      <section className="border-b border-orange-200/70 bg-gradient-to-b from-orange-50/90 to-[#FFFDFB] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
              <MapPin className="h-3.5 w-3.5" />
              ନମସ୍କାର ଓଡ଼ିଶା! · 3 Active Physical Hubs
            </span>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Vyapari Sathi Odisha — Bhubaneswar, Cuttack &amp; Rourkela Compliance Centers
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              <strong className="text-navy-900">{BRAND_CONFIG.name}</strong> (also searched as{" "}
              <strong className="text-navy-900">VyapariSathi</strong> or{" "}
              <strong className="text-navy-900">Vyapar Sathi</strong>) delivers digital-speed GST, ROC Cuttack company incorporation, ITR, Trademark, and FSSAI licensing backed by walk-in local desks in Bhubaneswar, Cuttack, and Rourkela.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* 3 Odisha Branch Cards */}
        <section>
          <h2 className="font-heading text-2xl font-extrabold text-navy-900">
            Our 3 Odisha Physical Service Points
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {odishaPoints.map((sp) => (
              <article
                key={sp.id}
                className="flex flex-col rounded-2xl border border-orange-200/80 bg-white p-6 shadow-sm shadow-orange-100/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-orange-200/60 bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-orange-900">
                    {sp.city}, Odisha
                  </span>
                  {sp.id === "od-bbsr" ? (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      State HQ
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold text-navy-900">
                  {sp.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {sp.address}
                </p>
                <div className="mt-4 flex-1 space-y-1.5 border-t border-orange-100 pt-3 text-xs text-slate-600">
                  <p>
                    <strong className="text-navy-900">Pincodes:</strong>{" "}
                    {sp.pincodeCoverage}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span>{sp.timings}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5 text-slate-400" />
                    <span>{sp.languages.join(", ")}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-slate-400" />
                    <a href={`tel:${sp.phone}`} className="hover:text-cobalt-600">
                      {sp.phone}
                    </a>
                  </p>
                </div>
                <a
                  href={buildBranchDirectWhatsAppUrl(sp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat with {sp.city} Desk on WhatsApp
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Dedicated High-Intent Odisha & India Guides */}
        <section>
          <h2 className="font-heading text-2xl font-extrabold text-navy-900">
            Top Compliance Guides for Odisha Entrepreneurs
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {FEATURED_ODISHA_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl border border-orange-200/80 bg-white p-5 transition hover:-translate-y-0.5 hover:border-cobalt-400 hover:shadow-md hover:shadow-orange-200/40"
              >
                <h3 className="font-heading text-base font-bold text-navy-900 group-hover:text-cobalt-700">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cobalt-600">
                  View Full Guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Local Compliance Context */}
        <section className="rounded-2xl border border-orange-200/80 bg-white p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            Why Odisha Businesses Need Local Compliance Expertise
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            From GST State Code <strong className="text-navy-900">21</strong> registrations and{" "}
            <strong className="text-navy-900">ROC Cuttack</strong> company incorporations to municipal trade licenses, Odisha Shops &amp; Commercial Establishments compliance, and Kolkata Trade Marks Registry filings, local rules affect turnaround time and stamp duty. With dedicated managers in Bhubaneswar, Cuttack, and Rourkela, you get online speed plus real in-person accountability.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>
              DPDP Act 2023 aligned · Aadhaar masked before WhatsApp handoff · Zero forced payment gateway
            </span>
          </div>
        </section>

        {/* All Popular Services Internal Links */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-heading text-2xl font-bold text-navy-900">
              All Compliance Services Available in Odisha
            </h2>
            <Link
              href="/services"
              className="text-sm font-semibold text-cobalt-600 hover:text-cobalt-800"
            >
              Browse All {SERVICES.length} Services →
            </Link>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {coreServices.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-orange-200/70 bg-white px-4 py-3 text-sm font-semibold text-navy-900 transition hover:border-cobalt-300 hover:bg-cobalt-50/40 hover:text-cobalt-700"
              >
                <span className="truncate">{svc.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-emerald-600" />
              </Link>
            ))}
          </div>
        </section>

        {/* Odisha FAQs */}
        <section className="max-w-4xl">
          <h2 className="mb-4 font-heading text-2xl font-bold text-navy-900">
            Odisha Compliance FAQs
          </h2>
          <FaqAccordion faqs={ODISHA_FAQS} />
        </section>
      </div>
    </div>
  );
}
