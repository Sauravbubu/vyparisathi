"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  PAN_INDIA_DEFAULT,
  STATE_COVERAGES,
  TOTAL_SERVICE_POINTS,
  getPrimaryServicePointForState,
  getServicePointsByState,
  getStateCoverageByCode,
  type ServicePoint,
} from "@/data/locations";
import {
  detectUserLocation,
  findNearestServicePoint,
} from "@/services/locationService";
import { isValidPincode, sanitizeDigits } from "@/lib/utils";

const STORAGE_KEY = "vyaparisathi_location_v1";

interface StoredLocation {
  stateCode: string;
  pincode?: string;
}

export interface LocationContextValue {
  stateCode: string;
  stateName: string;
  city: string;
  pincode: string;
  matchedBranch: ServicePoint;
  activeCentersCount: number;
  greeting: string;
  greetingSubtext: string;
  languageLabel: string;
  isDetecting: boolean;
  isLocalized: boolean;
  setByState: (stateCode: string) => void;
  setByPincode: (pincode: string) => ServicePoint;
  resetToPanIndia: () => void;
  requestGeolocation: () => Promise<void>;
}

const DEFAULT_GREETING = "Namaste India!";
const DEFAULT_SUBTEXT =
  "Fast online compliance backed by physical service points across 20+ states.";

const LocationContext = createContext<LocationContextValue | undefined>(
  undefined
);

function persistLocation(data: StoredLocation | null) {
  try {
    if (!data) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  } catch {
    // Ignore storage errors (private browsing, quota, etc.)
  }
}

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [stateCode, setStateCode] = useState<string>("IN");
  const [pincode, setPincode] = useState<string>("");
  const [matchedBranch, setMatchedBranch] =
    useState<ServicePoint>(PAN_INDIA_DEFAULT);
  const [isDetecting, setIsDetecting] = useState<boolean>(false);

  const applyState = useCallback((code: string, save = true) => {
    if (!code || code === "IN") {
      setStateCode("IN");
      setPincode("");
      setMatchedBranch(PAN_INDIA_DEFAULT);
      if (save) persistLocation(null);
      return;
    }

    const cov = getStateCoverageByCode(code);
    if (!cov) {
      setStateCode("IN");
      setPincode("");
      setMatchedBranch(PAN_INDIA_DEFAULT);
      if (save) persistLocation(null);
      return;
    }

    const branch = getPrimaryServicePointForState(cov.stateCode);
    setStateCode(cov.stateCode);
    setPincode(cov.samplePincode);
    setMatchedBranch(branch);
    if (save) persistLocation({ stateCode: cov.stateCode, pincode: cov.samplePincode });
  }, []);

  const setByPincode = useCallback((rawPincode: string): ServicePoint => {
    const clean = sanitizeDigits(rawPincode, 6);
    setPincode(clean);
    if (!isValidPincode(clean)) {
      return matchedBranch;
    }

    const branch = findNearestServicePoint(clean);
    setMatchedBranch(branch);
    setStateCode(branch.stateCode);
    persistLocation({ stateCode: branch.stateCode, pincode: clean });
    return branch;
  }, [matchedBranch]);

  const setByState = useCallback(
    (code: string) => {
      applyState(code, true);
    },
    [applyState]
  );

  const resetToPanIndia = useCallback(() => {
    applyState("IN", true);
  }, [applyState]);

  const requestGeolocation = useCallback(async () => {
    setIsDetecting(true);
    try {
      const detected = await detectUserLocation({ timeoutMs: 5000 });
      if (detected.stateCode !== "IN") {
        setStateCode(detected.stateCode);
        setMatchedBranch(detected.branch);
        setPincode(detected.branch.primaryPincode);
        persistLocation({
          stateCode: detected.stateCode,
          pincode: detected.branch.primaryPincode,
        });
      }
    } finally {
      setIsDetecting(false);
    }
  }, []);

  // Hydration-safe initial load
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredLocation;
        if (parsed.pincode && isValidPincode(parsed.pincode)) {
          const branch = findNearestServicePoint(parsed.pincode);
          setPincode(parsed.pincode);
          setStateCode(branch.stateCode);
          setMatchedBranch(branch);
          return;
        }
        if (parsed.stateCode && parsed.stateCode !== "IN") {
          applyState(parsed.stateCode, false);
          return;
        }
      }
    } catch {
      // Ignore parse/storage errors
    }

    // Gentle non-blocking location auto-detect on first visit
    let active = true;
    setIsDetecting(true);
    detectUserLocation({ timeoutMs: 3500 })
      .then((detected) => {
        if (!active) return;
        if (detected.source === "geolocation" && detected.stateCode !== "IN") {
          setStateCode(detected.stateCode);
          setMatchedBranch(detected.branch);
          setPincode(detected.branch.primaryPincode);
          persistLocation({
            stateCode: detected.stateCode,
            pincode: detected.branch.primaryPincode,
          });
        }
      })
      .finally(() => {
        if (active) setIsDetecting(false);
      });

    return () => {
      active = false;
    };
  }, [applyState]);

  const value = useMemo<LocationContextValue>(() => {
    const cov = stateCode !== "IN" ? getStateCoverageByCode(stateCode) : undefined;
    const isLocalized = Boolean(cov);
    const stateBranches = cov ? getServicePointsByState(cov.stateCode) : [];

    return {
      stateCode: cov ? cov.stateCode : "IN",
      stateName: cov ? cov.stateName : "India",
      city: cov ? matchedBranch.city : "Pan-India",
      pincode,
      matchedBranch,
      activeCentersCount: cov
        ? Math.max(stateBranches.length, cov.activeCenters)
        : TOTAL_SERVICE_POINTS,
      greeting: cov ? cov.greeting : DEFAULT_GREETING,
      greetingSubtext: cov ? cov.greetingSubtext : DEFAULT_SUBTEXT,
      languageLabel: cov ? cov.languageLabel : "English",
      isDetecting,
      isLocalized,
      setByState,
      setByPincode,
      resetToPanIndia,
      requestGeolocation,
    };
  }, [
    stateCode,
    pincode,
    matchedBranch,
    isDetecting,
    setByState,
    setByPincode,
    resetToPanIndia,
    requestGeolocation,
  ]);

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation(): LocationContextValue {
  const ctx = useContext(LocationContext);
  if (!ctx) {
    throw new Error("useLocation must be used within a LocationProvider");
  }
  return ctx;
}

export { STATE_COVERAGES };
