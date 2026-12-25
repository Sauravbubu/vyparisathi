"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  X,
} from "lucide-react";
import {
  SERVICE_POINTS,
  STATE_COVERAGES,
  type ServicePoint,
} from "@/data/locations";
import { findNearestServicePoint } from "@/services/locationService";
import { useLocation } from "@/context/LocationContext";
import { cn, isValidPincode, sanitizeDigits } from "@/lib/utils";
import { buildBranchDirectWhatsAppUrl } from "@/lib/whatsapp";

export function LocationsExplorerClient() {
  const searchParams = useSearchParams();
  const { setByPincode, setByState } = useLocation();

  const initialState = searchParams.get("state") || "ALL";
  const validInitialState = STATE_COVERAGES.some(
    (s) => s.stateCode === initialState.toUpperCase()
  )
    ? initialState.toUpperCase()
    : "ALL";

  const [selectedState, setSelectedState] = useState<string>(validInitialState);
  const [citySearch, setCitySearch] = useState("");
  const [pincodeInput, setPincodeInput] = useState("");
  const [matchedPinBranch, setMatchedPinBranch] = useState<ServicePoint | null>(
    null
  );
  const [pinError, setPinError] = useState<string | null>(null);

  // Sync state filter when navigating via /locations?state=...
  useEffect(() => {
    const paramState = searchParams.get("state") || "ALL";
    const nextState = STATE_COVERAGES.some(
      (s) => s.stateCode === paramState.toUpperCase()
    )
      ? paramState.toUpperCase()
      : "ALL";
    setSelectedState(nextState);
  }, [searchParams]);

  const handlePincodeLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setPinError(null);
    const clean = sanitizeDigits(pincodeInput, 6);
    if (!isValidPincode(clean)) {
      setPinError("Please enter a valid 6-digit Indian pincode.");
      setMatchedPinBranch(null);
      return;
    }
    const found = findNearestServicePoint(clean);
    setMatchedPinBranch(found);
    setByPincode(clean);
    setSelectedState(found.stateCode);
  };

  const filteredPoints = useMemo(() => {
    let list = [...SERVICE_POINTS];
    if (selectedState !== "ALL") {
      list = list.filter((sp) => sp.stateCode === selectedState);
    }
    if (citySearch.trim()) {
      const q = citySearch.trim().toLowerCase();
      list = list.filter(
        (sp) =>
          sp.city.toLowerCase().includes(q) ||
          sp.stateName.toLowerCase().includes(q) ||
          sp.name.toLowerCase().includes(q) ||
          sp.pincodeCoverage.includes(q)
      );
    }
    // Bubble exact pincode match to top
    if (matchedPinBranch) {
      list = [
        matchedPinBranch,
        ...list.filter((sp) => sp.id !== matchedPinBranch.id),
      ];
    }
    return list;
  }, [selectedState, citySearch, matchedPinBranch]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 space-y-8">
      {/* Pincode lookup + filters card */}
      <div className="rounded-2xl border border-orange-200/80 bg-white p-5 shadow-sm shadow-orange-100/50 sm:p-6">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          {/* Pincode Lookup */}
          <form onSubmit={handlePincodeLookup} className="lg:col-span-5 space-y-1.5">
            <label
              htmlFor="locator-pincode"
              className="block text-xs font-bold uppercase tracking-wider text-navy-900"
            >
              Find Nearest Center by Pincode
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-600" />
                <input
                  id="locator-pincode"
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter 6-digit pincode (e.g. 751007)"
                  value={pincodeInput}
                  onChange={(e) => {
                    const clean = sanitizeDigits(e.target.value, 6);
                    setPincodeInput(clean);
                    setPinError(null);
                    if (clean.length === 6 && isValidPincode(clean)) {
                      const found = findNearestServicePoint(clean);
                      setMatchedPinBranch(found);
                      setByPincode(clean);
                    } else if (clean.length === 0) {
                      setMatchedPinBranch(null);
                    }
                  }}
                  className="w-full rounded-xl border border-orange-200/90 py-2.5 pl-9 pr-3 text-sm font-medium text-navy-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
                />
              </div>
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
              >
                Locate
              </button>
            </div>
            {pinError ? (
              <p className="text-xs font-medium text-rose-600">{pinError}</p>
            ) : null}
          </form>

          {/* State dropdown */}
          <div className="lg:col-span-3 space-y-1.5">
            <label
              htmlFor="locator-state"
              className="block text-xs font-bold uppercase tracking-wider text-navy-900"
            >
              Filter by State
            </label>
            <select
              id="locator-state"
              value={selectedState}
              onChange={(e) => {
                const next = e.target.value;
                setSelectedState(next);
                if (next !== "ALL") setByState(next);
                setMatchedPinBranch(null);
              }}
              className="w-full rounded-xl border border-orange-200/90 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
            >
              <option value="ALL">All 20 States ({SERVICE_POINTS.length} Centers)</option>
              {STATE_COVERAGES.map((st) => (
                <option key={st.stateCode} value={st.stateCode}>
                  {st.stateName} ({st.activeCenters})
                </option>
              ))}
            </select>
          </div>

          {/* City search */}
          <div className="lg:col-span-4 space-y-1.5">
            <label
              htmlFor="locator-city"
              className="block text-xs font-bold uppercase tracking-wider text-navy-900"
            >
              Search City / Branch Name
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="locator-city"
                type="text"
                value={citySearch}
                onChange={(e) => setCitySearch(e.target.value)}
                placeholder="e.g. Bhubaneswar, Pune, Kochi..."
                className="w-full rounded-xl border border-orange-200/90 py-2.5 pl-9 pr-8 text-sm text-navy-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
              />
              {citySearch ? (
                <button
                  type="button"
                  onClick={() => setCitySearch("")}
                  aria-label="Clear city search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy-900"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {/* Highlighted Pincode Match Banner */}
        {matchedPinBranch && pincodeInput.length === 6 ? (
          <div className="mt-5 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-bold text-emerald-950">
                  Nearest Center to Pincode {pincodeInput}: {matchedPinBranch.name}
                </p>
                <p className="text-xs text-emerald-800">
                  {matchedPinBranch.city}, {matchedPinBranch.stateName} · {matchedPinBranch.timings}
                </p>
              </div>
            </div>
            <a
              href={buildBranchDirectWhatsAppUrl(matchedPinBranch, pincodeInput)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Chat with Local Center on WhatsApp
            </a>
          </div>
        ) : null}
      </div>

      {/* State Quick Filter Chips */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => {
            setSelectedState("ALL");
            setMatchedPinBranch(null);
          }}
          className={cn(
            "inline-flex min-h-[40px] shrink-0 items-center rounded-full border px-4 py-2 text-xs font-semibold transition",
            selectedState === "ALL"
              ? "border-navy-900 bg-navy-900 text-white"
              : "border-orange-200/80 bg-white text-slate-700 hover:border-orange-300"
          )}
        >
          All States
        </button>
        {STATE_COVERAGES.map((st) => (
          <button
            key={st.stateCode}
            type="button"
            onClick={() => {
              setSelectedState(st.stateCode);
              setByState(st.stateCode);
              setMatchedPinBranch(null);
            }}
            className={cn(
              "inline-flex min-h-[40px] shrink-0 items-center rounded-full border px-4 py-2 text-xs font-semibold transition",
              selectedState === st.stateCode
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-orange-200/80 bg-white text-slate-700 hover:border-brand-300"
            )}
          >
            {st.stateName}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-xs text-slate-500">
        Displaying <strong className="text-navy-900">{filteredPoints.length}</strong>{" "}
        active physical service {filteredPoints.length === 1 ? "point" : "points"}.
      </p>

      {/* Branch Cards Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredPoints.map((sp) => {
          const isMatched = matchedPinBranch?.id === sp.id;
          return (
            <article
              key={sp.id}
              className={cn(
                "flex flex-col rounded-2xl border bg-white p-5 transition hover:shadow-md",
                isMatched
                  ? "border-emerald-500 ring-2 ring-emerald-500/20"
                  : "border-orange-200/70"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-orange-900 border border-orange-200/60">
                    {sp.city}, {sp.stateName}
                  </span>
                  {isMatched ? (
                    <span className="ml-1.5 inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      Best Match
                    </span>
                  ) : null}
                </div>
                <MapPin className="h-4 w-4 shrink-0 text-brand-600" />
              </div>

              <h3 className="mt-3 font-heading text-lg font-bold text-navy-900">
                {sp.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {sp.address}
              </p>

              <div className="mt-4 space-y-1.5 border-t border-orange-100 pt-3 text-xs text-slate-600">
                <p>
                  <strong className="text-navy-900">Pincode Coverage:</strong>{" "}
                  {sp.pincodeCoverage}
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  <span>{sp.timings}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-slate-400" />
                  <span>Languages: {sp.languages.join(", ")}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  <a href={`tel:${sp.phone}`} className="hover:text-brand-600">
                    {sp.phone}
                  </a>
                </p>
              </div>

              <div className="mt-4 pt-1">
                <a
                  href={buildBranchDirectWhatsAppUrl(sp, pincodeInput || undefined)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat with Local Center on WhatsApp
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {filteredPoints.length === 0 ? (
        <div className="rounded-2xl border border-orange-200/70 bg-orange-50/60 px-6 py-12 text-center">
          <p className="font-heading text-base font-bold text-navy-900">
            No matching service point found for your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedState("ALL");
              setCitySearch("");
              setPincodeInput("");
              setMatchedPinBranch(null);
            }}
            className="mt-3 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white"
          >
            Show All 20+ States
          </button>
        </div>
      ) : null}
    </div>
  );
}
