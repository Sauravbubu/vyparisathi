import React from "react";
import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { ContactClient } from "@/components/contact/ContactClient";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export const metadata: Metadata = buildPageMetadata({
  title: `Contact ${BRAND_CONFIG.name} — Pincode Desk Finder & WhatsApp Support`,
  description: `Reach ${BRAND_CONFIG.name}'s nearest physical service point by 6-digit pincode, message us directly on WhatsApp, or request a callback from our local team.`,
  path: "/contact",
  keywords: [
    "Contact Vyapari Sathi",
    "Vyapari Sathi phone number",
    "Vyapari Sathi WhatsApp support",
    "compliance helpdesk India",
  ],
  image: "/images/contact-local-desk.jpg",
});

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  return (
    <div className="bg-[#FFF8F1] min-h-[70vh]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="border-b border-orange-200/70 bg-gradient-to-b from-orange-50/90 to-[#FFFDFB] py-10 sm:py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Contact &amp; Support
            </span>
            <h1 className="mt-1.5 font-heading text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Talk to Your Local Compliance Desk
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Locate your pincode-matched service point for direct WhatsApp support, phone assistance, or an in-person consultation.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-orange-200/80 bg-white shadow-sm shadow-orange-100/50">
              <OptimizedImage
                src="/images/contact-local-desk.webp"
                alt="Welcoming local Indian business compliance service desk with a relationship manager"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <ContactClient />
    </div>
  );
}
