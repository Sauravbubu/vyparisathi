"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  HelpCircle,
  MapPin,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { useLeadModal } from "@/context/LeadModalContext";
import { useLocation } from "@/context/LocationContext";
import { LeadCaptureForm } from "./LeadCaptureForm";
import { buildDoubtWhatsAppUrl } from "@/lib/whatsapp";

export function LeadCaptureModal() {
  const { isOpen, payload, closeLeadModal } = useLeadModal();
  const { matchedBranch, pincode, city, stateName, isLocalized } = useLocation();

  const [isDirty, setIsDirty] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [showDoubtRecovery, setShowDoubtRecovery] = useState(false);

  // Reset modal transient states whenever opened for a new service
  useEffect(() => {
    if (isOpen) {
      setIsDirty(false);
      setHasSubmitted(false);
      setShowDoubtRecovery(false);
    }
  }, [isOpen, payload?.serviceName, payload?.proposedCompanyName]);

  const attemptClose = useCallback(() => {
    if (isDirty && !hasSubmitted && !showDoubtRecovery) {
      setShowDoubtRecovery(true);
      return;
    }
    setShowDoubtRecovery(false);
    closeLeadModal();
  }, [isDirty, hasSubmitted, showDoubtRecovery, closeLeadModal]);

  // Escape key handling
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        attemptClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, attemptClose]);

  const nearbyLabel = pincode
    ? `${matchedBranch.city} (${pincode})`
    : isLocalized
    ? `${city}, ${stateName}`
    : `${matchedBranch.city}, ${matchedBranch.stateName}`;

  const doubtWaUrl = buildDoubtWhatsAppUrl(matchedBranch, payload?.serviceName);

  return (
    <AnimatePresence>
      {isOpen && payload ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={attemptClose}
            className="absolute inset-0 bg-navy-950/60 backdrop-blur-[2px]"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative z-10 max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-border-subtle bg-white shadow-[var(--shadow-modal)]"
          >
            {showDoubtRecovery ? (
              /* Drop-off / Doubt Recovery Popup */
              <div className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <HelpCircle className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-navy-900">
                  Have any doubts?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Talk directly with our local service point expert near{" "}
                  <span className="font-semibold text-navy-900">{nearbyLabel}</span>
                  —no obligation.
                </p>

                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={doubtWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setShowDoubtRecovery(false);
                      closeLeadModal();
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat with Local Expert on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowDoubtRecovery(false)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-slate-50"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Continue Filling Details
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowDoubtRecovery(false);
                      closeLeadModal();
                    }}
                    className="mt-1 text-xs font-medium text-slate-400 hover:text-slate-600"
                  >
                    Close anyway
                  </button>
                </div>
              </div>
            ) : (
              /* Primary 3-Field Lead Capture View */
              <div>
                <div className="flex items-start justify-between border-b border-orange-100 bg-orange-50/80 px-5 py-4">
                  <div className="pr-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200/70">
                      <MapPin className="h-3 w-3" />
                      Local Center Routing · No Payment
                    </span>
                    <h2
                      id="lead-modal-title"
                      className="mt-2 font-heading text-lg font-bold text-navy-900 leading-snug"
                    >
                      {payload.serviceName}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Fill in your quick details to connect directly on WhatsApp.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={attemptClose}
                    aria-label="Close modal"
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-200/70 hover:text-navy-900"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="p-5">
                  <LeadCaptureForm
                    serviceName={payload.serviceName}
                    proposedCompanyName={payload.proposedCompanyName}
                    onDirtyChange={setIsDirty}
                    onSubmitted={() => setHasSubmitted(true)}
                  />

                  <div className="mt-4 flex items-center justify-center gap-2 border-t border-orange-100 pt-3 text-[11px] text-slate-500">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    DPDP-aligned privacy · Instant local WhatsApp handoff
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
