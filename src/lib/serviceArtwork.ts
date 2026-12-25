import type { ServiceCategoryId } from "@/data/services";

export interface ServiceArtwork {
  src: string;
  alt: string;
  badge: string;
  caption: string;
}

const TAX_ACCOUNTING_ARTWORK: ServiceArtwork = {
  src: "/images/services-directory-hero.webp",
  alt: "Editorial illustration of compliance folders, verified shield, and financial growth charts",
  badge: "Tax & Financial Advisory",
  caption: "CA-supervised filings with accurate ledger reconciliations",
};

const INCORPORATION_ARTWORK: ServiceArtwork = {
  src: "/images/cat-company-incorporation.webp",
  alt: "Architectural illustration of modern glass office towers representing company incorporation",
  badge: "Business Incorporation",
  caption: "MCA-compliant SPICe+ filing with state-specific stamp duty clarity",
};

const LICENSES_IP_ARTWORK: ServiceArtwork = {
  src: "/images/cat-licenses-trademark-iso.webp",
  alt: "Legal-tech illustration of compliance shield, certification medallion, and brand emblem",
  badge: "Licenses, IP & Certification",
  caption: "Government-aligned filings, brand protection, and audit readiness",
};

const DIGITAL_ARTWORK: ServiceArtwork = {
  src: "/images/cat-digital-web-app.webp",
  alt: "SaaS illustration of a web browser, mobile app frame, and connected globe",
  badge: "Digital Growth & Presence",
  caption: "Launch your business online with fast domains, websites, and apps",
};

export function getServiceArtwork(
  category: Exclude<ServiceCategoryId, "all">
): ServiceArtwork {
  switch (category) {
    case "gst-services":
    case "income-tax-tds":
    case "accounting":
    case "financial-consulting":
      return TAX_ACCOUNTING_ARTWORK;
    case "company-registration":
      return INCORPORATION_ARTWORK;
    case "digital-web-app":
      return DIGITAL_ARTWORK;
    case "licenses-registrations":
    case "trademark":
    case "iso":
    case "others":
    default:
      return LICENSES_IP_ARTWORK;
  }
}
