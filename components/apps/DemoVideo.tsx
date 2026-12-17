"use client";

import { useState } from "react";
import { Play, Clapperboard } from "lucide-react";
import { T } from "@/components/i18n/T";

/**
 * Click-to-load YouTube player. Nothing is loaded from YouTube until the
 * visitor presses play (keeps pages fast and avoids third-party requests).
 * Uses the privacy-enhanced youtube-nocookie.com domain.
 */
export function DemoVideo({
  youtubeId,
  title,
  appName,
}: {
  youtubeId?: string;
  title?: string;
  appName: string;
}) {
  const [playing, setPlaying] = useState(false);
  const label = title || `${appName} demo`;

  if (!youtubeId) {
    return (
      <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-white/15 bg-navy-900 text-center text-white">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" />
        <Clapperboard className="relative size-10 text-brand-300" strokeWidth={1.5} aria-hidden />
        <p className="relative mt-4 font-display text-lg font-semibold"><T en="Demo video coming soon" km="វីដេអូបង្ហាញ នឹងមកដល់ឆាប់ៗ" /></p>
        <p className="relative mt-1 max-w-sm px-6 text-sm text-white/55">
          <T en={`A walkthrough of ${appName} will be published here.`} km={`វីដេអូណែនាំការប្រើប្រាស់ ${appName} នឹងត្រូវបានដាក់នៅទីនេះ។`} />
        </p>
      </div>
    );
  }

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0`}
          title={label}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-navy-950"
      aria-label={`Play video: ${label}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${encodeURIComponent(youtubeId)}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover opacity-80 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-90"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
      <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-500 text-white shadow-[0_10px_30px_-8px_rgb(37_99_235/0.8)] transition-transform duration-300 group-hover:scale-110 sm:size-20">
        <Play className="ml-1 size-7 fill-current sm:size-8" aria-hidden />
      </span>
      <span className="absolute bottom-4 left-4 right-4 text-left text-sm font-semibold text-white sm:text-base">
        {label}
      </span>
    </button>
  );
}
