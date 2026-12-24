"use client";

import React from "react";
import { MessageCircle, Search } from "lucide-react";
import { useLeadModal } from "@/context/LeadModalContext";
import { useLocation } from "@/context/LocationContext";

export function MobileBottomBar() {
  const { openQuickSearch, openLeadModal } = useLeadModal();
  const { matchedBranch } = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-orange-200/80 bg-[#FFFDFB]/95 px-3 py-2.5 backdrop-blur-md shadow-[0_-4px_20px_rgba(240,105,6,0.08)] md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <button
          type="button"
          onClick={openQuickSearch}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-orange-200 bg-orange-50/70 px-3 py-2.5 text-xs font-semibold text-navy-900 active:bg-orange-100"
        >
          <Search className="h-4 w-4 text-cobalt-600" />
          Search Services
        </button>
        <button
          type="button"
          onClick={() =>
            openLeadModal({
              serviceName: `Quick Expert Call — ${matchedBranch.city} Center`,
            })
          }
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm active:bg-emerald-700"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Expert
        </button>
      </div>
    </div>
  );
}
