import React from "react";

export function ServicesGridSkeleton() {
  return (
    <div
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
      aria-busy="true"
      aria-label="Loading services catalog"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="h-11 flex-1 animate-pulse rounded-xl bg-brand-100/70" />
        <div className="h-11 w-full animate-pulse rounded-xl bg-brand-100/70 sm:w-44" />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="space-y-2 rounded-2xl border border-border-subtle bg-surface-tinted p-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-9 w-full animate-pulse rounded-xl bg-brand-100/60"
              />
            ))}
          </div>
        </aside>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex h-56 flex-col justify-between rounded-2xl border border-border-subtle bg-white p-5 shadow-[var(--shadow-card)]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-5 w-20 animate-pulse rounded-full bg-brand-100/70" />
                  <div className="h-5 w-16 animate-pulse rounded-full bg-emerald-100/70" />
                </div>
                <div className="h-5 w-4/5 animate-pulse rounded-lg bg-slate-200/80" />
                <div className="h-4 w-full animate-pulse rounded-lg bg-slate-100" />
                <div className="h-4 w-2/3 animate-pulse rounded-lg bg-slate-100" />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-4">
                <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
                <div className="h-10 animate-pulse rounded-xl bg-emerald-100/80" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LocationsGridSkeleton() {
  return (
    <div
      className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
      aria-busy="true"
      aria-label="Loading 20+ state service centers"
    >
      <div className="grid gap-4 rounded-2xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] lg:grid-cols-12">
        <div className="h-11 animate-pulse rounded-xl bg-brand-100/70 lg:col-span-5" />
        <div className="h-11 animate-pulse rounded-xl bg-brand-100/70 lg:col-span-3" />
        <div className="h-11 animate-pulse rounded-xl bg-brand-100/70 lg:col-span-4" />
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex h-56 flex-col justify-between rounded-2xl border border-border-subtle bg-white p-5 shadow-[var(--shadow-card)]"
          >
            <div className="space-y-3">
              <div className="h-5 w-32 animate-pulse rounded-full bg-brand-100/70" />
              <div className="h-5 w-3/4 animate-pulse rounded-lg bg-slate-200/80" />
              <div className="h-4 w-full animate-pulse rounded-lg bg-slate-100" />
              <div className="h-4 w-2/3 animate-pulse rounded-lg bg-slate-100" />
            </div>
            <div className="h-10 w-full animate-pulse rounded-xl bg-emerald-100/80" />
          </div>
        ))}
      </div>
    </div>
  );
}
