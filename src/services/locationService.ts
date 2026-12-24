/**
 * Geolocation & Pincode Service-Point Routing Abstraction
 * -----------------------------------------------------------------------------
 * Maps any 6-digit Indian pincode or browser coordinates to the nearest
 * physical service point across our 20+ state network.
 *
 * Production .env hook:
 *   IPINFO_TOKEN = <optional-ipinfo-token-for-ip-geolocation-fallback>
 */

import {
  PAN_INDIA_DEFAULT,
  SERVICE_POINTS,
  STATE_COVERAGES,
  type ServicePoint,
  type StateCoverage,
} from "@/data/locations";
import { sanitizeDigits } from "@/lib/utils";

export interface DetectedLocation {
  stateCode: string;
  stateName: string;
  city: string;
  source: "geolocation" | "ip_fallback" | "default";
  confidence: "high" | "medium" | "low";
  branch: ServicePoint;
}

/**
 * India Post 2-digit / 3-digit prefix routing map across 20+ states.
 */
const PINCODE_PREFIX_TO_STATE: Array<{ prefix: string; stateCode: string; cityHint?: string }> = [
  // Specific 3-digit splits first (higher priority)
  { prefix: "201", stateCode: "DL", cityHint: "Noida" },
  { prefix: "122", stateCode: "DL", cityHint: "Gurugram" },
  { prefix: "244", stateCode: "UK" },
  { prefix: "245", stateCode: "UK" },
  { prefix: "246", stateCode: "UK" },
  { prefix: "247", stateCode: "UK" },
  { prefix: "248", stateCode: "UK", cityHint: "Dehradun" },
  { prefix: "249", stateCode: "UK" },
  { prefix: "262", stateCode: "UK" },
  { prefix: "263", stateCode: "UK" },
  { prefix: "814", stateCode: "JH" },
  { prefix: "815", stateCode: "JH" },
  { prefix: "816", stateCode: "JH" },
  { prefix: "822", stateCode: "JH" },
  { prefix: "825", stateCode: "JH" },
  { prefix: "826", stateCode: "JH" },
  { prefix: "827", stateCode: "JH" },
  { prefix: "828", stateCode: "JH" },
  { prefix: "829", stateCode: "JH" },
  { prefix: "831", stateCode: "JH" },
  { prefix: "832", stateCode: "JH" },
  { prefix: "833", stateCode: "JH" },
  { prefix: "834", stateCode: "JH", cityHint: "Ranchi" },
  { prefix: "835", stateCode: "JH" },
  { prefix: "753", stateCode: "OD", cityHint: "Cuttack" },
  { prefix: "754", stateCode: "OD", cityHint: "Cuttack" },
  { prefix: "768", stateCode: "OD", cityHint: "Rourkela" },
  { prefix: "769", stateCode: "OD", cityHint: "Rourkela" },
  { prefix: "770", stateCode: "OD", cityHint: "Rourkela" },
  { prefix: "734", stateCode: "WB", cityHint: "Siliguri" },
  { prefix: "735", stateCode: "WB", cityHint: "Siliguri" },
  { prefix: "736", stateCode: "WB", cityHint: "Siliguri" },
  { prefix: "411", stateCode: "MH", cityHint: "Pune" },
  { prefix: "412", stateCode: "MH", cityHint: "Pune" },
  { prefix: "413", stateCode: "MH", cityHint: "Pune" },
  { prefix: "414", stateCode: "MH", cityHint: "Pune" },
  { prefix: "440", stateCode: "MH", cityHint: "Nagpur" },
  { prefix: "441", stateCode: "MH", cityHint: "Nagpur" },
  { prefix: "442", stateCode: "MH", cityHint: "Nagpur" },
  { prefix: "443", stateCode: "MH", cityHint: "Nagpur" },
  { prefix: "444", stateCode: "MH", cityHint: "Nagpur" },
  { prefix: "445", stateCode: "MH", cityHint: "Nagpur" },
  { prefix: "570", stateCode: "KA", cityHint: "Mysuru" },
  { prefix: "571", stateCode: "KA", cityHint: "Mysuru" },
  { prefix: "572", stateCode: "KA", cityHint: "Mysuru" },
  { prefix: "573", stateCode: "KA", cityHint: "Mysuru" },
  { prefix: "641", stateCode: "TN", cityHint: "Coimbatore" },
  { prefix: "642", stateCode: "TN", cityHint: "Coimbatore" },
  { prefix: "643", stateCode: "TN", cityHint: "Coimbatore" },
  { prefix: "395", stateCode: "GJ", cityHint: "Surat" },
  { prefix: "396", stateCode: "GJ", cityHint: "Surat" },
  { prefix: "506", stateCode: "TS", cityHint: "Warangal" },
  { prefix: "208", stateCode: "UP", cityHint: "Kanpur" },
  { prefix: "209", stateCode: "UP", cityHint: "Kanpur" },
  { prefix: "341", stateCode: "RJ", cityHint: "Jodhpur" },
  { prefix: "342", stateCode: "RJ", cityHint: "Jodhpur" },
  { prefix: "343", stateCode: "RJ", cityHint: "Jodhpur" },
  { prefix: "344", stateCode: "RJ", cityHint: "Jodhpur" },
  { prefix: "345", stateCode: "RJ", cityHint: "Jodhpur" },
  { prefix: "695", stateCode: "KL", cityHint: "Thiruvananthapuram" },
  { prefix: "691", stateCode: "KL", cityHint: "Thiruvananthapuram" },
  { prefix: "160", stateCode: "PB", cityHint: "Chandigarh" },
  { prefix: "462", stateCode: "MP", cityHint: "Bhopal" },
  { prefix: "461", stateCode: "MP", cityHint: "Bhopal" },
  { prefix: "464", stateCode: "MP", cityHint: "Bhopal" },
  { prefix: "520", stateCode: "AP", cityHint: "Vijayawada" },
  { prefix: "521", stateCode: "AP", cityHint: "Vijayawada" },
  { prefix: "522", stateCode: "AP", cityHint: "Vijayawada" },
  { prefix: "530", stateCode: "AP", cityHint: "Visakhapatnam" },
  { prefix: "531", stateCode: "AP", cityHint: "Visakhapatnam" },
  { prefix: "532", stateCode: "AP", cityHint: "Visakhapatnam" },

  // 2-digit state mappings
  { prefix: "11", stateCode: "DL" },
  { prefix: "12", stateCode: "HR" },
  { prefix: "13", stateCode: "HR" },
  { prefix: "14", stateCode: "PB" },
  { prefix: "15", stateCode: "PB" },
  { prefix: "16", stateCode: "PB" },
  { prefix: "20", stateCode: "UP" },
  { prefix: "21", stateCode: "UP" },
  { prefix: "22", stateCode: "UP" },
  { prefix: "23", stateCode: "UP" },
  { prefix: "24", stateCode: "UP" },
  { prefix: "25", stateCode: "UP" },
  { prefix: "26", stateCode: "UP" },
  { prefix: "27", stateCode: "UP" },
  { prefix: "28", stateCode: "UP" },
  { prefix: "30", stateCode: "RJ" },
  { prefix: "31", stateCode: "RJ" },
  { prefix: "32", stateCode: "RJ" },
  { prefix: "33", stateCode: "RJ" },
  { prefix: "34", stateCode: "RJ" },
  { prefix: "36", stateCode: "GJ" },
  { prefix: "37", stateCode: "GJ" },
  { prefix: "38", stateCode: "GJ" },
  { prefix: "39", stateCode: "GJ" },
  { prefix: "40", stateCode: "MH" },
  { prefix: "41", stateCode: "MH" },
  { prefix: "42", stateCode: "MH" },
  { prefix: "43", stateCode: "MH" },
  { prefix: "44", stateCode: "MH" },
  { prefix: "45", stateCode: "MP" },
  { prefix: "46", stateCode: "MP" },
  { prefix: "47", stateCode: "MP" },
  { prefix: "48", stateCode: "MP" },
  { prefix: "49", stateCode: "CG" },
  { prefix: "50", stateCode: "TS" },
  { prefix: "51", stateCode: "AP" },
  { prefix: "52", stateCode: "AP" },
  { prefix: "53", stateCode: "AP" },
  { prefix: "56", stateCode: "KA" },
  { prefix: "57", stateCode: "KA" },
  { prefix: "58", stateCode: "KA" },
  { prefix: "59", stateCode: "KA" },
  { prefix: "60", stateCode: "TN" },
  { prefix: "61", stateCode: "TN" },
  { prefix: "62", stateCode: "TN" },
  { prefix: "63", stateCode: "TN" },
  { prefix: "64", stateCode: "TN" },
  { prefix: "67", stateCode: "KL" },
  { prefix: "68", stateCode: "KL" },
  { prefix: "69", stateCode: "KL" },
  { prefix: "70", stateCode: "WB" },
  { prefix: "71", stateCode: "WB" },
  { prefix: "72", stateCode: "WB" },
  { prefix: "73", stateCode: "WB" },
  { prefix: "74", stateCode: "WB" },
  { prefix: "75", stateCode: "OD" },
  { prefix: "76", stateCode: "OD" },
  { prefix: "77", stateCode: "OD" },
  { prefix: "78", stateCode: "AS" },
  { prefix: "80", stateCode: "BR" },
  { prefix: "81", stateCode: "BR" },
  { prefix: "82", stateCode: "BR" },
  { prefix: "83", stateCode: "JH" },
  { prefix: "84", stateCode: "BR" },
  { prefix: "85", stateCode: "BR" },
];

