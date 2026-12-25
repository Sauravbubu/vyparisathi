"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  ChevronDown,
  LocateFixed,
  Mail,
  MapPin,
  MessageCircle,
  MoreVertical,
  Phone,
  PieChart,
  X,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { STATE_COVERAGES, useLocation } from "@/context/LocationContext";
import { useLeadModal } from "@/context/LeadModalContext";
import { cn, isValidPincode, sanitizeDigits } from "@/lib/utils";
import {
  CompanyRegArt,
  IsoSealBadge,
  LegalHandshakeArt,
  LicensesShipArt,
  SubmenuWaveBg,
  TaxGstArt,
  TrademarkArt,
} from "./MegaMenuArt";

interface MegaLink {
  label: string;
  href?: string;
  action?: "consult";
}

interface MegaColumn {
  heading?: string;
  icon?: "pie" | "briefcase";
  links: MegaLink[];
}

interface NavItemConfig {
  id: string;
  label: string;
  href?: string;
  widthClass?: string;
  align?: "center" | "right";
  gridColsClass?: string;
  columns?: MegaColumn[];
  art?: React.ReactNode;
}

const SECONDARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "MCA Name Search", href: "/tools/mca-name-search" },
  { label: "20+ State Centers", href: "/locations" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const PRIMARY_NAV_ITEMS: NavItemConfig[] = [
  {
    id: "trademark",
    label: "Trademark",
    widthClass: "w-[440px]",
    align: "center",
    gridColsClass: "grid-cols-2",
    art: <TrademarkArt />,
    columns: [
      {
        heading: "Trademark",
        icon: "pie",
        links: [
          {
            label: "Trademark Registration",
            href: "/services/trademark-search-registration",
          },
          {
            label: "Trademark Objection",
            href: "/services/trademark-objection-reply",
          },
          {
            label: "Trademark Renewal",
            href: "/services/trademark-renewal",
          },
        ],
      },
      {
        heading: "IP & Legal Tools",
        icon: "pie",
        links: [
          {
            label: "Digital Signature (DSC)",
            href: "/services/digital-signature-certificate-dsc",
          },
          {
            label: "Legal Agreements",
            href: "/services/legal-agreements-drafting",
          },
          { label: "MCA Name Search", href: "/tools/mca-name-search" },
        ],
      },
    ],
  },
  {
    id: "company-registration",
    label: "Company Registration",
    widthClass: "w-[740px]",
    align: "center",
    gridColsClass: "grid-cols-3",
    art: <CompanyRegArt />,
    columns: [
      {
        heading: "Incorporation",
        icon: "briefcase",
        links: [
          {
            label: "Private Limited Company",
            href: "/services/private-limited-company-registration",
          },
          { label: "LLP Registration", href: "/services/llp-registration" },
          {
            label: "One Person Company",
            href: "/services/one-person-company-registration",
          },
          {
            label: "Partnership Firm",
            href: "/services/partnership-firm-registration",
          },
          {
            label: "Sole Proprietorship",
            href: "/services/sole-proprietorship-registration",
          },
          {
            label: "Section 8 NGO",
            href: "/services/section-8-ngo-registration",
          },
        ],
      },
      {
        heading: "Finance & Planning",
        icon: "briefcase",
        links: [
          {
            label: "CMA & Project Report",
            href: "/services/cma-data-project-report",
          },
          {
            label: "Working Capital Advisory",
            href: "/services/working-capital-advisory",
          },
          {
            label: "Business Valuation",
            href: "/services/business-valuation-pitch-financials",
          },
          { label: "PAN / TAN Application", href: "/services/pan-tan-application" },
          { label: "MCA Name Search Tool", href: "/tools/mca-name-search" },
        ],
      },
      {
        links: [
          { label: "20+ State Centers", href: "/locations" },
          {
            label: "ISO 9001:2015 Cert.",
            href: "/services/iso-9001-2015-certification",
          },
          {
            label: "Udyam / MSME Reg.",
            href: "/services/udyam-msme-registration",
          },
          { label: "Free Expert Call", action: "consult" },
        ],
      },
    ],
  },
  {
    id: "iso",
    label: "ISO",
    href: "/services?category=iso",
  },
  {
    id: "licenses",
    label: "Licenses",
    widthClass: "w-[490px]",
    align: "center",
    gridColsClass: "grid-cols-2",
    art: <LicensesShipArt />,
    columns: [
      {
        links: [
          {
            label: "FSSAI Food License",
            href: "/services/fssai-food-license",
          },
          {
            label: "Udyam / MSME Registration",
            href: "/services/udyam-msme-registration",
          },
          {
            label: "Shop & Establishment",
            href: "/services/shop-and-establishment-gumasta",
          },
        ],
      },
      {
        links: [
          { label: "Trade License", href: "/services/trade-license" },
          {
            label: "IEC (Import Export Code)",
            href: "/services/iec-import-export-code",
          },
          {
            label: "PF & ESIC Registration",
            href: "/services/pf-esic-registration",
          },
        ],
      },
    ],
  },
  {
    id: "tax-compliance",
    label: "Tax & Compliance",
    widthClass: "w-[820px]",
    align: "right",
    gridColsClass: "grid-cols-3",
    art: <TaxGstArt />,
    columns: [
      {
        heading: "GST",
        icon: "pie",
        links: [
          {
            label: "New GST Registration",
            href: "/services/new-gst-registration",
          },
          {
            label: "GST Return Filing",
            href: "/services/gst-return-filing",
          },
          { label: "GST LUT Filing", href: "/services/gst-lut-filing" },
          {
            label: "GST Amendment / Cancel",
            href: "/services/gst-amendment-cancellation",
          },
          { label: "GST Notice Reply", href: "/services/gst-notice-reply" },
        ],
      },
      {
        heading: "Income Tax & Accounting",
        icon: "pie",
        links: [
          { label: "ITR Filing", href: "/services/itr-filing" },
          {
            label: "TDS Return (24Q / 26Q)",
            href: "/services/tds-return-filing",
          },
          { label: "Tax Audit Support", href: "/services/tax-audit-support" },
          {
            label: "IT Notice Management",
            href: "/services/income-tax-notice-management",
          },
          {
            label: "Monthly Bookkeeping",
            href: "/services/monthly-bookkeeping",
          },
          {
            label: "Balance Sheet & P&L",
            href: "/services/balance-sheet-pnl-preparation",
          },
          {
            label: "Virtual Accountant",
            href: "/services/virtual-accountant-retainer",
          },
        ],
      },
      {
        heading: "Payroll & Statutory",
        icon: "pie",
        links: [
          {
            label: "PF & ESIC Registration",
            href: "/services/pf-esic-registration",
          },
          {
            label: "PAN / TAN Application",
            href: "/services/pan-tan-application",
          },
          {
            label: "Digital Signature (DSC)",
            href: "/services/digital-signature-certificate-dsc",
          },
        ],
      },
    ],
  },
  {
    id: "legal-advisory",
    label: "Legal & Advisory",
    widthClass: "w-[410px]",
    align: "right",
    gridColsClass: "grid-cols-1",
    art: <LegalHandshakeArt />,
    columns: [
      {
        links: [
          {
            label: "Legal Agreements & Drafting",
            href: "/services/legal-agreements-drafting",
          },
          { label: "GST Notice Reply", href: "/services/gst-notice-reply" },
          {
            label: "Income Tax Notice Mgmt",
            href: "/services/income-tax-notice-management",
          },
          {
            label: "CMA Data & Project Report",
            href: "/services/cma-data-project-report",
          },
          {
            label: "Working Capital Advisory",
            href: "/services/working-capital-advisory",
          },
          {
            label: "Business Valuation",
            href: "/services/business-valuation-pitch-financials",
          },
        ],
      },
    ],
  },
  {
    id: "business-tech",
    label: "Business Tech",
    href: "/services?category=digital-web-app",
  },
  {
    id: "all-services",
    label: "All Services",
    href: "/services",
  },
];

export function Header() {
  const pathname = usePathname();
  const {
    stateCode,
    stateName,
    city,
    pincode,
    isLocalized,
    isDetecting,
    activeCentersCount,
    setByState,
    setByPincode,
    resetToPanIndia,
    requestGeolocation,
  } = useLocation();
  const { openLeadModal } = useLeadModal();

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [showSecondaryNav, setShowSecondaryNav] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);

  const popoverRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setIsLocationOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenMenuId(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenuId(null);
        setIsLocationOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  const handleMenuEnter = (id: string) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenMenuId(id);
  };

  const handleMenuLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenuId(null);
    }, 120);
  };

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPinError(null);
    const clean = sanitizeDigits(pinInput, 6);
    if (!isValidPincode(clean)) {
      setPinError("Enter a valid 6-digit Indian pincode.");
      return;
    }
    setByPincode(clean);
    setPinInput("");
    setIsLocationOpen(false);
  };

  const pillLabel = isLocalized
    ? pincode
      ? `${city} · ${pincode}`
      : stateName
    : "Select State / Pincode";

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* ================================================================= */}
      {/* Tier 1: Top Utility Bar (#121f2f, height 42px)                    */}
      {/* ================================================================= */}
      <div className="w-full bg-[#121f2f] text-white">
        <div className="mx-auto flex h-[42px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: ISO Badge + Phone + Email */}
          <div className="flex min-w-0 items-center gap-3">
            <span className="hidden sm:inline-flex">
              <IsoSealBadge />
            </span>
            <a
              href={`tel:${BRAND_CONFIG.supportPhone}`}
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-normal text-white transition-colors duration-200 hover:text-emerald-400"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{BRAND_CONFIG.supportPhone}</span>
            </a>
            <a
              href={`mailto:${BRAND_CONFIG.supportEmail}`}
              className="hidden items-center gap-1.5 text-[13px] font-normal text-white transition-colors duration-200 hover:text-emerald-400 sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{BRAND_CONFIG.supportEmail}</span>
            </a>
          </div>

          {/* Right: Location Switcher + Quick WhatsApp link */}
          <div className="flex shrink-0 items-center gap-4">
            {/* Preserved State / Pincode Switcher Popover */}
            <div className="relative" ref={popoverRef}>
              <button
                type="button"
                onClick={() => setIsLocationOpen((v) => !v)}
                aria-expanded={isLocationOpen}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-orange-200 transition-colors hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span className="max-w-[125px] truncate sm:max-w-[180px]">
                  {pillLabel}
                </span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-80" />
              </button>

              {isLocationOpen ? (
                <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-[300px] overflow-hidden rounded-xl border border-orange-200/80 bg-white text-navy-900 shadow-2xl sm:w-[340px]">
                  <div className="border-b border-orange-100 bg-orange-50/70 px-4 py-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
                        State / Pincode Switcher
                      </p>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        {activeCentersCount} Active
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Personalize greeting &amp; match your nearest local office.
                    </p>
                  </div>

                  <div className="space-y-3 p-3.5">
                    <form onSubmit={handlePincodeSubmit} className="space-y-1.5">
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="Enter 6-digit pincode"
                          value={pinInput}
                          onChange={(e) => {
                            setPinInput(sanitizeDigits(e.target.value, 6));
                            setPinError(null);
                          }}
                          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-navy-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
                        />
                        <button
                          type="submit"
                          className="shrink-0 rounded-lg bg-navy-900 px-3 py-2 text-xs font-semibold text-white hover:bg-navy-800"
                        >
                          Apply
                        </button>
                      </div>
                      {pinError ? (
                        <p className="text-[11px] font-medium text-rose-600">
                          {pinError}
                        </p>
                      ) : null}
                    </form>

                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          await requestGeolocation();
                          setIsLocationOpen(false);
                        }}
                        disabled={isDetecting}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-100 disabled:opacity-60"
                      >
                        <LocateFixed className="h-3.5 w-3.5" />
                        {isDetecting ? "Detecting..." : "Detect my location"}
                      </button>
                      {isLocalized ? (
                        <button
                          type="button"
                          onClick={() => {
                            resetToPanIndia();
                            setIsLocationOpen(false);
                          }}
                          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                        >
                          Pan-India
                        </button>
                      ) : null}
                    </div>

                    <div>
                      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Select State (20+ Coverage)
                      </p>
                      <div className="grid max-h-52 grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                        {STATE_COVERAGES.map((st) => {
                          const selected = st.stateCode === stateCode;
                          return (
                            <button
                              key={st.stateCode}
                              type="button"
                              onClick={() => {
                                setByState(st.stateCode);
                                setIsLocationOpen(false);
                              }}
                              className={cn(
                                "flex flex-col items-start rounded-lg border px-2.5 py-1.5 text-left transition",
                                selected
                                  ? "border-brand-600 bg-brand-50 text-brand-900"
                                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                              )}
                            >
                              <span className="text-xs font-semibold leading-tight">
                                {st.stateName}
                              </span>
                              <span className="text-[10px] text-slate-500">
                                {st.activeCenters}{" "}
                                {st.activeCenters === 1 ? "center" : "centers"}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() =>
                openLeadModal({ serviceName: "General Compliance Consultation" })
              }
              className="hidden items-center gap-1.5 rounded-full bg-wa-600 px-3.5 py-1.5 text-[12px] font-semibold text-white transition hover:bg-wa-700 md:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Talk on WhatsApp</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* Tier 2: Main White Navigation Bar (#ffffff, height 66px)          */}
      {/* ================================================================= */}
      <div className="w-full border-b border-orange-200/80 bg-[#fffdfb] shadow-[0_2px_10px_rgba(240,105,6,0.08)]">
        <div className="mx-auto flex h-[66px] max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Logo */}
          <Link href="/" className="shrink-0 rounded-lg">
            <BrandLogo variant="dark" />
          </Link>

          {/* Right: Desktop Nav Items + 3-Dot Toggle */}
          <div className="hidden items-center lg:flex">
            {!showSecondaryNav ? (
              <nav
                aria-label="Services navigation"
                className="flex items-center"
                onMouseLeave={handleMenuLeave}
              >
                {PRIMARY_NAV_ITEMS.map((item, idx) => {
                  const hasDropdown = Boolean(item.columns?.length);
                  const isOpen = openMenuId === item.id;
                  const isActiveDirect =
                    item.href &&
                    (item.href === "/services"
                      ? pathname === "/services"
                      : pathname.startsWith(item.href.split("?")[0]));

                  return (
                    <div
                      key={item.id}
                      className="relative flex items-center"
                      onMouseEnter={() =>
                        hasDropdown ? handleMenuEnter(item.id) : setOpenMenuId(null)
                      }
                    >
                      {/* Orange vertical divider (#f06906, 1px × 20px) */}
                      {idx > 0 ? (
                        <span
                          aria-hidden="true"
                          className="h-[20px] w-[1px] shrink-0 bg-[#f06906]"
                        />
                      ) : null}

                      {hasDropdown ? (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId((prev) =>
                              prev === item.id ? null : item.id
                            )
                          }
                          aria-expanded={isOpen}
                          className={cn(
                            "inline-flex h-[66px] items-center gap-1 whitespace-nowrap px-2.5 text-[13px] font-medium text-[#2d3133] transition-colors xl:px-3",
                            isOpen ? "bg-orange-50 text-black" : "hover:bg-orange-50"
                          )}
                        >
                          <span>{item.label}</span>
                          <span
                            aria-hidden="true"
                            className="ml-0.5 inline-block h-0 w-0 border-x-[4px] border-t-[4px] border-x-transparent border-t-[#2d3133]"
                          />
                        </button>
                      ) : (
                        <Link
                          href={item.href || "/services"}
                          className={cn(
                            "inline-flex h-[66px] items-center whitespace-nowrap px-2.5 text-[13px] font-medium text-[#2d3133] transition-colors hover:bg-orange-50 xl:px-3",
                            isActiveDirect && "font-semibold text-[#d95600]"
                          )}
                        >
                          {item.label}
                        </Link>
                      )}

                      {/* Mega-Menu Dropdown Card */}
                      {hasDropdown && isOpen ? (
                        <div
                          onMouseEnter={() => handleMenuEnter(item.id)}
                          onMouseLeave={handleMenuLeave}
                          className={cn(
                            "absolute top-full z-50 pt-[1px]",
                            item.align === "right"
                              ? "right-0"
                              : "left-1/2 -translate-x-1/2"
                          )}
                        >
                          {/* Top pointer triangle */}
                          <div
                            aria-hidden="true"
                            className={cn(
                              "relative h-0 w-0",
                              item.align === "right" ? "ml-auto mr-14" : "mx-auto"
                            )}
                          >
                            <span className="absolute -left-[7px] -top-[7px] h-0 w-0 border-x-[7px] border-b-[7px] border-x-transparent border-b-[#cccccc]" />
                            <span className="absolute -left-[6px] -top-[6px] h-0 w-0 border-x-[6px] border-b-[6px] border-x-transparent border-b-white" />
                          </div>

                          <div
                            className={cn(
                              "relative min-h-[275px] overflow-hidden rounded-2xl border border-border-subtle bg-white p-[18px] pb-14 shadow-[var(--shadow-elevated)]",
                              item.widthClass || "w-[440px]"
                            )}
                          >
                            {/* Decorative bottom-right peach/coral wave */}
                            <SubmenuWaveBg idSuffix={item.id} />

                            {/* Category-specific flat vector illustration */}
                            {item.art ? (
                              <div className="pointer-events-none absolute bottom-1 right-2 z-0">
                                {item.art}
                              </div>
                            ) : null}

                            {/* Columns & links */}
                            <div
                              className={cn(
                                "relative z-10 grid gap-x-4 gap-y-2",
                                item.gridColsClass || "grid-cols-2"
                              )}
                            >
                              {item.columns?.map((col, colIdx) => (
                                <div key={colIdx} className="min-w-0">
                                  {col.heading ? (
                                    <h3 className="mb-2 flex items-center gap-2 text-[12px] font-bold text-[#d95600]">
                                      {col.icon === "briefcase" ? (
                                        <Briefcase className="h-4 w-4 shrink-0 text-wa-600" />
                                      ) : (
                                        <PieChart className="h-4 w-4 shrink-0 text-wa-600" />
                                      )}
                                      <span>{col.heading}</span>
                                    </h3>
                                  ) : null}

                                  <ul className="space-y-1">
                                    {col.links.map((link) => (
                                      <li key={link.label}>
                                        {link.action === "consult" ? (
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setOpenMenuId(null);
                                              openLeadModal({
                                                serviceName:
                                                  "Free Business Compliance Consultation",
                                              });
                                            }}
                                            className="oli-link-swipe block w-full rounded-lg px-2.5 py-1.5 text-left text-[13.5px] font-normal leading-snug text-navy-900"
                                          >
                                            {link.label}
                                          </button>
                                        ) : (
                                          <Link
                                            href={link.href || "/services"}
                                            onClick={() => setOpenMenuId(null)}
                                            className="oli-link-swipe block rounded-lg px-2.5 py-1.5 text-[13.5px] font-normal leading-snug text-navy-900"
                                          >
                                            {link.label}
                                          </Link>
                                        )}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </nav>
            ) : (
              /* Secondary Utility Nav State (triggered by 3-dot toggle) */
              <nav aria-label="Secondary navigation" className="flex items-center">
                {SECONDARY_LINKS.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "inline-flex h-[66px] items-center whitespace-nowrap px-3.5 text-[13px] font-medium transition-colors hover:bg-orange-50",
                        active ? "font-semibold text-[#d95600]" : "text-[#2d3133]"
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            )}

            {/* 3-Dot Overflow Toggle Button (.extra_menu) */}
            <button
              type="button"
              onClick={() => {
                setOpenMenuId(null);
                setShowSecondaryNav((v) => !v);
              }}
              aria-label={
                showSecondaryNav
                  ? "Show service menus"
                  : "Show company & utility links"
              }
              title={
                showSecondaryNav ? "Back to Services Menu" : "More Links"
              }
              className={cn(
                "ml-2.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-white shadow-[var(--shadow-card)] transition hover:border-brand-300",
                showSecondaryNav
                  ? "text-brand-600"
                  : "text-slate-600 hover:text-brand-600"
              )}
            >
              <MoreVertical className="h-[18px] w-[18px]" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-wa-600 hover:bg-wa-50 lg:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <span className="flex flex-col gap-[5px]" aria-hidden="true">
                <span className="block h-[3px] w-[24px] rounded-full bg-wa-600" />
                <span className="block h-[3px] w-[24px] rounded-full bg-wa-600" />
                <span className="block h-[3px] w-[24px] rounded-full bg-wa-600" />
              </span>
            )}
          </button>
        </div>
      </div>

      {/* ================================================================= */}
      {/* Mobile Accordion Navigation Drawer                                */}
      {/* ================================================================= */}
      {isMobileMenuOpen ? (
        <div className="max-h-[calc(100vh-108px)] overflow-y-auto border-b border-orange-200/80 bg-[#fffdfb] px-4 pb-6 pt-3 shadow-xl lg:hidden">
          <div className="divide-y divide-orange-100">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.columns?.length);
              const isExpanded = mobileAccordion === item.id;

              if (!hasDropdown) {
                return (
                  <Link
                    key={item.id}
                    href={item.href || "/services"}
                    className="block py-3 text-sm font-semibold text-[#2d3133]"
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    className="flex w-full items-center justify-between py-2.5 text-left text-sm font-semibold text-[#2d3133]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-slate-400 transition-transform",
                        isExpanded && "rotate-180 text-[#ef6906]"
                      )}
                    />
                  </button>
                  {isExpanded ? (
                    <div className="space-y-3 pb-3 pl-2">
                      {item.columns?.map((col, idx) => (
                        <div key={idx}>
                          {col.heading ? (
                            <p className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#d95600]">
                              {col.icon === "briefcase" ? (
                                <Briefcase className="h-3.5 w-3.5 text-wa-600" />
                              ) : (
                                <PieChart className="h-3.5 w-3.5 text-wa-600" />
                              )}
                              {col.heading}
                            </p>
                          ) : null}
                          <ul className="space-y-1 pl-1">
                            {col.links.map((link) => (
                              <li key={link.label}>
                                {link.action === "consult" ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setIsMobileMenuOpen(false);
                                      openLeadModal({
                                        serviceName:
                                          "Free Business Compliance Consultation",
                                      });
                                    }}
                                    className="flex min-h-[44px] w-full items-center py-2 text-left text-sm text-slate-700 hover:text-brand-600"
                                  >
                                    {link.label}
                                  </button>
                                ) : (
                                  <Link
                                    href={link.href || "/services"}
                                    className="flex min-h-[44px] items-center py-2 text-sm text-slate-700 hover:text-brand-600"
                                  >
                                    {link.label}
                                  </Link>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-4 border-t border-orange-200/70 pt-3">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Company &amp; Tools
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {SECONDARY_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex min-h-[44px] items-center rounded-xl bg-surface-tinted px-3 py-2 text-xs font-medium text-slate-700 hover:bg-brand-100/70"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              openLeadModal({ serviceName: "General Compliance Consultation" });
            }}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-wa-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-wa-700"
          >
            <MessageCircle className="h-4 w-4" />
            Talk on WhatsApp
          </button>
        </div>
      ) : null}
    </header>
  );
}
