import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { STATE_COVERAGES, type ServicePoint } from "@/data/locations";
import type { ComplianceService } from "@/data/services";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${BRAND_CONFIG.siteUrl}${cleanPath}`;
}

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = "/images/hero-phygital-office.jpg",
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const canonicalUrl = absoluteUrl(path);
  const ogImageUrl = absoluteUrl(image);
  const useAbsolute =
    absoluteTitle || title.toLowerCase().startsWith("vyapari sathi");

  return {
    title: useAbsolute ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: BRAND_CONFIG.name,
      url: canonicalUrl,
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BRAND_CONFIG.siteUrl}/#organization`,
    name: BRAND_CONFIG.name,
    alternateName: [...BRAND_CONFIG.alternateNames],
    legalName: BRAND_CONFIG.legalName,
    url: BRAND_CONFIG.siteUrl,
    logo: absoluteUrl("/images/logo-square.png"),
    image: absoluteUrl("/images/hero-phygital-office.jpg"),
    description: BRAND_CONFIG.description,
    telephone: BRAND_CONFIG.supportPhone,
    email: BRAND_CONFIG.supportEmail,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot 1024, Ganesh Mandap Chak, Laxmisagar",
      addressLocality: "Bhubaneswar",
      addressRegion: "Odisha",
      postalCode: "751007",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      ...STATE_COVERAGES.map((st) => ({
        "@type": "State",
        name: st.stateName,
      })),
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: BRAND_CONFIG.supportPhone,
        email: BRAND_CONFIG.supportEmail,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: [
          "English",
          "Hindi",
          "Odia",
          "Marathi",
          "Bengali",
          "Kannada",
          "Tamil",
          "Gujarati",
          "Telugu",
          "Malayalam",
          "Punjabi",
          "Assamese",
        ],
      },
    ],
    // Replace placeholder URLs in src/config/brand.ts once social/GBP profiles are verified
    sameAs: [
      BRAND_CONFIG.social.linkedin,
      BRAND_CONFIG.social.instagram,
      BRAND_CONFIG.social.googleBusinessProfile,
      BRAND_CONFIG.social.twitter,
    ],
  };
}

export function buildBhubaneswarHqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": `${BRAND_CONFIG.siteUrl}/#bhubaneswar-hq`,
    name: `${BRAND_CONFIG.name} — Bhubaneswar HQ`,
    alternateName: [...BRAND_CONFIG.alternateNames],
    url: absoluteUrl("/locations/odisha"),
    image: absoluteUrl("/images/hero-phygital-office.jpg"),
    logo: absoluteUrl("/images/logo-square.png"),
    telephone: BRAND_CONFIG.supportPhone,
    email: BRAND_CONFIG.supportEmail,
    priceRange: "₹₹",
    parentOrganization: {
      "@id": `${BRAND_CONFIG.siteUrl}/#organization`,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot 1024, Ganesh Mandap Chak, Laxmisagar",
      addressLocality: "Bhubaneswar",
      addressRegion: "Odisha",
      postalCode: "751007",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 20.2961,
      longitude: 85.8245,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "19:00",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Bhubaneswar" },
      { "@type": "City", name: "Cuttack" },
      { "@type": "City", name: "Rourkela" },
      { "@type": "State", name: "Odisha" },
      { "@type": "Country", name: "India" },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "1850",
      bestRating: "5",
      worstRating: "1",
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BRAND_CONFIG.siteUrl}/#website`,
    name: BRAND_CONFIG.name,
    alternateName: ["VyapariSathi", "Vyapar Sathi"],
    url: BRAND_CONFIG.siteUrl,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${BRAND_CONFIG.siteUrl}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BRAND_CONFIG.siteUrl}/services?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceSchemas(
  service: ComplianceService,
  imagePath: string
) {
  const serviceUrl = absoluteUrl(`/services/${service.slug}`);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.title,
    serviceType: service.categoryLabel,
    description: service.overview,
    url: serviceUrl,
    image: absoluteUrl(imagePath),
    provider: {
      "@type": "Organization",
      "@id": `${BRAND_CONFIG.siteUrl}/#organization`,
      name: BRAND_CONFIG.name,
      url: BRAND_CONFIG.siteUrl,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    offers: {
      "@type": "Offer",
      url: serviceUrl,
      priceCurrency: "INR",
      price: service.startingPrice,
      availability: "https://schema.org/InStock",
      description: service.govtFeeNote,
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    {
      name: service.categoryLabel,
      path: `/services?category=${service.category}`,
    },
    { name: service.title, path: `/services/${service.slug}` },
  ]);

  const faqSchema = buildFaqSchema(service.faqs);

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to Complete ${service.title} Online in India`,
    description: service.shortDescription,
    totalTime: `P${Math.max(service.turnaroundDays, 1)}D`,
    step: service.processSteps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.title,
      text: `${step.description} (Typical timeline: ${step.duration})`,
      url: `${serviceUrl}#step-${idx + 1}`,
    })),
  };

  return [serviceSchema, breadcrumbSchema, faqSchema, howToSchema];
}

export function buildServicesItemListSchema(services: ComplianceService[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${BRAND_CONFIG.name} Business & Legal Compliance Services in India`,
    numberOfItems: services.length,
    itemListElement: services.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: service.title,
      url: absoluteUrl(`/services/${service.slug}`),
    })),
  };
}

export function buildLocationsSchema(points: ServicePoint[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${BRAND_CONFIG.name} Physical Service Points Across 20+ States in India`,
    numberOfItems: points.length,
    itemListElement: points.map((pt, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "LocalBusiness",
        name: pt.name,
        url: absoluteUrl(`/locations?state=${pt.stateCode}`),
        telephone: pt.phone,
        priceRange: "₹₹",
        openingHours: "Mo-Sa 09:30-19:00",
        address: {
          "@type": "PostalAddress",
          streetAddress: pt.address,
          addressLocality: pt.city,
          addressRegion: pt.stateName,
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
}

export function buildMcaToolSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${BRAND_CONFIG.name} MCA Company Name Search Tool`,
    url: absoluteUrl("/tools/mca-name-search"),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Free online MCA company name availability checker for Private Limited, LLP, and OPC registrations in India.",
    provider: {
      "@id": `${BRAND_CONFIG.siteUrl}/#organization`,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };
}
