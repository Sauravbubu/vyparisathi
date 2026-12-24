"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

export interface LeadModalPayload {
  serviceName: string;
  serviceSlug?: string;
  proposedCompanyName?: string;
}

interface LeadModalContextValue {
  isOpen: boolean;
  payload: LeadModalPayload | null;
  openLeadModal: (payload: LeadModalPayload) => void;
  closeLeadModal: () => void;
  isSearchOpen: boolean;
  openQuickSearch: () => void;
  closeQuickSearch: () => void;
}

const LeadModalContext = createContext<LeadModalContextValue | undefined>(undefined);

export function LeadModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [payload, setPayload] = useState<LeadModalPayload | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const openLeadModal = useCallback((nextPayload: LeadModalPayload) => {
    setPayload(nextPayload);
    setIsOpen(true);
    setIsSearchOpen(false);
  }, []);

  const closeLeadModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const openQuickSearch = useCallback(() => {
    setIsSearchOpen(true);
  }, []);

  const closeQuickSearch = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  const value = useMemo<LeadModalContextValue>(
    () => ({
      isOpen,
      payload,
      openLeadModal,
      closeLeadModal,
      isSearchOpen,
      openQuickSearch,
      closeQuickSearch,
    }),
    [isOpen, payload, openLeadModal, closeLeadModal, isSearchOpen, openQuickSearch, closeQuickSearch]
  );

  return (
    <LeadModalContext.Provider value={value}>
      {children}
    </LeadModalContext.Provider>
  );
}

export function useLeadModal(): LeadModalContextValue {
  const ctx = useContext(LeadModalContext);
  if (!ctx) {
    throw new Error("useLeadModal must be used within a LeadModalProvider");
  }
  return ctx;
}
