"use client";

import React from "react";
import Link from "next/link";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { SERVICE_CATEGORIES } from "@/data/services";
import { TOTAL_SERVICE_POINTS, TOTAL_STATES_COVERED } from "@/data/locations";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useLocation } from "@/context/LocationContext";
import { buildBranchDirectWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const { matchedBranch, pincode } = useLocation();
  const waUrl = buildBranchDirectWhatsAppUrl(matchedBranch, pincode);
  const categories = SERVICE_CATEGORIES.filter((c) => c.id !== "all");

  return (
    <footer className="border-t-2 border-cobalt-500/70 bg-navy-900 text-slate-300 pb-20 md:pb-0">
      {/* Top trust strip */}
      <div className="border-b border-navy-800 bg-navy-950/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600/15 text-emerald-400">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="font-heading text-sm font-bold text-white sm:text-base">
                {BRAND_CONFIG.usp}
              </p>
              <p className="text-xs text-slate-400">
                {TOTAL_SERVICE_POINTS}+ local walk-in &amp; WhatsApp desks across {TOTAL_STATES_COVERED} states — Digital Speed + Physical Trust.
              </p>
            </div>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Support Desk
          </a>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" />
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              {BRAND_CONFIG.description}
            </p>
            <div className="space-y-2 pt-1 text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cobalt-400" />
                <span>HQ: {BRAND_CONFIG.hqAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-cobalt-400" />
                <a href={`tel:${BRAND_CONFIG.supportPhone}`} className="hover:text-white">
                  {BRAND_CONFIG.supportPhone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-cobalt-400" />
                <a href={`mailto:${BRAND_CONFIG.supportEmail}`} className="hover:text-white">
                  {BRAND_CONFIG.supportEmail}
                </a>
              </p>
            </div>
          </div>

          {/* Service Categories Column 1 */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
              Compliance Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/services?category=${cat.id}`}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Categories Column 2 */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
              Licenses, IP &amp; Digital
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.slice(5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/services?category=${cat.id}`}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Tools Column */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
              Platform &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/tools/mca-name-search" className="text-slate-400 hover:text-white">
                  MCA Name Search
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-slate-400 hover:text-white">
                  20+ State Centers
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-slate-400 hover:text-white">
                  Privacy Policy (DPDP)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-400 hover:text-white">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Highlights row */}
        <div className="mt-10 border-t border-navy-800 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} {BRAND_CONFIG.legalName}</span>
            <span className="hidden sm:inline text-navy-700">|</span>
            <span>vyaparisathi.com &amp; vyaparisathi.in</span>
            <span className="hidden sm:inline text-navy-700">|</span>
            <span>CIN: {BRAND_CONFIG.cinPlaceholder}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
            <ShieldCheck className="h-4 w-4" />
            <span>Aadhaar Masked · DPDP Act 2023 Aligned</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
