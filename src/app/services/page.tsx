import React, { Suspense } from "react";
import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { SERVICES } from "@/data/services";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildServicesItemListSchema,
} from "@/lib/seo";
import { ServicesDirectoryClient } from "@/components/services/ServicesDirectoryClient";
import { ServicesGridSkeleton } from "@/components/ui/Skeleton";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export const metadata: Metadata = buildPageMetadata({
  title: "All Business, GST, Tax & Legal Compliance Services in India",
  description: `Explore 38+ GST, Income Tax, TDS, Accounting, Company Registration, Financial Consulting, FSSAI, MSME, Trademark, ISO, and Web/App services by ${BRAND_CONFIG.name} across 20+ Indian states.`,
  path: "/services",
  keywords: [
    "Vyapari Sathi services",
    "GST services India",
    "Income tax filing services",
    "Company registration India",
    "FSSAI Udyam Trade License",
    "Trademark ISO certification",
    "Business compliance catalog India",
  ],
  image: "/images/services-directory-hero.jpg",
});

export default function ServicesPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);
  const itemListSchema = buildServicesItemListSchema(SERVICES);

  return (
    <div className="bg-[#FFFDFB]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <section className="border-b border-orange-200/70 bg-gradient-to-b from-orange-50/90 to-[#FFFBF5] py-10 sm:py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Services Directory
            </span>
            <h1 className="mt-1.5 font-heading text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Business &amp; Legal Compliance Catalog
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Filter across 10 specialized categories. Every service includes transparent starting fee notes and routes directly to your nearest {BRAND_CONFIG.name} physical service point on WhatsApp.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-orange-200/80 bg-white shadow-sm shadow-orange-100/50">
              <OptimizedImage
                src="/images/services-directory-hero.webp"
                alt="Isometric illustration of legal compliance folders, corporate building, verified shield, and bar chart"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<ServicesGridSkeleton />}>
        <ServicesDirectoryClient />
      </Suspense>
    </div>
  );
}
