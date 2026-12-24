"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  Lock,
  MapPin,
  MessageCircle,
  Pencil,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { useLocation } from "@/context/LocationContext";
import { findNearestServicePoint } from "@/services/locationService";
import { DEV_MOCK_OTP, sendOtp, verifyOtp } from "@/services/otpService";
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

  // Field 1: Mobile + OTP
  const [mobile, setMobile] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otpMessage, setOtpMessage] = useState<string | null>(null);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(0);

  // Field 2: Pincode
  const [pincode, setPincode] = useState(ctxPincode || "");

  // Field 3: Aadhaar
  const [aadhaarDigits, setAadhaarDigits] = useState("");
  const [aadhaarFocused, setAadhaarFocused] = useState(false);

  // Form submission & handoff state
  const [formError, setFormError] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const redirectTimerRef = useRef<number | null>(null);

  // Sync context pincode if user hasn't typed their own yet
  useEffect(() => {
    if (!pincode && ctxPincode && isValidPincode(ctxPincode)) {
      setPincode(ctxPincode);
    }
  }, [ctxPincode, pincode]);

  // Resend countdown timer
  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = window.setTimeout(() => setResendTimer((v) => v - 1), 1000);
    return () => window.clearTimeout(t);
  }, [resendTimer]);

  // Clear redirect timer on unmount
  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        window.clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  // Derived branch match immediately when 6 digits entered
  const matchedBranch = useMemo(() => {
    if (pincode.length === 6 && isValidPincode(pincode)) {
      return findNearestServicePoint(pincode);
    }
    return null;
  }, [pincode]);

  // Report dirty state up to modal for drop-off recovery popup
  useEffect(() => {
    const dirty =
      mobile.length > 0 ||
      otpCode.length > 0 ||
      aadhaarDigits.length > 0 ||
      (pincode.length > 0 && pincode !== ctxPincode);
    onDirtyChange?.(dirty && !isConnecting && !whatsappUrl);
  }, [mobile, otpCode, aadhaarDigits, pincode, ctxPincode, isConnecting, whatsappUrl, onDirtyChange]);

  const handleMobileChange = (val: string) => {
    const clean = sanitizeDigits(val, 10);
    setMobile(clean);
    setFormError(null);
    if (otpVerified || otpSent) {
      setOtpVerified(false);
      setOtpSent(false);
      setOtpCode("");
      setOtpMessage(null);
      setOtpError(null);
    }
  };

  const handleSendOtp = async () => {
    setOtpError(null);
    setOtpMessage(null);
    setIsSendingOtp(true);
    try {
      const res = await sendOtp(mobile);
      if (!res.success) {
        setOtpError(res.message);
        return;
      }
      setOtpSent(true);
      setOtpMessage(res.message);
      setResendTimer(res.resendAfterSeconds ?? 30);
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyOtp = async () => {
    setOtpError(null);
    setIsVerifyingOtp(true);
    try {
      const res = await verifyOtp(mobile, otpCode);
      if (!res.verified) {
        setOtpError(res.message);
        return;
      }
      setOtpVerified(true);
      setOtpMessage(res.message);
      setFormError(null);
    } finally {
      setIsVerifyingOtp(false);
    }
  };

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
      return aadhaarFocused ? formatAadhaar(aadhaarDigits) : maskAadhaar(aadhaarDigits);
    }
    return aadhaarDigits.length > 0 ? maskAadhaar(aadhaarDigits) : "";
  }, [aadhaarDigits, aadhaarFocused]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!isValidIndianMobile(mobile)) {
      setFormError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!otpVerified) {
      setFormError(
        otpSent
          ? `Please verify the 6-digit OTP (Demo OTP: ${DEV_MOCK_OTP}).`
          : "Please click 'Send OTP' and verify your mobile number."
      );
      return;
    }

    if (!isValidPincode(pincode)) {
      setFormError("Please enter a valid 6-digit Indian pincode.");
      return;
    }

    if (!isValidAadhaar(aadhaarDigits)) {
      setFormError("Please enter a valid 12-digit Aadhaar number.");
      return;
    }

    const branch = findNearestServicePoint(pincode);
    setByPincode(pincode);

    const message = buildLeadWhatsAppMessage({
      serviceName,
      mobile,
      pincode,
      branchCity: branch.city,
      branchState: branch.stateName,
      aadhaarLast4: getAadhaarLast4(aadhaarDigits),
      proposedCompanyName,
    });

    const url = buildWhatsAppUrl(branch.whatsappNumber, message);
    setWhatsappUrl(url);
    setIsConnecting(true);
    onSubmitted?.(url);

    // 1.5-second confirmation animation before opening WhatsApp
    redirectTimerRef.current = window.setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
    }, 1500);
  };

  if (isConnecting && whatsappUrl && matchedBranch) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
          <MessageCircle className="h-7 w-7 animate-pulse" />
        </div>
        <h3 className="font-heading text-xl font-bold text-navy-900">
          Connecting you to your local expert...
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Assigned to <span className="font-semibold text-navy-900">{matchedBranch.name}</span>{" "}
          ({matchedBranch.city}, {matchedBranch.stateName}). Opening WhatsApp with your
          pre-filled request in a moment.
        </p>

        <div className="mt-4 rounded-xl border border-emerald-200/80 bg-white p-3.5 text-left text-xs text-slate-600 space-y-1">
          <p>
            <span className="font-semibold text-navy-900">Service:</span> {serviceName}
          </p>
          <p>
            <span className="font-semibold text-navy-900">Mobile:</span> +91 {mobile} (Verified)
          </p>
          <p>
            <span className="font-semibold text-navy-900">Pincode:</span> {pincode} ({matchedBranch.city})
          </p>
          <p>
            <span className="font-semibold text-navy-900">Aadhaar (Masked):</span> XXXX-XXXX-{getAadhaarLast4(aadhaarDigits)}
          </p>
          {proposedCompanyName ? (
            <p>
              <span className="font-semibold text-navy-900">Proposed Name:</span> {proposedCompanyName}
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
            onClick={() => {
              if (redirectTimerRef.current) window.clearTimeout(redirectTimerRef.current);
              setIsConnecting(false);
              setWhatsappUrl(null);
            }}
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
    <form onSubmit={handleSubmit} className={cn("space-y-4", compact && "space-y-3.5")} noValidate>
      {proposedCompanyName ? (
        <div className="flex items-start justify-between gap-2 rounded-xl border border-cobalt-200 bg-cobalt-50 px-3.5 py-2.5 text-xs">
          <div className="flex items-start gap-2">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600" />
            <div>
              <p className="font-semibold text-cobalt-900">Proposed Company Name</p>
              <p className="font-medium text-cobalt-700">{proposedCompanyName}</p>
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

      {/* Field 1: Mobile Number + Inline OTP */}
      <div>
        <label
          htmlFor={`lead-mobile-${compact ? "c" : "m"}`}
          className="mb-1.5 flex items-center justify-between text-xs font-semibold text-navy-900"
        >
          <span className="inline-flex items-center gap-1.5">
            <Smartphone className="h-3.5 w-3.5 text-slate-500" />
            1. Mobile Number (10 digits)
          </span>
          {otpVerified ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
              <CheckCircle2 className="h-3 w-3" /> Verified
            </span>
          ) : null}
        </label>

        <div className="flex gap-2">
          <div className="relative flex-1">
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
              disabled={otpVerified}
              onChange={(e) => handleMobileChange(e.target.value)}
              className={cn(
                "w-full rounded-xl border bg-white py-2.5 pl-11 pr-3 text-sm font-medium text-navy-900 placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/15",
                otpVerified
                  ? "border-emerald-300 bg-emerald-50/40 text-emerald-900"
                  : "border-orange-200/90"
              )}
            />
          </div>

          {!otpVerified ? (
            <button
              type="button"
              onClick={handleSendOtp}
              disabled={isSendingOtp || mobile.length !== 10 || resendTimer > 0}
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-navy-900 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
            >
              {isSendingOtp ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : otpSent ? (
                resendTimer > 0 ? `Resend (${resendTimer}s)` : "Resend"
              ) : (
                "Send OTP"
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleMobileChange("")}
              className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Change
            </button>
          )}
        </div>

        {/* Inline OTP input */}
        {otpSent && !otpVerified ? (
          <div className="mt-2.5 rounded-xl border border-cobalt-200 bg-cobalt-50/60 p-3">
            <div className="mb-1.5 flex items-center justify-between text-[11px]">
              <span className="font-semibold text-cobalt-900">Enter 6-digit OTP</span>
              <span className="rounded bg-white px-1.5 py-0.5 font-mono font-semibold text-cobalt-700 border border-cobalt-200">
                Demo OTP: {DEV_MOCK_OTP}
              </span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="123456"
                value={otpCode}
                onChange={(e) => {
                  setOtpCode(sanitizeDigits(e.target.value, 6));
                  setOtpError(null);
                }}
                className="w-full rounded-lg border border-orange-200/90 bg-white px-3 py-2 font-mono text-sm tracking-[0.2em] text-navy-900 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/15"
              />
              <button
                type="button"
                onClick={handleVerifyOtp}
                disabled={isVerifyingOtp || otpCode.length !== 6}
                className="inline-flex shrink-0 items-center justify-center rounded-lg bg-cobalt-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-cobalt-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                {isVerifyingOtp ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  "Verify OTP"
                )}
              </button>
            </div>
          </div>
        ) : null}

        {otpError ? (
          <p className="mt-1 text-xs font-medium text-rose-600">{otpError}</p>
        ) : otpMessage && !otpVerified ? (
          <p className="mt-1 text-xs font-medium text-cobalt-700">{otpMessage}</p>
        ) : null}
      </div>

      {/* Field 2: Current Pincode */}
      <div>
        <label
          htmlFor={`lead-pincode-${compact ? "c" : "m"}`}
          className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-900"
        >
          <MapPin className="h-3.5 w-3.5 text-slate-500" />
          2. Current Pincode (6 digits)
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

      {/* Field 3: Aadhaar Number (Auto-formatted & Masked) */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor={`lead-aadhaar-${compact ? "c" : "m"}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-slate-500" />
            3. Aadhaar Number (12 digits)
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
            className="w-full rounded-xl border border-orange-200/90 bg-white px-3.5 py-2.5 pr-9 font-mono text-sm font-medium tracking-[0.12em] text-navy-900 placeholder:tracking-normal placeholder:font-sans placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/15"
          />
          <Lock className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-600" />
        </div>
        <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-500">
          <Lock className="h-3 w-3 shrink-0 text-emerald-600" />
          Used only for KYC readiness. Masked for your privacy.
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
        Continue to WhatsApp
      </button>

      <p className="text-center text-[11px] text-slate-500">
        No online payment required. Get exact quote &amp; checklist on WhatsApp first.
      </p>
    </form>
  );
}
