import React from "react";
import { MessageCircle, Search, ShieldCheck } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Pick Your Service",
    description:
      "Search across 38+ compliance services — GST, Pvt Ltd, ITR, FSSAI, Trademark, or ISO — with transparent starting fee notes.",
    icon: Search,
    accent: "bg-cobalt-50 text-cobalt-600 border-cobalt-200",
  },
  {
    step: "02",
    title: "Verify 3 Quick Details",
    description:
      "Confirm Mobile (OTP), 6-digit Pincode (to match your nearest state office), and masked Aadhaar for KYC readiness. Zero payment screen.",
    icon: ShieldCheck,
    accent: "bg-orange-100/70 text-navy-900 border-orange-200",
  },
  {
    step: "03",
    title: "Connect Locally on WhatsApp",
    description:
      "Jump straight into a WhatsApp chat with your matched local service point expert for exact quote, checklist, and fast filing.",
    icon: MessageCircle,
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-[#FFFDFB] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-cobalt-600">
            Zero Checkout Friction
          </span>
          <h2 className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            How It Works in 3 Simple Steps
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            From selecting a service to speaking with a real expert in your state takes under 60 seconds.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl border border-orange-200/70 bg-orange-50/50 p-6 transition hover:border-orange-300 hover:bg-white hover:shadow-md hover:shadow-orange-100/60"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${item.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-heading text-3xl font-extrabold text-orange-200">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
