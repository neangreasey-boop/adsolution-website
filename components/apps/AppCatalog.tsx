"use client";

import { useState } from "react";
import { apps, licenseFilters, type LicenseFilterKey } from "@/lib/data/apps";
import { cn } from "@/lib/utils";
import { AppCard } from "./AppCard";
import { T } from "@/components/i18n/T";

/** Filterable app grid (All / Free / Free trial). */
export function AppCatalog() {
  const [filter, setFilter] = useState<LicenseFilterKey>("all");
  const list = apps.filter(
    (a) => filter === "all" || (a.status === "available" && a.license.type === filter),
  );

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter apps by licence"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0 [scrollbar-width:none]"
      >
        {licenseFilters.map((f) => {
          const selected = f.key === filter;
          return (
            <button
              key={f.key}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setFilter(f.key)}
              className={cn(
                "shrink-0 rounded-md border px-4 py-2 text-sm font-medium transition-all duration-300",
                selected
                  ? "border-navy-950 bg-navy-950 text-white"
                  : "border-line bg-white text-muted hover:border-brand-300 hover:text-ink",
              )}
            >
              <T en={f.label} km={f.km} />
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => (
          <div key={`${filter}-${a.slug}`} className="animate-hero">
            <AppCard app={a} />
          </div>
        ))}
      </div>
    </div>
  );
}
