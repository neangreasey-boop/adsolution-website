import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { appHref, type AppEntry } from "@/lib/data/apps";
import { cn } from "@/lib/utils";
import { AppIcon } from "./AppIcon";
import { LicenseBadge } from "./LicenseBadge";
import { T } from "@/components/i18n/T";

export function AppCard({ app, className }: { app: AppEntry; className?: string }) {
  const soon = app.status === "coming-soon";
  const body = (
    <>
      <div className="flex items-start justify-between gap-4">
        <AppIcon app={app} size={56} />
        <LicenseBadge app={app} />
      </div>
      <h3 className="mt-5 text-lg font-bold">{app.name}</h3>
      <p className="mt-1 text-sm font-medium text-brand-600"><T en={app.tagline} km={app.km?.tagline} /></p>
      <p className="clamp-3 mt-3 text-[14.5px] leading-relaxed text-muted"><T en={app.summary} km={app.km?.summary} /></p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <p className="text-xs text-muted">
          {[app.category, app.platforms.join(" · "), app.version && `v${app.version}`]
            .filter(Boolean)
            .join(" · ")}
        </p>
        {!soon && (
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
            {app.externalPage ? (
              <T en="Learn more" km="ស្វែងយល់បន្ថែម" />
            ) : (
              <T en="Details & download" km="ព័ត៌មាន និងទាញយក" />
            )}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </span>
        )}
      </div>
    </>
  );

  const base = "card group flex h-full flex-col p-6 sm:p-7";
  if (soon) {
    return <article className={cn(base, "opacity-75", className)}>{body}</article>;
  }
  return (
    <Link
      href={appHref(app)}
      className={cn(base, "card-hover", className)}
      aria-label={`${app.name} — ${app.externalPage ? "learn more" : "details and download"}`}
    >
      {body}
    </Link>
  );
}
