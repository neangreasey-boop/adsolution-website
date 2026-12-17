import Image from "next/image";
import { AppWindow } from "lucide-react";
import type { AppEntry } from "@/lib/data/apps";
import { cn } from "@/lib/utils";

/** App icon with a neutral fallback when no icon file exists yet. */
export function AppIcon({
  app,
  size = 56,
  className,
  priority = false,
}: {
  app: AppEntry;
  size?: number;
  className?: string;
  priority?: boolean;
}) {
  if (app.icon) {
    return (
      <Image
        src={app.icon}
        alt=""
        width={size}
        height={size}
        priority={priority}
        className={cn("shrink-0 rounded-xl object-contain", className)}
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl bg-navy-950 text-white",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <AppWindow style={{ width: size * 0.45, height: size * 0.45 }} strokeWidth={1.5} />
    </span>
  );
}
