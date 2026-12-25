import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMcaToolSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { McaNameSearchWidget } from "@/components/mca/McaNameSearchWidget";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export const metadata: Metadata = buildPageMetadata({
  title: "Free MCA Company Name Search Online India — Pvt Ltd, LLP & OPC Check",
  description: `Check Private Limited, LLP, or OPC company name availability online free with ${BRAND_CONFIG.name}. Spot MCA conflicts, follow SPICe+ Part A rules, and reserve your name on WhatsApp.`,
  path: "/tools/mca-name-search",
  keywords: [
    "MCA company name search",
    "company name availability check India",
    "Pvt Ltd name check online",
    "LLP name availability search",
    "SPICe+ Part A name rules",
    "Vyapari Sathi MCA tool",
  ],
  image: "/images/mca-tool-hero.jpg",
});

const NAMING_RULES = [
  {
    title: "Use a Unique Coined Prefix",
    body: "Avoid starting with generic words alone like 'Global', 'India', or 'Tech'. Pair them with a distinctive brand word (e.g., 'KalingaGrid Technologies').",
  },
  {
    title: "Avoid Existing Trademark Conflicts",
    body: "Even if a name is absent on MCA, ROC rejects names identical or phonetically similar to registered IP India trademarks in the same class.",
  },
  {
    title: "Correct Entity Suffix Matters",
    body: "Private Limited companies end in 'Private Limited', LLPs end in 'LLP', and solo companies end in '(OPC) Private Limited'.",
  },
  {
    title: "Skip Restricted Govt Keywords",
    body: "Words like 'National', 'Reserve', 'Bank', 'Ministry', or 'Parliament' require special Central Government approval.",
  },
];

const MCA_FAQS = [
  {
    question: "How long does MCA take to approve a company name in SPICe+ Part A?",
    answer:
      "Normally the Central Registration Centre (CRC) reviews and approves proposed Private Limited, LLP, or OPC names within 1–3 working days if no similarity or trademark objection is raised.",
  },
  {
    question: "Can I use a name already registered as a Trademark in India?",
    answer:
      "No. Even if a name is unavailable only on the IP India Trademark Registry and not on MCA, the ROC generally rejects incorporation applications that infringe registered trademarks without a No Objection Certificate (NOC).",
  },
  {
    question: "How long is an approved company name reserved?",
    answer:
      "Once approved via SPICe+ Part A, a new company name is reserved for 20 days (and can be extended up to 60 days with an additional fee) to complete incorporation filing.",
  },
  {
    question: "Does Vyapari Sathi verify the name with a CS before filing?",
    answer:
      "Yes. After using this free screening tool, click 'Reserve This Name on WhatsApp' and our local Company Secretary desk checks live MCA and trademark classes before filing.",
  },
];

export default function McaNameSearchPage() {
  const mcaToolSchema = buildMcaToolSchema();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "MCA Name Search", path: "/tools/mca-name-search" },
  ]);
  const faqSchema = buildFaqSchema(MCA_FAQS);

  return (
    <div className="bg-[#FFFDFB]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mcaToolSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="border-b border-orange-200/70 bg-gradient-to-b from-orange-50/90 to-[#FFFBF5] py-10 sm:py-14">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              <Sparkles className="h-3.5 w-3.5" />
              Free Founder Utility
            </span>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              MCA Company Name Search Tool
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Verify whether your desired Private Limited, LLP, or OPC name faces conflicts or restricted-keyword issues before filing SPICe+ Part A with {BRAND_CONFIG.name}.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-orange-200/80 bg-white shadow-sm shadow-orange-100/50">
              <OptimizedImage
                src="/images/mca-tool-hero.webp"
                alt="Editorial illustration of a magnifying glass inspecting company registry cards with verified checkmarks"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <McaNameSearchWidget variant="full" />

        {/* MCA Naming Guidelines */}
        <section>
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            Quick MCA Naming Guidelines (SPICe+ Part A / RUN)
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Follow these 4 rules to get approved on the first attempt without resubmission delays.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {NAMING_RULES.map((rule) => (
              <div
                key={rule.title}
                className="rounded-2xl border border-orange-200/70 bg-orange-50/50 p-5"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <h3 className="font-heading text-base font-bold text-navy-900">
                      {rule.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {rule.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MCA Naming FAQs */}
        <section>
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            Frequently Asked Questions on MCA Name Availability
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {MCA_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-orange-200/70 bg-white p-5"
              >
                <h3 className="font-heading text-sm font-bold text-navy-900 sm:text-base">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Next step cards */}
        <section className="flex flex-col gap-4 rounded-2xl border border-brand-200 bg-brand-50/60 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
            <div>
              <h3 className="font-heading text-base font-bold text-navy-900">
                Ready to incorporate after checking your name?
              </h3>
              <p className="mt-0.5 text-sm text-slate-600">
                Explore complete incorporation timelines, documents, and state stamp duty notes.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              href="/services/private-limited-company-registration"
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-800"
            >
              Pvt Ltd Guide <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/services/llp-registration"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-slate-50"
            >
              LLP Guide
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
