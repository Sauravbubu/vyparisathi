"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Lock,
  MapPin,
  MessageCircle,
  Pencil,
  ShieldCheck,
  Smartphone,
  Sparkles,
  User,
} from "lucide-react";
import { useLocation } from "@/context/LocationContext";
import { findNearestServicePoint } from "@/services/locationService";
import {
  formatAadhaar,
  getAadhaarLast4,
  isValidAadhaar,
  isValidIndianMobile,
  isValidPincode,
  maskAadhaar,
  sanitizeDigits,
  cn,
} from "@/lib/utils";
import {
  buildLeadWhatsAppMessage,
  buildWhatsAppUrl,
  openWhatsAppRedirect,
} from "@/lib/whatsapp";

export interface LeadCaptureFormProps {
  serviceName: string;
  proposedCompanyName?: string;
  onDirtyChange?: (dirty: boolean) => void;
  onSubmitted?: (whatsappUrl: string) => void;
  onClearProposedName?: () => void;
  compact?: boolean;
}

export function LeadCaptureForm({
  serviceName,
  proposedCompanyName,
  onDirtyChange,
  onSubmitted,
  onClearProposedName,
  compact = false,
}: LeadCaptureFormProps) {
  const { pincode: ctxPincode, setByPincode } = useLocation();

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [pincode, setPincode] = useState(ctxPincode || "");
  const [aadhaarDigits, setAadhaarDigits] = useState("");
  const [aadhaarFocused, setAadhaarFocused] = useState(false);

  const [formError, setFormError] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!pincode && ctxPincode && isValidPincode(ctxPincode)) {
      setPincode(ctxPincode);
    }
  }, [ctxPincode, pincode]);

  const matchedBranch = useMemo(() => {
    if (pincode.length === 6 && isValidPincode(pincode)) {
      return findNearestServicePoint(pincode);
    }
    return null;
  }, [pincode]);

  useEffect(() => {
    const dirty =
      fullName.trim().length > 0 ||
      mobile.length > 0 ||
      aadhaarDigits.length > 0 ||
      (pincode.length > 0 && pincode !== ctxPincode);
    onDirtyChange?.(dirty && !whatsappUrl);
  }, [fullName, mobile, aadhaarDigits, pincode, ctxPincode, whatsappUrl, onDirtyChange]);

  const handlePincodeChange = (val: string) => {
    const clean = sanitizeDigits(val, 6);
    setPincode(clean);
    setFormError(null);
    if (clean.length === 6 && isValidPincode(clean)) {
      setByPincode(clean);
    }
  };

  const handleAadhaarChange = (val: string) => {
    const clean = sanitizeDigits(val, 12);
    setAadhaarDigits(clean);
    setFormError(null);
  };

  const aadhaarDisplayValue = useMemo(() => {
    if (aadhaarFocused && aadhaarDigits.length < 12) {
      return formatAadhaar(aadhaarDigits);
    }
    if (aadhaarDigits.length === 12) {
      return aadhaarFocused
        ? formatAadhaar(aadhaarDigits)
        : maskAadhaar(aadhaarDigits);
    }
    return aadhaarDigits.length > 0 ? maskAadhaar(aadhaarDigits) : "";
  }, [aadhaarDigits, aadhaarFocused]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (fullName.trim().length < 2) {
      setFormError("Please enter your full name.");
      return;
    }

    if (!isValidIndianMobile(mobile)) {
      setFormError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!isValidPincode(pincode)) {
      setFormError("Please enter a valid 6-digit Indian pincode.");
      return;
    }

    if (aadhaarDigits.length > 0 && !isValidAadhaar(aadhaarDigits)) {
      setFormError(
        "Please enter all 12 digits of Aadhaar, or leave it blank."
      );
      return;
    }

    const branch = findNearestServicePoint(pincode);
    setByPincode(pincode);

    const message = buildLeadWhatsAppMessage({
      serviceName,
      fullName: fullName.trim(),
      mobile,
      pincode,
      branchCity: branch.city,
      branchState: branch.stateName,
      aadhaarLast4:
        aadhaarDigits.length === 12 ? getAadhaarLast4(aadhaarDigits) : undefined,
      proposedCompanyName,
    });

    const url = buildWhatsAppUrl(branch.whatsappNumber, message);
    setWhatsappUrl(url);
    onSubmitted?.(url);

    // Open synchronously inside the form submit event so browsers don't block it
    openWhatsAppRedirect(url);
  };

  if (whatsappUrl && matchedBranch) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
          <MessageCircle className="h-7 w-7" />
        </div>
        <h3 className="font-heading text-xl font-bold text-navy-900">
          Redirecting you to WhatsApp...
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          All your details are ready for{" "}
          <span className="font-semibold text-navy-900">
            {matchedBranch.name}
          </span>{" "}
          ({matchedBranch.city}, {matchedBranch.stateName}). Tap the button
          below if WhatsApp did not open automatically.
        </p>

        <div className="mt-4 space-y-1 rounded-xl border border-emerald-200/80 bg-white p-3.5 text-left text-xs text-slate-600">
          <p>
            <span className="font-semibold text-navy-900">Service:</span>{" "}
            {serviceName}
          </p>
          <p>
            <span className="font-semibold text-navy-900">Name:</span>{" "}
            {fullName.trim()}
          </p>
          <p>
            <span className="font-semibold text-navy-900">Mobile:</span> +91{" "}
            {mobile}
          </p>
          <p>
            <span className="font-semibold text-navy-900">Pincode:</span>{" "}
            {pincode} ({matchedBranch.city})
          </p>
          {aadhaarDigits.length === 12 ? (
            <p>
              <span className="font-semibold text-navy-900">
                Aadhaar (Masked):
              </span>{" "}
              XXXX-XXXX-{getAadhaarLast4(aadhaarDigits)}
            </p>
          ) : null}
          {proposedCompanyName ? (
            <p>
              <span className="font-semibold text-navy-900">
                Proposed Name:
              </span>{" "}
              {proposedCompanyName}
            </p>
          ) : null}
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            Open WhatsApp Now
            <ExternalLink className="h-3.5 w-3.5 opacity-80" />
          </a>
          <button
            type="button"
            onClick={() => setWhatsappUrl(null)}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600 hover:text-navy-900"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("space-y-4", compact && "space-y-3.5")}
      noValidate
    >
      {proposedCompanyName ? (
        <div className="flex items-start justify-between gap-2 rounded-xl border border-cobalt-200 bg-cobalt-50 px-3.5 py-2.5 text-xs">
          <div className="flex items-start gap-2">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600" />
            <div>
              <p className="font-semibold text-cobalt-900">
                Proposed Company Name
              </p>
              <p className="font-medium text-cobalt-700">
                {proposedCompanyName}
              </p>
            </div>
          </div>
          {onClearProposedName ? (
            <button
              type="button"
              onClick={onClearProposedName}
              className="text-[11px] font-semibold text-cobalt-700 underline hover:text-cobalt-900"
            >
              Remove
            </button>
          ) : null}
        </div>
      ) : null}

      {/* Field 1: Full Name */}
      <div>
        <label
          htmlFor={`lead-name-${compact ? "c" : "m"}`}
          className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-900"
        >
          <User className="h-3.5 w-3.5 text-slate-500" />
          1. Full Name *
        </label>
        <input
          id={`lead-name-${compact ? "c" : "m"}`}
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            setFormError(null);
          }}
          className="w-full rounded-xl border border-orange-200/90 bg-white px-3.5 py-2.5 text-sm font-medium text-navy-900 placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/15"
        />
      </div>

      {/* Field 2: Mobile Number */}
      <div>
        <label
          htmlFor={`lead-mobile-${compact ? "c" : "m"}`}
          className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-900"
        >
          <Smartphone className="h-3.5 w-3.5 text-slate-500" />
          2. Mobile Number (10 digits) *
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-500">
            +91
          </span>
          <input
            id={`lead-mobile-${compact ? "c" : "m"}`}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="9876543210"
            value={mobile}
            onChange={(e) => {
              setMobile(sanitizeDigits(e.target.value, 10));
              setFormError(null);
            }}
            className="w-full rounded-xl border border-orange-200/90 bg-white py-2.5 pl-11 pr-3 text-sm font-medium text-navy-900 placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/15"
          />
        </div>
      </div>

      {/* Field 3: Current Pincode */}
      <div>
        <label
          htmlFor={`lead-pincode-${compact ? "c" : "m"}`}
          className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-900"
        >
          <MapPin className="h-3.5 w-3.5 text-slate-500" />
          3. Current Pincode (6 digits) *
        </label>
        <input
          id={`lead-pincode-${compact ? "c" : "m"}`}
          type="text"
          inputMode="numeric"
          placeholder="e.g., 751007, 400051, 560038"
          value={pincode}
          onChange={(e) => handlePincodeChange(e.target.value)}
          className="w-full rounded-xl border border-orange-200/90 bg-white px-3.5 py-2.5 text-sm font-medium tracking-wider text-navy-900 placeholder:tracking-normal placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/15"
        />

        {matchedBranch ? (
          <div className="mt-2 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <span>
              Matched with our{" "}
              <strong className="font-semibold text-emerald-950">
                {matchedBranch.city}, {matchedBranch.stateName}
              </strong>{" "}
              Service Point.
            </span>
          </div>
        ) : pincode.length > 0 && pincode.length < 6 ? (
          <p className="mt-1 text-[11px] text-slate-500">
            Enter all 6 digits to match your nearest local office.
          </p>
        ) : null}
      </div>

      {/* Field 4: Optional Masked Aadhaar */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor={`lead-aadhaar-${compact ? "c" : "m"}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-slate-500" />
            4. Aadhaar Number{" "}
            <span className="font-normal text-slate-400">(Optional)</span>
          </label>
          {aadhaarDigits.length === 12 ? (
            <button
              type="button"
              onClick={() => setAadhaarFocused((prev) => !prev)}
              className="text-[11px] font-semibold text-cobalt-600 hover:text-cobalt-800"
            >
              {aadhaarFocused ? "Mask" : "Edit"}
            </button>
          ) : null}
        </div>
        <div className="relative">
          <input
            id={`lead-aadhaar-${compact ? "c" : "m"}`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="XXXX XXXX XXXX"
            value={aadhaarDisplayValue}
            onFocus={() => setAadhaarFocused(true)}
            onBlur={() => setAadhaarFocused(false)}
            onChange={(e) => handleAadhaarChange(e.target.value)}
            className="w-full rounded-xl border border-orange-200/90 bg-white px-3.5 py-2.5 pr-9 font-mono text-sm font-medium tracking-[0.12em] text-navy-900 placeholder:font-sans placeholder:tracking-normal placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/15"
          />
          <Lock className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-600" />
        </div>
        <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-500">
          <Lock className="h-3 w-3 shrink-0 text-emerald-600" />
          Used only for KYC readiness. Masked &amp; only last 4 digits shared.
        </p>
      </div>

      {formError ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
          {formError}
        </div>
      ) : null}

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
      >
        <MessageCircle className="h-4 w-4" />
        Send Details on WhatsApp
      </button>

      <p className="text-center text-[11px] text-slate-500">
        Instantly opens WhatsApp with all your filled details pre-typed.
      </p>
    </form>
  );
}