export function findNearestServicePoint(pincode: string): ServicePoint {
  const clean = sanitizeDigits(pincode, 6);
  if (clean.length < 2) return PAN_INDIA_DEFAULT;

  const prefix3 = clean.slice(0, 3);
  const prefix2 = clean.slice(0, 2);

  const match3 = PINCODE_PREFIX_TO_STATE.find((m) => m.prefix === prefix3);
  const match = match3 || PINCODE_PREFIX_TO_STATE.find((m) => m.prefix === prefix2);

  if (!match) {
    return PAN_INDIA_DEFAULT;
  }

  if (match.cityHint) {
    const exactCity = SERVICE_POINTS.find(
      (sp) =>
        sp.stateCode === match.stateCode &&
        sp.city.toLowerCase() === match.cityHint!.toLowerCase()
    );
    if (exactCity) return exactCity;
  }

  const stateBranch = SERVICE_POINTS.find((sp) => sp.stateCode === match.stateCode);
  return stateBranch || PAN_INDIA_DEFAULT;
}

function haversineDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestBranchByCoords(lat: number, lng: number): ServicePoint {
  let nearest = SERVICE_POINTS[0];
  let bestDist = Infinity;

  for (const sp of SERVICE_POINTS) {
    const d = haversineDistanceKm(lat, lng, sp.coordinates.lat, sp.coordinates.lng);
    if (d < bestDist) {
      bestDist = d;
      nearest = sp;
    }
  }
  return nearest;
}

