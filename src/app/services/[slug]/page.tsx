import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRAND_CONFIG } from "@/config/brand";
import {
  SERVICES,
  getRelatedServices,
  getServiceBySlug,
} from "@/data/services";
import { getServiceArtwork } from "@/lib/serviceArtwork";
import { buildPageMetadata, buildServiceSchemas } from "@/lib/seo";
import { ServiceDetailClient } from "@/components/services/ServiceDetailClient";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  const artwork = getServiceArtwork(service.category);
  const formattedPrice = service.startingPrice.toLocaleString("en-IN");

  return buildPageMetadata({
    title: `${service.title} Online in India — Fees, Documents & Process`,
    description: `Apply for ${service.title} online with ${BRAND_CONFIG.name} starting at ₹${formattedPrice} (${service.estimatedTimeline}). ${service.shortDescription} Backed by 20+ Indian state service points.`,
    path: `/services/${service.slug}`,
    keywords: [
      ...service.keywords,
      service.title,
      `${service.title} online India`,
      `${service.title} fees`,
      `${service.title} documents required`,
      `${BRAND_CONFIG.name} ${service.title}`,
      BRAND_CONFIG.name,
    ],
    image: artwork.src,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service, 3);
  const artwork = getServiceArtwork(service.category);
  const schemas = buildServiceSchemas(service, artwork.src);

  return (
    <>
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ServiceDetailClient service={service} relatedServices={relatedServices} />
    </>
  );
}
