export interface NavLink {
  label: string;
  href: string;
}

export interface TrustStat {
  value: string;
  label: string;
  sublabel: string;
}

export const BRAND_CONFIG = {
  name: "Vyapari Sathi",
  shortName: "Vyapari Sathi",
  alternateNames: [
    "VyapariSathi",
    "Vyapari Sathi Advisory Services",
    "Vyapar Sathi",
  ],
  legalName: "Vyapari Sathi Advisory Services Pvt. Ltd.",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://vyaparisathi.com").replace(
    /\/+$/,
    ""
  ),
  tagline: "Aap business badhaiye. Paperwork hamare saath chhodiye.",
  seoTitle:
    "Vyapari Sathi — GST Registration, Company Incorporation & Tax Compliance in India",
  usp: "Physical Service Point Presence Across 20+ States in India",
  shortUsp: "20+ States Physical Presence",
  description:
    "Vyapari Sathi (vyaparisathi.com) is India's phygital GST registration, Private Limited company incorporation, ITR filing, Trademark & FSSAI compliance platform across 20+ states.",
  defaultWhatsapp: process.env.NEXT_PUBLIC_DEFAULT_WHATSAPP || "918093556184",
  supportEmail: "help@vyaparisathi.com",
  grievanceEmail: "privacy@vyaparisathi.com",
  supportPhone: "+91 8093556184",
  timings: "Mon – Sat, 9:30 AM – 7:00 PM IST",
  hqAddress:
    "Plot 1024, Ganesh Mandap Chak, Laxmisagar, Bhubaneswar, Odisha 751007",
  foundedYear: 2021,
  cinPlaceholder: "U74999OR2021PTC038192",
  navLinks: [
    { label: "Services", href: "/services" },
    { label: "MCA Name Search", href: "/tools/mca-name-search" },
    { label: "20+ State Centers", href: "/locations" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as NavLink[],
  trustStats: [
    {
      value: "20+",
      label: "Indian States",
      sublabel: "Physical service points",
    },
    {
      value: "35+",
      label: "Local Centers",
      sublabel: "Walk-in & WhatsApp desks",
    },
    {
      value: "18,500+",
      label: "Businesses Served",
      sublabel: "MSMEs, startups & traders",
    },
    {
      value: "4.9/5",
      label: "Client Rating",
      sublabel: "Verified founder feedback",
    },
  ] as TrustStat[],
  popularSearchTags: [
    { label: "GST Reg", query: "GST Registration" },
    { label: "Pvt Ltd", query: "Private Limited" },
    { label: "ITR", query: "ITR Filing" },
    { label: "Trademark", query: "Trademark" },
    { label: "FSSAI", query: "FSSAI" },
    { label: "MSME", query: "Udyam" },
  ],
  // Placeholder official profile URLs — replace with live URLs once created
  social: {
    linkedin: "https://www.linkedin.com/company/vyapari-sathi",
    instagram: "https://www.instagram.com/vyaparisathi",
    googleBusinessProfile: "https://g.page/r/vyapari-sathi-bhubaneswar",
    twitter: "https://x.com/vyaparisathi",
  },
} as const;
