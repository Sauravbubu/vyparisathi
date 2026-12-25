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
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-video-poster.jpg"
          className="h-full w-full scale-[1.03] object-cover object-center opacity-55"
        >
          <source src="/videos/hero-compliance.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFF7ED]/90 via-[#FFFBF6]/78 to-[#FFF7ED]/62" />
        <div className="absolute inset-0 bg-gradient-to-b from-orange-100/30 via-transparent to-[#FFFDFB]/92" />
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
            <Play className="h-3 w-3 text-cobalt-600" />
            <span>Play</span>
          </>
        ) : (
          <>
            <Pause className="h-3 w-3 text-cobalt-600" />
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
                <span className="inline-flex items-center gap-1 rounded-full border border-cobalt-200 bg-cobalt-50 px-2.5 py-1 text-[11px] font-semibold text-cobalt-700">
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
              <p className="font-heading text-lg font-bold text-cobalt-600 sm:text-xl">
                {greeting}
              </p>
              <h1 className="mt-1.5 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-5xl">
                Aap business badhaiye.{" "}
                <span className="text-cobalt-600">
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
                    className="rounded-full border border-orange-200/80 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-xs backdrop-blur-xs transition hover:border-cobalt-300 hover:bg-cobalt-50 hover:text-cobalt-700"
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
                className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-white/90 px-5 py-3 text-sm font-semibold text-navy-900 backdrop-blur-xs transition hover:border-cobalt-600 hover:text-cobalt-700"
              >
                <Sparkles className="h-4 w-4 text-cobalt-600" />
                Check Company Name
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Phygital Trust Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-orange-200/90 bg-white/95 shadow-xl shadow-orange-900/10 backdrop-blur-md">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-orange-50">
                <img
                  src="/images/hero-phygital-office.jpg"
                  alt="Indian Chartered Accountant advising an entrepreneur at a modern local service point"
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-navy-950/10 to-transparent" />
                <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-navy-950/55 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Digital Speed · Local Office Trust
                </span>
              </div>

              <div className="p-6">
              <div className="flex items-center justify-between border-b border-orange-100 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-cobalt-600">
                    Your Matched Service Point
                  </p>
                  <h2 className="mt-0.5 font-heading text-lg font-bold text-navy-900">
                    {matchedBranch.name}
                  </h2>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cobalt-50 text-cobalt-600">
                  <Building2 className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-start gap-2.5 text-slate-600">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-semibold text-navy-900">
                      {isLocalized ? `${city}, ${stateName}` : "Pan-India Desk (Bhubaneswar HQ)"}
                    </p>
                    <p className="text-xs text-slate-500">{matchedBranch.address}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Languages
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-navy-900">
                      {matchedBranch.languages.slice(0, 3).join(", ")}
                    </p>
                  </div>
                  <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Network Reach
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-navy-900">
                      {TOTAL_STATES_COVERED}+ States Active
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 pt-1 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    No upfront payment gateway — exact quote first
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    Dedicated local relationship manager
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                    Aadhaar masked &amp; DPDP Act 2023 aligned
                  </li>
                </ul>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  Chat with {matchedBranch.city} Center
                </a>
                <Link
                  href="/locations"
                  className="inline-flex w-full items-center justify-center gap-1 rounded-xl px-4 py-1.5 text-xs font-semibold text-cobalt-600 hover:bg-cobalt-50"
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
