import type { ServicePoint } from "@/data/locations";
import { BRAND_CONFIG } from "@/config/brand";
import { sanitizeDigits } from "./utils";

export interface LeadWhatsAppPayload {
  serviceName: string;
  mobile: string;
  pincode: string;
  branchCity: string;
  branchState: string;
  aadhaarLast4: string;
  proposedCompanyName?: string;
}

export function buildLeadWhatsAppMessage(payload: LeadWhatsAppPayload): string {
  const cleanMobile = sanitizeDigits(payload.mobile, 10);
  const cleanPincode = sanitizeDigits(payload.pincode, 6);
  const cleanLast4 = payload.aadhaarLast4.slice(-4);

  const lines = [
    `Hi, I want to proceed with *${payload.serviceName}*.`,
    `• Mobile: +91 ${cleanMobile}`,
    `• Pincode: ${cleanPincode} (Assigned Center: ${payload.branchCity}, ${payload.branchState})`,
    `• Aadhaar (Last 4): XXXX-XXXX-${cleanLast4}`,
  ];

  if (payload.proposedCompanyName && payload.proposedCompanyName.trim()) {
    lines.push(
      `• Proposed Company Name: ${payload.proposedCompanyName.trim()}`
    );
  }

  lines.push("Please guide me on the next steps and document checklist.");

  return lines.join("\n");
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = sanitizeDigits(phone) || BRAND_CONFIG.defaultWhatsapp;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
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