export function findStateByCode(stateCode: string): StateCoverage | undefined {
  return STATE_COVERAGES.find((s) => s.stateCode === stateCode);
}

/**
 * Attempts browser geolocation with a strict timeout.
 * Falls back cleanly to a non-intrusive Pan-India default (or IP hook in prod).
 */
export async function detectUserLocation(
  options: { timeoutMs?: number } = {}
): Promise<DetectedLocation> {
  const timeoutMs = options.timeoutMs ?? 4000;

  if (typeof window !== "undefined" && "geolocation" in navigator) {
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          timeout: timeoutMs,
          maximumAge: 1000 * 60 * 30, // 30 mins cache
          enableHighAccuracy: false,
        });
      });

      const branch = findNearestBranchByCoords(
        position.coords.latitude,
        position.coords.longitude
      );

      return {
        stateCode: branch.stateCode,
        stateName: branch.stateName,
        city: branch.city,
        source: "geolocation",
        confidence: "high",
        branch,
      };
    } catch {
      // User declined permission or timed out — fall through cleanly.
    }
  }

  /*
   * Production IP geolocation fallback hook (server-side proxy recommended):
   * if (process.env.IPINFO_TOKEN) {
   *   const res = await fetch("/api/location/ip");
   *   ...
   * }
   */

  return {
    stateCode: "IN",
    stateName: "India",
    city: "Pan-India",
    source: "default",
    confidence: "low",
    branch: PAN_INDIA_DEFAULT,
  };
}
