export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function sanitizeDigits(value: string, maxLength?: number): string {
  const digits = value.replace(/\D/g, "");
  return typeof maxLength === "number" ? digits.slice(0, maxLength) : digits;
}

export function formatAadhaar(digits: string): string {
  const clean = sanitizeDigits(digits, 12);
  const parts: string[] = [];
  for (let i = 0; i < clean.length; i += 4) {
    parts.push(clean.slice(i, i + 4));
  }
  return parts.join(" ");
}

export function getAadhaarLast4(digits: string): string {
  const clean = sanitizeDigits(digits, 12);
  if (clean.length < 4) return clean.padStart(4, "X");
  return clean.slice(-4);
}

export function maskAadhaar(digits: string): string {
  const clean = sanitizeDigits(digits, 12);
  if (clean.length === 0) return "";
  if (clean.length <= 8) {
    return formatAadhaar("X".repeat(clean.length));
  }
  const last4 = clean.slice(-4);
  return `XXXX XXXX ${last4}`;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function isValidIndianMobile(mobile: string): boolean {
  return /^[6-9]\d{9}$/.test(sanitizeDigits(mobile));
}

export function isValidPincode(pincode: string): boolean {
  return /^[1-8]\d{5}$/.test(sanitizeDigits(pincode));
}

export function isValidAadhaar(aadhaar: string): boolean {
  return /^\d{12}$/.test(sanitizeDigits(aadhaar));
}
