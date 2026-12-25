"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqEntry } from "@/lib/seo";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  faqs: FaqEntry[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-orange-200/70 bg-white"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-heading text-sm font-bold text-navy-900 sm:text-base">
                {faq.question}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-slate-400 transition-transform",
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
  );
}
