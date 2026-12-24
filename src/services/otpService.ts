/**
 * OTP Verification Service Abstraction
 * -----------------------------------------------------------------------------
 * Ready for production integration with MSG91, Gupshup, or Twilio Verify.
 * In development / mock mode, the verification code is always `123456`.
 *
 * Production .env variables:
 *   NEXT_PUBLIC_OTP_PROVIDER = "msg91" | "gupshup" | "twilio" | "mock"
 *   MSG91_AUTH_KEY           = <your-msg91-key>
 *   MSG91_TEMPLATE_ID        = <your-dlt-template-id>
 *   GUPSHUP_API_KEY          = <your-gupshup-key>
 *   TWILIO_ACCOUNT_SID       = <your-twilio-sid>
 *   TWILIO_AUTH_TOKEN        = <your-twilio-token>
 *   TWILIO_VERIFY_SERVICE_SID= <your-verify-sid>
 */

import { isValidIndianMobile, sanitizeDigits } from "@/lib/utils";

export const DEV_MOCK_OTP = "123456";

export interface SendOtpResponse {
  success: boolean;
  message: string;
  provider: "mock" | "msg91" | "gupshup" | "twilio";
  requestId?: string;
  resendAfterSeconds?: number;
  devHint?: string;
}

export interface VerifyOtpResponse {
  success: boolean;
  verified: boolean;
  message: string;
  provider: "mock" | "msg91" | "gupshup" | "twilio";
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function sendOtp(mobile: string): Promise<SendOtpResponse> {
  const cleanMobile = sanitizeDigits(mobile, 10);

  if (!isValidIndianMobile(cleanMobile)) {
    return {
      success: false,
      message: "Please enter a valid 10-digit Indian mobile number.",
      provider: "mock",
    };
  }

  /*
   * Production hook example (call a Next.js Route Handler /api/otp/send
   * so API keys never leak to the browser):
   *
   * if (process.env.NEXT_PUBLIC_OTP_PROVIDER === "msg91") {
   *   const res = await fetch("/api/otp/send", {
   *     method: "POST",
   *     headers: { "Content-Type": "application/json" },
   *     body: JSON.stringify({ mobile: cleanMobile }),
   *   });
   *   return res.json();
   * }
   */

  await delay(350);

  return {
    success: true,
    message: `OTP sent to +91 ${cleanMobile}`,
    provider: "mock",
    requestId: `mock-${Date.now()}`,
    resendAfterSeconds: 30,
    devHint: `Dev Mode OTP: ${DEV_MOCK_OTP}`,
  };
}

export async function verifyOtp(
  mobile: string,
  otp: string
): Promise<VerifyOtpResponse> {
  const cleanMobile = sanitizeDigits(mobile, 10);
  const cleanOtp = sanitizeDigits(otp, 6);

  if (!isValidIndianMobile(cleanMobile)) {
    return {
      success: false,
      verified: false,
      message: "Invalid mobile number.",
      provider: "mock",
    };
  }

  if (cleanOtp.length !== 6) {
    return {
      success: false,
      verified: false,
      message: "Please enter the 6-digit OTP.",
      provider: "mock",
    };
  }

  /*
   * Production hook example:
   * if (process.env.NEXT_PUBLIC_OTP_PROVIDER !== "mock") {
   *   const res = await fetch("/api/otp/verify", {
   *     method: "POST",
   *     headers: { "Content-Type": "application/json" },
   *     body: JSON.stringify({ mobile: cleanMobile, otp: cleanOtp }),
   *   });
   *   return res.json();
   * }
   */

  await delay(350);

  if (cleanOtp === DEV_MOCK_OTP) {
    return {
      success: true,
      verified: true,
      message: "Mobile number verified successfully.",
      provider: "mock",
    };
  }

  return {
    success: false,
    verified: false,
    message: `Incorrect OTP. Use ${DEV_MOCK_OTP} in demo mode.`,
    provider: "mock",
  };
}
