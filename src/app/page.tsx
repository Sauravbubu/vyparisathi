import React from "react";
import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { GENERAL_FAQS } from "@/data/testimonials";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";
import { GeoHero } from "@/components/home/GeoHero";
import { ServiceExplorer } from "@/components/home/ServiceExplorer";
import { McaNameSearchWidget } from "@/components/mca/McaNameSearchWidget";
import { PresenceShowcase } from "@/components/home/PresenceShowcase";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { TestimonialsFaq } from "@/components/home/TestimonialsFaq";
import { SeoCoverageBand } from "@/components/home/SeoCoverageBand";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Vyapari Sathi — GST Registration, Company Incorporation & Tax Compliance in India",
  description: BRAND_CONFIG.description,
  path: "/",
  absoluteTitle: true,
  keywords: [
    "Vyapari Sathi",
    "VyapariSathi",
    "Vyapar Sathi",
    "vyaparisathi.com",
    "GST Registration Bhubaneswar",
    "GST Registration India",
    "Company Registration Odisha",
    "Company Registration India",
    "ITR Filing Online",
    "Trademark Registration India",
    "FSSAI License",
    "Udyam MSME Registration",
  ],
  image: "/images/hero-phygital-office.jpg",
});

export default function HomePage() {
  const faqSchema = buildFaqSchema(GENERAL_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <GeoHero />
      <ServiceExplorer />
      <section className="bg-surface-canvas pb-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <McaNameSearchWidget variant="banner" />
        </div>
      </section>
      <PresenceShowcase />
      <HowItWorks />
      <WhyChooseUs />
      <TestimonialsFaq />
      <SeoCoverageBand />
    </>
  );
}
