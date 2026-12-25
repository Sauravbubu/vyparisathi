import React from "react";
import {
  FileCheck2,
  Lock,
  MapPin,
  Users,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

const PILLARS = [
  {
    icon: MapPin,
    title: "20+ States Physical Presence",
    description:
      "Never feel stuck with an anonymous call center. Every pincode routes to a real regional service point you can call or visit.",
  },
  {
    icon: Users,
    title: "Dedicated Local Relationship Manager",
    description:
      "Speak in English, Hindi, Odia, Marathi, Bengali, Kannada, Tamil, or Gujarati with a single accountable expert.",
  },
  {
    icon: FileCheck2,
    title: "Transparent Process & Fee Notes",
    description:
      "No forced upfront online payments or surprise add-ons. Your local desk itemizes govt fees and state stamp duties upfront.",
  },
  {
    icon: Lock,
    title: "DPDP-Aligned Data Privacy",
    description:
      "Aadhaar numbers are masked immediately on screen (XXXX XXXX 1234) and never stored in plain text during handoff.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-y border-orange-200/60 bg-navy-900 py-14 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Metrics bar */}
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-navy-800 bg-navy-950/60 p-6 sm:grid-cols-4 sm:gap-6">
          {BRAND_CONFIG.trustStats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-heading text-2xl font-extrabold text-orange-400 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-bold text-white">{stat.label}</p>
              <p className="text-xs text-slate-400">{stat.sublabel}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
              Why Founders Trust Us
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold leading-tight sm:text-4xl">
              Online Convenience. Offline Accountability.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Most Indian compliance platforms are purely online ticket queues. We built a phygital network combining CA/CS precision with neighborhood offices across 20+ states.
            </p>
            <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-navy-800 bg-navy-950 shadow-lg">
              <OptimizedImage
                src="/images/how-it-works-whatsapp.webp"
                alt="3D glassmorphic illustration showing WhatsApp consultation, verification shield, location pin, and local office connection"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-navy-800 bg-navy-800/50 p-5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600/20 text-brand-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
