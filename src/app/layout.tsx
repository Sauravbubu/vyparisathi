import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import {
  buildBhubaneswarHqSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
  absoluteUrl,
} from "@/lib/seo";
import { LocationProvider } from "@/context/LocationContext";
import { LeadModalProvider } from "@/context/LeadModalContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { LeadCaptureModal } from "@/components/lead/LeadCaptureModal";
import { QuickSearchModal } from "@/components/layout/QuickSearchModal";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND_CONFIG.siteUrl),
  applicationName: BRAND_CONFIG.name,
  title: {
    default: BRAND_CONFIG.seoTitle,
    template: `%s | ${BRAND_CONFIG.name}`,
  },
  description: BRAND_CONFIG.description,
  keywords: [
    "Vyapari Sathi",
    "VyapariSathi",
    "Vyapar Sathi",
    "vyaparisathi.com",
    "Vyapari Sathi Advisory Services",
    "GST Registration Online India",
    "GST Registration Bhubaneswar",
    "Private Limited Company Registration Odisha",
    "LLP Registration India",
    "ITR Filing Online India",
    "TDS Return Filing",
    "Trademark Registration India",
    "FSSAI Food License",
    "Udyam MSME Registration",
    "ISO 9001 Certification India",
    "MCA Company Name Search",
    "Legal Compliance Services 20 States India",
  ],
  authors: [{ name: BRAND_CONFIG.legalName, url: BRAND_CONFIG.siteUrl }],
  creator: BRAND_CONFIG.name,
  publisher: BRAND_CONFIG.legalName,
  alternates: {
    canonical: `${BRAND_CONFIG.siteUrl}/`,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BRAND_CONFIG.name,
    url: BRAND_CONFIG.siteUrl,
    title: BRAND_CONFIG.seoTitle,
    description: BRAND_CONFIG.description,
    images: [
      {
        url: absoluteUrl("/images/hero-phygital-office.jpg"),
        width: 1200,
        height: 630,
        alt: `${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND_CONFIG.seoTitle,
    description: BRAND_CONFIG.description,
    images: [absoluteUrl("/images/hero-phygital-office.jpg")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = buildOrganizationSchema();
  const websiteSchema = buildWebsiteSchema();
  const bhubaneswarHqSchema = buildBhubaneswarHqSchema();

  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Outfit:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(bhubaneswarHqSchema),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#FFFBF7] text-navy-900 antialiased">
        <LocationProvider>
          <LeadModalProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <MobileBottomBar />
            <LeadCaptureModal />
            <QuickSearchModal />
          </LeadModalProvider>
        </LocationProvider>
      </body>
    </html>
  );
}
