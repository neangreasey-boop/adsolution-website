import type { AppEntry } from "@/lib/data/apps";
import { cn } from "@/lib/utils";
import { T } from "@/components/i18n/T";

const styles = {
  free: "border-emerald-200 bg-emerald-50 text-emerald-700",
  trial: "border-amber-200 bg-amber-50 text-amber-800",
  web: "border-brand-200 bg-brand-50 text-brand-700",
  soon: "border-line bg-surface text-muted",
};

const darkStyles = {
  free: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  trial: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  web: "border-brand-400/30 bg-brand-500/10 text-brand-300",
  soon: "border-white/15 bg-white/5 text-white/60",
};

export function LicenseBadge({
  app,
  tone = "light",
  className,
}: {
  app: AppEntry;
  tone?: "light" | "dark";
  className?: string;
}) {
  const key = app.status === "coming-soon" ? "soon" : app.license.type;
  const map = tone === "dark" ? darkStyles : styles;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider",
        map[key],
        className,
      )}
    >
      {app.status === "coming-soon" ? (
        <T en="Coming soon" km="មកដល់ឆាប់ៗ" />
      ) : (
        <T en={app.license.label} km={app.km?.licenseLabel} />
      )}
    </span>
  );
}
