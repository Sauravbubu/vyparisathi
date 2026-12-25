"use client";

import React from "react";
import { MessageCircle, Search } from "lucide-react";
import { useLeadModal } from "@/context/LeadModalContext";
import { useLocation } from "@/context/LocationContext";

export function MobileBottomBar() {
  const { openQuickSearch, openLeadModal } = useLeadModal();
  const { matchedBranch } = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border-subtle bg-surface-canvas/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md shadow-[var(--shadow-elevated)] md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <button
          type="button"
          onClick={openQuickSearch}
          className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-border-strong/70 bg-surface-tinted px-3 py-2.5 text-xs font-semibold text-navy-900 active:bg-brand-100"
        >
          <Search className="h-4 w-4 text-brand-600" />
          Search Services
        </button>
        <button
          type="button"
          onClick={() =>
            openLeadModal({
              serviceName: `Quick Expert Call — ${matchedBranch.city} Center`,
            })
          }
          className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-wa-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm active:bg-wa-700"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Expert
        </button>
      </div>
    </div>
  );
}
