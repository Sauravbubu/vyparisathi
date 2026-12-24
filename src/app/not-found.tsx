import React from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <span className="rounded-full bg-cobalt-50 px-3 py-1 text-xs font-bold text-cobalt-700">
        404 · Page Not Found
      </span>
      <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy-900 sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-2 text-sm text-slate-600 sm:text-base">
        Explore our 38+ compliance services or connect with your nearest local service point across 20+ Indian states.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50"
        >
          <Search className="h-4 w-4 text-cobalt-600" />
          Browse Services
        </Link>
        <Link
          href="/locations"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50"
        >
          <MapPin className="h-4 w-4 text-emerald-600" />
          20+ State Centers
        </Link>
      </div>
    </div>
  );
}
