"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { TOTAL_STATES_COVERED } from "@/data/locations";
import { useLocation } from "@/context/LocationContext";
import { useLeadModal } from "@/context/LeadModalContext";
import { PredictiveSearchBar } from "@/components/search/PredictiveSearchBar";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { buildBranchDirectWhatsAppUrl } from "@/lib/whatsapp";

export function GeoHero() {
  const {
    greeting,
    stateName,
    city,
    pincode,
    matchedBranch,
    activeCentersCount,
    isLocalized,
    languageLabel,
  } = useLocation();
  const { openLeadModal } = useLeadModal();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      setIsPaused(true);
      return;
    }
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  const toggleVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = true;
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  const trustBadgeText = isLocalized
    ? `${activeCentersCount} Physical Service ${
        activeCentersCount === 1 ? "Point" : "Points"
      } Active in ${stateName}`
    : `${activeCentersCount}+ Physical Service Points Across ${TOTAL_STATES_COVERED}+ States`;

  const directWaUrl = buildBranchDirectWhatsAppUrl(matchedBranch, pincode);

  return (
    <section className="relative overflow-hidden border-b border-orange-200/70 bg-[#FFF7ED]">
      {/* Full-bleed muted ambient compliance video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <OptimizedImage
          src="/images/hero-video-poster.webp"
          alt="Business contract signing workspace"
          fill
          priority
          sizes="100vw"
          className="scale-[1.03] object-cover object-center opacity-50"
        />
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-video-poster.webp"
          className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-center opacity-55"
        >
          <source src="/videos/hero-compliance.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_80%_at_30%_45%,rgba(255,247,237,0.94)_0%,rgba(255,251,247,0.80)_58%,rgba(255,245,235,0.68)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-100/25 via-transparent to-surface-canvas/95" />
      </div>

      {/* Subtle ambient video toggle */}
      <button
        type="button"
        onClick={toggleVideoPlayback}
        aria-label={isPaused ? "Play background video" : "Pause background video"}
        className="hidden sm:inline-flex absolute bottom-4 right-4 z-20 items-center gap-1.5 rounded-full border border-orange-200/80 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-navy-900 backdrop-blur-md shadow-xs transition hover:bg-white"
      >
        {isPaused ? (
          <>
            <Play className="h-3 w-3 text-brand-600" />
            <span>Play</span>
          </>
        ) : (
          <>
            <Pause className="h-3 w-3 text-brand-600" />
            <span>Pause</span>
          </>
        )}
      </button>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Column */}
          <div className="lg:col-span-7">
            {/* Local Greeting + Active Center Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                {trustBadgeText}
              </span>
              {isLocalized ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
                  <MapPin className="h-3 w-3" />
                  {languageLabel} Support Available
                </span>
              ) : null}
            </motion.div>

            {/* Dynamic Local Language Greeting */}
            <motion.div
              key={greeting}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-5"
            >
              <p className="font-heading text-lg font-bold text-brand-600 sm:text-xl">
                {greeting}
              </p>
              <h1 className="mt-1.5 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-5xl">
                Aap business badhaiye.{" "}
                <span className="text-brand-600">
                  Paperwork hamare saath chhodiye.
                </span>
              </h1>
            </motion.div>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {isLocalized
                ? `Registration, GST, ITR, FSSAI, or Trademark — fast online filing backed by trusted local offices in ${stateName} and 20+ Indian states.`
                : "Registration, GST, ITR, FSSAI, or Trademark — fast online filing backed by trusted local offices in 20+ Indian states."}
            </p>

            {/* Predictive Services Search Bar */}
            <div className="mt-7 max-w-2xl">
              <PredictiveSearchBar size="lg" />
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-500">
                  Popular:
                </span>
                {BRAND_CONFIG.popularSearchTags.map((tag) => (
                  <Link
                    key={tag.label}
                    href={`/services?q=${encodeURIComponent(tag.query)}`}
                    className="rounded-full border border-orange-200/80 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-xs backdrop-blur-xs transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                  >
                    {tag.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Secondary action row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  openLeadModal({ serviceName: "Free Business Compliance Consultation" })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Start on WhatsApp
              </button>
              <Link
                href="/tools/mca-name-search"
                className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-white/90 px-5 py-3 text-sm font-semibold text-navy-900 backdrop-blur-xs transition hover:border-brand-600 hover:text-brand-700"
              >
                <Sparkles className="h-4 w-4 text-brand-600" />
                Check Company Name
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Code-Rendered Phygital Proof & Deliverable Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white/95 shadow-[var(--shadow-elevated)] backdrop-blur-md">
              {/* High-contrast Navy Local Desk Verification Header */}
              <div className="bg-navy-900 px-5 py-4 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    WhatsApp Advisor Online
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified Desk
                  </span>
                </div>
                <div className="mt-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate font-heading text-lg font-extrabold text-white">
                      {matchedBranch.name}
                    </h2>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-300">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-400" />
                      <span className="truncate">
                        {isLocalized
                          ? `${city}, ${stateName}`
                          : "Laxmisagar, Bhubaneswar HQ"}
                      </span>
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-brand-300">
                    <Building2 className="h-5 w-5" />
                  </span>
                </div>
              </div>

              <div className="p-5">
                {/* Retina-Crisp Mini Official Deliverables Preview */}
                <div>
                  <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Official Deliverables You Get
                  </p>
                  <div className="space-y-2">
                    {[
                      {
                        title: "GSTIN (Form REG-06)",
                        sub: "State Code 21 / Pan-India",
                        badge: "Verified",
                      },
                      {
                        title: "MCA Incorporation (CIN)",
                        sub: "SPICe+ · COI + PAN + TAN",
                        badge: "ROC Ready",
                      },
                      {
                        title: "Trademark (Form TM-A)",
                        sub: "™ Symbol in 24–48 Hrs",
                        badge: "IP India",
                      },
                    ].map((row) => (
                      <div
                        key={row.title}
                        className="flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-surface-canvas px-3.5 py-2.5"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-wa-600" />
                          <div className="min-w-0">
                            <p className="truncate font-heading text-xs font-bold text-navy-900">
                              {row.title}
                            </p>
                            <p className="truncate text-[11px] text-slate-500">
                              {row.sub}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700">
                          {row.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Local Trust Strip */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-border-subtle bg-surface-tinted p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Languages
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-navy-900">
                      {matchedBranch.languages.slice(0, 3).join(", ")}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border-subtle bg-surface-tinted p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Network Reach
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-navy-900">
                      {TOTAL_STATES_COVERED}+ States Active
                    </p>
                  </div>
                </div>

                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-wa-600" />
                  No upfront payment gateway · Aadhaar masked (DPDP aligned)
                </p>

                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-wa-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-wa-700"
                  >
                    <MessageCircle className="h-4 w-4 text-white" />
                    Chat with {matchedBranch.city} Center
                  </a>
                  <Link
                    href="/locations"
                    className="inline-flex w-full items-center justify-center gap-1 rounded-xl px-4 py-1.5 text-xs font-semibold text-brand-600 hover:bg-brand-50"
                  >
                    Explore all {TOTAL_STATES_COVERED}+ state service points
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
