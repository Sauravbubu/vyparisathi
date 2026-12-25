import type { ServicePoint } from "@/data/locations";
import { BRAND_CONFIG } from "@/config/brand";
import { sanitizeDigits } from "./utils";

export interface LeadWhatsAppPayload {
  serviceName: string;
  fullName: string;
  mobile: string;
  pincode: string;
  branchCity: string;
  branchState: string;
  aadhaarLast4?: string;
  proposedCompanyName?: string;
}

export interface ContactWhatsAppPayload {
  fullName: string;
  mobile: string;
  topic: string;
  pincode?: string;
  branchCity: string;
  branchState: string;
  notes?: string;
}

export function buildLeadWhatsAppMessage(payload: LeadWhatsAppPayload): string {
  const cleanMobile = sanitizeDigits(payload.mobile, 10);
  const cleanPincode = sanitizeDigits(payload.pincode, 6);
  const cleanName = payload.fullName.trim();

  const lines = [
    `Hi Vyapari Sathi, I want to proceed with *${payload.serviceName}*.`,
    `• Name: ${cleanName}`,
    `• Mobile: +91 ${cleanMobile}`,
    `• Pincode: ${cleanPincode} (Assigned Center: ${payload.branchCity}, ${payload.branchState})`,
  ];

  if (payload.aadhaarLast4 && payload.aadhaarLast4.trim().length >= 4) {
    lines.push(
      `• Aadhaar (Last 4): XXXX-XXXX-${payload.aadhaarLast4.slice(-4)}`
    );
  }

  if (payload.proposedCompanyName && payload.proposedCompanyName.trim()) {
    lines.push(
      `• Proposed Company Name: ${payload.proposedCompanyName.trim()}`
    );
  }

  lines.push("Please guide me on the next steps and document checklist.");

  return lines.join("\n");
}

export function buildContactWhatsAppMessage(
  payload: ContactWhatsAppPayload
): string {
  const cleanMobile = sanitizeDigits(payload.mobile, 10);
  const cleanPincode = payload.pincode ? sanitizeDigits(payload.pincode, 6) : "";

  const lines = [
    `Hi Vyapari Sathi, I submitted an inquiry on vyaparisathi.com.`,
    `• Name: ${payload.fullName.trim()}`,
    `• Mobile: +91 ${cleanMobile}`,
    `• Service Required: ${payload.topic}`,
    `• Assigned Center: ${payload.branchCity}, ${payload.branchState}${
      cleanPincode ? ` (Pincode: ${cleanPincode})` : ""
    }`,
  ];

  if (payload.notes && payload.notes.trim()) {
    lines.push(`• Query: ${payload.notes.trim()}`);
  }

  lines.push("Please call or reply on WhatsApp with the next steps.");

  return lines.join("\n");
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = sanitizeDigits(phone) || BRAND_CONFIG.defaultWhatsapp;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Synchronously redirect to WhatsApp inside a user submit gesture so browsers
 * don't block the navigation as an unprompted popup.
 */
export function openWhatsAppRedirect(url: string): void {
  if (typeof window === "undefined") return;
  const popup = window.open(url, "_blank", "noopener,noreferrer");
  if (!popup || popup.closed || typeof popup.closed === "undefined") {
    window.location.assign(url);
  }
}

export function buildDoubtWhatsAppUrl(
  branch: ServicePoint,
  contextText?: string
): string {
  const topic = contextText
    ? `regarding *${contextText}*`
    : "regarding business registration & compliance services";
  const message = [
    `Hi ${branch.name} team,`,
    `I have a few doubts ${topic}.`,
    `Could a local expert near ${branch.city}, ${branch.stateName} guide me?`,
  ].join("\n");

  return buildWhatsAppUrl(branch.whatsappNumber, message);
}

export function buildBranchDirectWhatsAppUrl(
  branch: ServicePoint,
  userPincode?: string
): string {
  const pincodeNote = userPincode ? ` (My Pincode: ${userPincode})` : "";
  const message = `Hi, I would like to connect with the *${branch.city}, ${branch.stateName}* service point (${branch.name})${pincodeNote} for business compliance assistance.`;
  return buildWhatsAppUrl(branch.whatsappNumber, message);
}
