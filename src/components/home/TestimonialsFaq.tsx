"use client";

import React, { useState } from "react";
import { ChevronDown, MapPin, Star } from "lucide-react";
import { GENERAL_FAQS, TESTIMONIALS } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function TestimonialsFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="border-t border-orange-200/60 bg-orange-50/70 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Testimonials */}
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-cobalt-600">
            Client Stories Across India
          </span>
          <h2 className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Trusted by Founders, Traders &amp; MSMEs
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-2xl border border-orange-200/70 bg-white p-5 shadow-xs shadow-orange-100/50"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="rounded-full bg-cobalt-50 px-2.5 py-0.5 text-[10px] font-semibold text-cobalt-700">
                  {item.service}
                </span>
              </div>
              <p className="mt-3.5 flex-1 text-sm leading-relaxed text-slate-700">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-orange-100 pt-3">
                <div>
                  <p className="text-sm font-bold text-navy-900">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.role}, {item.company}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <MapPin className="h-3 w-3" />
                  {item.city}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* General FAQs */}
        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-xs font-bold uppercase tracking-wider text-cobalt-600">
              Frequently Asked Questions
            </span>
            <h2 className="mt-1.5 font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
              Clear Answers Before You Start
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Learn how our WhatsApp-first, 20+ state phygital model keeps pricing transparent and your KYC data safe.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {GENERAL_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-orange-200/70 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-heading text-sm font-bold text-navy-900 sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-slate-400 transition-transform",
                        isOpen && "rotate-180 text-cobalt-600"
                      )}
                    />
                  </button>
                  {isOpen ? (
                    <div className="border-t border-orange-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
