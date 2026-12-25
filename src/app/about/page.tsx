import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  MapPin,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { TOTAL_SERVICE_POINTS, TOTAL_STATES_COVERED } from "@/data/locations";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export const metadata: Metadata = buildPageMetadata({
  title: `About ${BRAND_CONFIG.name} — Phygital Compliance Network Across 20+ States`,
  description: `Learn about ${BRAND_CONFIG.name}'s phygital mission — combining CA/CS-led digital compliance speed with physical service points across 20+ Indian states.`,
  path: "/about",
  keywords: [
    "About Vyapari Sathi",
    "Vyapari Sathi Advisory Services",
    "phygital compliance platform India",
    "CA CS compliance team India",
  ],
  image: "/images/about-team-phygital.jpg",
});

const TEAMS = [
  {
    role: "Chartered Accountants (CA)",
    description:
      "Lead GST strategy, tax audits, balance sheets, ITR scrutiny replies, and virtual CFO retainers.",
    icon: Award,
  },
  {
    role: "Company Secretaries (CS)",
    description:
      "Manage MCA SPICe+ incorporations, LLP agreements, Section 8 NGOs, and annual ROC compliance.",
    icon: Building2,
  },
  {
    role: "Legal & IP Advocates",
    description:
      "Handle trademark objections, vendor/founder agreements, NDAs, and regulatory notice drafting.",
    icon: Scale,
  },
  {
    role: "Regional Compliance Managers",
    description:
      "Staff our 20+ state physical hubs, guiding founders in their local language over WhatsApp or walk-in.",
    icon: Users,
  },
];

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <div className="bg-[#FFFDFB]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Hero */}
      <section className="border-b border-slate-200 bg-navy-900 py-14 text-white sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30">
              <MapPin className="h-3.5 w-3.5" />
              Our Phygital Mission
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight sm:text-5xl">
              Digital Speed. Local Physical Trust Across {TOTAL_STATES_COVERED}+ States.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {BRAND_CONFIG.name} was founded to fix a broken promise in Indian legal compliance: online-only platforms leave founders stranded in anonymous ticket queues, while traditional firms lack speed and transparent fee clarity.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/15 bg-navy-950 shadow-2xl">
              <OptimizedImage
                src="/images/about-team-phygital.webp"
                alt="Diverse team of Indian Chartered Accountants, Company Secretary, and compliance advisors collaborating in a modern office"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-orange-200/70 bg-orange-50/70 py-10">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
          {BRAND_CONFIG.trustStats.map((s) => (
            <div key={s.label}>
              <p className="font-heading text-3xl font-extrabold text-brand-600">
                {s.value}
              </p>
              <p className="mt-0.5 text-sm font-bold text-navy-900">{s.label}</p>
              <p className="text-xs text-slate-500">{s.sublabel}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Phygital Comparison */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Why 20+ States Physical Presence Matters for Compliance
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Indian business laws vary by state — from MOA stamp duties and Shop &amp; Establishment (Gumasta) norms to municipal Trade Licenses and regional language notices.
        </p>

        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-border-subtle bg-surface-tinted shadow-xs sm:aspect-[21/9]">
          <OptimizedImage
            src="/images/hero-phygital-office.webp"
            alt="In-person consultation at a modern local Indian business compliance desk"
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover object-center"
          />
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-orange-200/70 bg-orange-50/60 p-6">
            <h3 className="font-heading text-lg font-bold text-slate-700">
              Online-Only Compliance Platforms
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>• Forced upfront checkout before talking to an expert</li>
              <li>• Rotating support agents unfamiliar with your state rules</li>
              <li>• Ticket queues that stall when GST/ROC notices arrive</li>
              <li>• No physical desk to verify documents or sign deeds</li>
            </ul>
          </div>

          <div className="rounded-2xl border-2 border-emerald-500 bg-emerald-50/40 p-6">
            <h3 className="font-heading text-lg font-bold text-navy-900">
              The {BRAND_CONFIG.name} Phygital Model
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-navy-900">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                Zero payment gateway — exact transparent quote on WhatsApp first
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                {TOTAL_SERVICE_POINTS}+ real hubs across {TOTAL_STATES_COVERED} Indian states
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                Dedicated regional manager speaking your local language
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                In-person walk-in option for sensitive notices &amp; DSC tokens
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Expert Team Structure */}
      <section className="border-y border-orange-200/70 bg-orange-50/70 py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Our Expert Team Structure
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {TEAMS.map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.role}
                  className="rounded-2xl border border-orange-200/70 bg-white p-5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-heading text-base font-bold text-navy-900">
                    {t.role}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {t.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 rounded-2xl border border-brand-200 bg-brand-50/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-brand-600" />
            <div>
              <h2 className="font-heading text-xl font-bold text-navy-900">
                Meet Your Local Compliance Desk
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Find your nearest state center or browse our complete 38-service directory.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              Find Nearest Center
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-100"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
