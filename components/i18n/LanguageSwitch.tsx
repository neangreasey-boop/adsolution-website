"use client";

import { applyLang, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useLang } from "./useLang";

const options: { value: Lang; label: string; aria: string }[] = [
  { value: "en", label: "EN", aria: "English" },
  { value: "km", label: "ខ្មែរ", aria: "ភាសាខ្មែរ (Khmer)" },
];

/** EN | ខ្មែរ segmented switch. */
export function LanguageSwitch({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const lang = useLang();
  const dark = tone === "dark";
  return (
    <div
      role="group"
      aria-label="Language / ភាសា"
      className={cn(
        "inline-flex h-9 items-center rounded-md border p-0.5 text-[13px] font-semibold",
        dark ? "border-white/20 bg-white/5" : "border-line bg-white",
        className,
      )}
    >
      {options.map((o) => {
        const active = o.value === lang;
        return (
          <button
            key={o.value}
            type="button"
            lang={o.value}
            aria-pressed={active}
            aria-label={o.aria}
            onClick={() => !active && applyLang(o.value)}
            className={cn(
              "h-full rounded-[5px] px-2.5 transition-colors duration-200",
              o.value === "km" && "font-khmer",
              active
                ? "bg-brand-500 text-white"
                : dark
                  ? "text-white/70 hover:text-white"
                  : "text-muted hover:text-ink",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
