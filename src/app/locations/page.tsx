import React, { Suspense } from "react";
import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import {
  SERVICE_POINTS,
  TOTAL_SERVICE_POINTS,
  TOTAL_STATES_COVERED,
} from "@/data/locations";
import {
  buildBreadcrumbSchema,
  buildLocationsSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { LocationsExplorerClient } from "@/components/locations/LocationsExplorerClient";
import { LocationsGridSkeleton } from "@/components/ui/Skeleton";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export const metadata: Metadata = buildPageMetadata({
  title: `${BRAND_CONFIG.name} Service Points Across 20+ States in India — Pincode Locator`,
  description: `Locate ${TOTAL_SERVICE_POINTS}+ ${BRAND_CONFIG.name} physical service points across ${TOTAL_STATES_COVERED} Indian states by 6-digit pincode for GST, ITR, company registration, and compliance on WhatsApp.`,
  path: "/locations",
  keywords: [
    "Vyapari Sathi locations",
    "Vyapari Sathi service centers",
    "GST registration office near me",
    "CA office near me India",
    "company registration centers 20 states India",
  ],
  image: "/images/india-phygital-network.jpg",
});

export default function LocationsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "20+ State Centers", path: "/locations" },
  ]);
  const locationsSchema = buildLocationsSchema(SERVICE_POINTS);

  return (
    <div className="min-h-[70vh] bg-[#FFF8F1]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationsSchema) }}
      />
      <section className="border-b border-orange-200/70 bg-gradient-to-b from-orange-50/90 to-[#FFFDFB] py-10 sm:py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
              <MapPin className="h-3.5 w-3.5" />
              {TOTAL_STATES_COVERED}+ States · {TOTAL_SERVICE_POINTS}+ Physical Hubs
            </span>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Find Your Nearest {BRAND_CONFIG.name} Local Service Point
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Enter your 6-digit Indian pincode or select your state to locate the closest office you can call, message on WhatsApp, or visit in person.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-navy-800 bg-navy-900 shadow-md">
              <OptimizedImage
                src="/images/india-phygital-network.webp"
                alt="Visualization of connected local service point hubs across 20+ Indian states"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<LocationsGridSkeleton />}>
        <LocationsExplorerClient />
      </Suspense>
    </div>
  );
}
