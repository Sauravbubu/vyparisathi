import React from "react";
import type { Metadata } from "next";
import { Lock, ShieldCheck } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy & DPDP Act Compliance",
  description: `How ${BRAND_CONFIG.name} protects your personal data, masks Aadhaar numbers, and complies with India's Digital Personal Data Protection (DPDP) Act, 2023.`,
  path: "/privacy-policy",
  image: "/images/privacy-dpdp-shield.jpg",
});

export default function PrivacyPolicyPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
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
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-200">
              <ShieldCheck className="h-3.5 w-3.5" />
              DPDP Act 2023 Aligned
            </span>
            <h1 className="mt-3 font-heading text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Last Updated: December 2026 · Effective for {BRAND_CONFIG.legalName}
            </p>
          </div>
          <div className="lg:col-span-4">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-orange-200/80 bg-white shadow-xs">
              <OptimizedImage
                src="/images/privacy-dpdp-shield.webp"
                alt="Geometric security shield illustration with emerald padlock core representing Aadhaar masking and DPDP privacy"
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
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 flex items-start gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <div>
            <h2 className="font-heading text-base font-bold text-emerald-950">
              Aadhaar Masking &amp; Zero Plain-Text Exposure Guarantee
            </h2>
            <p className="mt-1 text-xs text-emerald-900 leading-relaxed">
              When you enter your 12-digit Aadhaar number on our lead capture form, the first 8 digits are automatically masked on screen (<span className="font-mono font-semibold">XXXX XXXX 1234</span>). Only the last 4 digits are included in the pre-filled WhatsApp handoff message to confirm KYC readiness. We never publish, sell, or share full Aadhaar numbers with third-party marketers.
            </p>
          </div>
        </div>

        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-navy-900">
            1. Information We Collect
          </h2>
          <p>
            To connect you with the nearest physical service point and assess statutory filing readiness, we collect only minimal purpose-bound inputs:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Mobile Number (10 digits):</strong> Used to initiate your WhatsApp consultation and callback from your nearest desk.</li>
            <li><strong>Current Pincode (6 digits):</strong> Used strictly to route your request to our nearest local office across our 20+ state network.</li>
            <li><strong>Aadhaar Number (Optional, Last 4 digits for handoff):</strong> Optional client-side KYC readiness check; masked on screen and only last 4 digits included if entered.</li>
            <li><strong>Optional Business Details:</strong> Such as proposed company name entered in the MCA Name Search utility.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-navy-900">
            2. Compliance with India&apos;s DPDP Act, 2023
          </h2>
          <p>
            In alignment with the Digital Personal Data Protection (DPDP) Act, 2023, {BRAND_CONFIG.legalName} processes personal data solely with your explicit, informed consent for fulfilling requested legal, taxation, and business compliance consultations.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Purpose Limitation:</strong> Data is never reused for unrelated marketing or sold to external brokers.</li>
            <li><strong>Data Minimization:</strong> No unnecessary demographic profiling or payment card data is collected on our platform.</li>
            <li><strong>Right to Erasure &amp; Correction:</strong> You may request correction or deletion of your contact inquiry at any time by writing to our Grievance Officer.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-navy-900">
            3. WhatsApp Handoff &amp; Third-Party Services
          </h2>
          <p>
            Clicking &ldquo;Continue to WhatsApp&rdquo; opens WhatsApp (`wa.me`) using your device&apos;s app or browser. Messages sent through WhatsApp are governed by WhatsApp&apos;s end-to-end encryption and privacy terms. Official documents (PAN, COI, bank proofs) should only be shared directly with your verified assigned service point manager.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-navy-900">
            4. Location Detection
          </h2>
          <p>
            Our browser geolocation feature is strictly optional and used only to display your state&apos;s local greeting and active service point count. Declining browser location access does not restrict any platform feature — you can manually select your state or enter a pincode anytime.
          </p>
        </section>

        <section className="rounded-2xl border border-orange-200/70 bg-orange-50/60 p-5 space-y-1.5">
          <h2 className="font-heading text-lg font-bold text-navy-900">
            5. Grievance Officer Contact
          </h2>
          <p><strong>Entity:</strong> {BRAND_CONFIG.legalName}</p>
          <p><strong>Email:</strong> {BRAND_CONFIG.grievanceEmail}</p>
          <p><strong>Address:</strong> {BRAND_CONFIG.hqAddress}</p>
          <p className="text-xs text-slate-500 pt-1">
            We acknowledge privacy grievances within 48 hours and aim to resolve them within 15 business days.
          </p>
        </section>
      </article>
    </div>
  );
}
