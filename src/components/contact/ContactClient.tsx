"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { findNearestServicePoint } from "@/services/locationService";
import { useLocation } from "@/context/LocationContext";
import {
  isValidIndianMobile,
  isValidPincode,
  sanitizeDigits,
} from "@/lib/utils";
import {
  buildBranchDirectWhatsAppUrl,
  buildContactWhatsAppMessage,
  buildWhatsAppUrl,
  openWhatsAppRedirect,
} from "@/lib/whatsapp";

export function ContactClient() {
  const { matchedBranch, pincode: ctxPincode, setByPincode } = useLocation();

  // Pincode finder state
  const [pinLookup, setPinLookup] = useState(ctxPincode || "");
  const nearest =
    pinLookup.length === 6 && isValidPincode(pinLookup)
      ? findNearestServicePoint(pinLookup)
      : matchedBranch;

  // Callback form state
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [topic, setTopic] = useState("GST / Tax Registration");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidIndianMobile(mobile)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    const message = buildContactWhatsAppMessage({
      fullName: name.trim(),
      mobile,
      topic,
      pincode: pinLookup || undefined,
      branchCity: nearest.city,
      branchState: nearest.stateName,
      notes,
    });
    const url = buildWhatsAppUrl(nearest.whatsappNumber, message);
    setWhatsappUrl(url);
    setSubmitted(true);

    // Redirect synchronously inside the submit gesture
    openWhatsAppRedirect(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Nearest Center Finder + HQ info */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-orange-200/80 bg-white p-6 shadow-sm shadow-orange-100/50">
            <h2 className="font-heading text-lg font-bold text-navy-900">
              Pincode Nearest Center Finder
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Enter your 6-digit pincode to instantly connect with your assigned local office.
            </p>
            <div className="mt-4">
              <input
                type="text"
                inputMode="numeric"
                placeholder="Enter 6-digit pincode (e.g., 751007)"
                value={pinLookup}
                onChange={(e) => {
                  const clean = sanitizeDigits(e.target.value, 6);
                  setPinLookup(clean);
                  if (clean.length === 6 && isValidPincode(clean)) {
                    setByPincode(clean);
                  }
                }}
                className="w-full rounded-xl border border-orange-200/90 px-3.5 py-2.5 text-sm font-medium text-navy-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
              />
            </div>

            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                Matched Service Point
              </p>
              <p className="font-heading text-base font-bold text-navy-900">
                {nearest.name}
              </p>
              <p className="text-xs text-slate-700">{nearest.address}</p>
              <p className="text-xs text-slate-600">
                <strong className="text-navy-900">Hours:</strong> {nearest.timings}
              </p>
              <a
                href={buildBranchDirectWhatsAppUrl(nearest, pinLookup || undefined)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Connect on WhatsApp ({nearest.city})
              </a>
            </div>
          </div>

          {/* Corporate HQ card */}
          <div className="rounded-2xl border border-orange-200/50 bg-navy-900 p-6 text-slate-300">
            <h2 className="font-heading text-lg font-bold text-white">
              Corporate Headquarters
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{BRAND_CONFIG.hqAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                <a href={`tel:${BRAND_CONFIG.supportPhone}`} className="hover:text-white">
                  {BRAND_CONFIG.supportPhone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                <a href={`mailto:${BRAND_CONFIG.supportEmail}`} className="hover:text-white">
                  {BRAND_CONFIG.supportEmail}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-brand-400" />
                <span>{BRAND_CONFIG.timings}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Right: Callback Request Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-orange-200/80 bg-white p-6 shadow-sm shadow-orange-100/50 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-navy-900">
              Request a Callback from Our Local Desk
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Prefer a phone call before messaging? Leave your details and our {nearest.city} relationship manager will call you back.
            </p>

            {submitted && whatsappUrl ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <h3 className="mt-3 font-heading text-lg font-bold text-navy-900">
                  Redirecting you to WhatsApp...
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  All your inquiry details are pre-filled for our{" "}
                  <strong>{nearest.city}, {nearest.stateName}</strong> desk. Tap below if WhatsApp didn&apos;t open automatically.
                </p>
                <div className="mx-auto mt-4 max-w-md space-y-1 rounded-xl border border-emerald-200/80 bg-white p-3.5 text-left text-xs text-slate-600">
                  <p><strong className="text-navy-900">Name:</strong> {name.trim()}</p>
                  <p><strong className="text-navy-900">Mobile:</strong> +91 {mobile}</p>
                  <p><strong className="text-navy-900">Service:</strong> {topic}</p>
                  {notes.trim() ? (
                    <p><strong className="text-navy-900">Query:</strong> {notes.trim()}</p>
                  ) : null}
                </div>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Open WhatsApp Now
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setWhatsappUrl(null);
                      setName("");
                      setMobile("");
                      setNotes("");
                    }}
                    className="rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-orange-50"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-navy-900"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-orange-200/90 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-mobile"
                      className="mb-1.5 block text-xs font-semibold text-navy-900"
                    >
                      Mobile Number (10 digits) *
                    </label>
                    <input
                      id="contact-mobile"
                      type="tel"
                      inputMode="numeric"
                      value={mobile}
                      onChange={(e) => setMobile(sanitizeDigits(e.target.value, 10))}
                      placeholder="9876543210"
                      className="w-full rounded-xl border border-orange-200/90 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="mb-1.5 block text-xs font-semibold text-navy-900"
                  >
                    Service Requirement
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-orange-200/90 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
                  >
                    <option>GST / Tax Registration</option>
                    <option>Company / LLP / OPC Incorporation</option>
                    <option>ITR / TDS / Tax Notice</option>
                    <option>Accounting &amp; Virtual Accountant</option>
                    <option>FSSAI / MSME / Trade Licenses</option>
                    <option>Trademark / ISO Certification</option>
                    <option>Website / Domain / Mobile App</option>
                    <option>Other Compliance Query</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="mb-1.5 block text-xs font-semibold text-navy-900"
                  >
                    Brief Query (Optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share any timeline, notice deadline, or business structure question..."
                    className="w-full rounded-xl border border-orange-200/90 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
                  />
                </div>

                {error ? (
                  <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-emerald-700 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Details on WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
