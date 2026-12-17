import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Download,
  Check,
  Monitor,
  Tag,
  FileText,
  Info,
  Mail,
  PlayCircle,
  BookOpen,
  ShieldCheck,
} from "lucide-react";
import { detailApps, getApp } from "@/lib/data/apps";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { AppIcon } from "@/components/apps/AppIcon";
import { LicenseBadge } from "@/components/apps/LicenseBadge";
import { DemoVideo } from "@/components/apps/DemoVideo";

export const dynamicParams = false;

export function generateStaticParams() {
  return detailApps.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) return {};
  const priceNote = app.license.type === "trial" ? `${app.license.label}.` : app.license.type === "free" ? "Free download." : "";
  return {
    title: `${app.name} — ${app.tagline}`,
    description: `${app.summary.split(". ")[0]}. ${priceNote}`.trim(),
    alternates: { canonical: `/apps/${app.slug}` },
    openGraph: {
      title: `${app.name} — ${app.tagline}`,
      description: app.summary,
      url: `${site.url}/apps/${app.slug}`,
    },
  };
}

const sections = [
  { id: "demo", label: "Demo", icon: PlayCircle },
  { id: "docs", label: "Documentation", icon: BookOpen },
  { id: "download", label: "Download", icon: Download },
];

export default async function AppDetailPage({ params }: Props) {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app || app.externalPage || app.status !== "available") notFound();

  const hasLinks = app.downloads.some((d) => d.url);
  const requestHref = `mailto:${site.email}?subject=${encodeURIComponent(`Download request: ${app.name}`)}`;

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    description: app.summary,
    applicationCategory: app.category === "Video & AI" ? "MultimediaApplication" : "UtilitiesApplication",
    operatingSystem: app.platforms.join(", "),
    ...(app.version ? { softwareVersion: app.version } : {}),
    url: `${site.url}/apps/${app.slug}`,
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-navy-950 pb-14 pt-28 text-white sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-40">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top_left,black_10%,transparent_70%)]" />
        <div className="pointer-events-none absolute -right-32 top-0 h-[26rem] w-[26rem] rounded-full bg-brand-600/25 blur-[130px]" />
        <Container className="relative">
          <Link
            href="/apps"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/60 transition hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden /> All REASEY apps
          </Link>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
            <AppIcon app={app} size={96} priority className="rounded-2xl ring-1 ring-white/10" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <LicenseBadge app={app} tone="dark" />
                <span className="text-xs font-medium uppercase tracking-wider text-white/45">{app.category}</span>
              </div>
              <h1 className="mt-3 text-4xl text-white sm:text-5xl">{app.name}</h1>
              <p className="mt-2 text-lg font-medium text-brand-300">{app.tagline}</p>
            </div>
          </div>

          <p className="mt-7 max-w-3xl text-pretty text-lg leading-relaxed text-white/65">{app.summary}</p>

          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {app.version && (
              <div className="flex items-center gap-2 text-white/70">
                <Tag className="size-4 text-brand-300" aria-hidden />
                <dt className="sr-only">Version</dt>
                <dd>Version {app.version}</dd>
              </div>
            )}
            {app.platforms.length > 0 && (
              <div className="flex items-center gap-2 text-white/70">
                <Monitor className="size-4 text-brand-300" aria-hidden />
                <dt className="sr-only">Platform</dt>
                <dd>{app.platforms.join(", ")}</dd>
              </div>
            )}
            <div className="flex items-center gap-2 text-white/70">
              <ShieldCheck className="size-4 text-brand-300" aria-hidden />
              <dt className="sr-only">Licence</dt>
              <dd>{app.license.label}</dd>
            </div>
          </dl>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#download" size="lg">
              <Download className="size-4" aria-hidden />
              {app.license.type === "trial" ? "Download free trial" : "Download free"}
            </Button>
            <Button href="#demo" size="lg" variant="outline-light">
              <PlayCircle className="size-4" aria-hidden /> Watch demo
            </Button>
          </div>
        </Container>
      </section>

      {/* ---------- In-page nav ---------- */}
      <nav aria-label={`${app.name} sections`} className="sticky top-[72px] z-30 border-b border-line bg-white/90 backdrop-blur-xl">
        <Container>
          <ul className="-mx-2 flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-muted transition hover:bg-surface hover:text-ink"
                >
                  <s.icon className="size-4 text-brand-500" aria-hidden />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {/* ---------- Demo ---------- */}
      <section id="demo" className="scroll-mt-32 py-16 sm:py-20">
        <Container>
          <Reveal className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="eyebrow">Demo</p>
              <h2 className="mt-4 text-3xl sm:text-4xl">See it in action.</h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted">
                Watch how {app.name} works before you download.
              </p>
            </div>
            <div className="lg:col-span-8">
              <DemoVideo youtubeId={app.demo?.youtubeId} title={app.demo?.title} appName={app.name} />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ---------- Documentation ---------- */}
      <section id="docs" className="scroll-mt-32 bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Documentation</p>
              <h2 className="mt-4 text-3xl sm:text-4xl">Features &amp; guide.</h2>
            </div>
            {app.guidePdf && (
              <Button href={app.guidePdf} variant="secondary">
                <FileText className="size-4" aria-hidden /> User guide (PDF)
              </Button>
            )}
          </Reveal>

          {/* Features */}
          <h3 className="mt-12 text-xs font-semibold uppercase tracking-[0.18em] text-muted">Key features</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {app.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 60} className="h-full">
                <div className="card h-full p-6">
                  <span className="flex size-8 items-center justify-center rounded-md bg-brand-500 text-white">
                    <Check className="size-4" strokeWidth={3} aria-hidden />
                  </span>
                  <h4 className="mt-4 text-base font-bold">{f.title}</h4>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{f.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Getting started */}
            <div className="lg:col-span-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Quick start</h3>
              <ol className="mt-5 space-y-3">
                {app.gettingStarted.map((s, i) => (
                  <Reveal as="li" key={s.title} delay={i * 60} className="flex gap-4 rounded-xl border border-line bg-white p-5">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-navy-950 font-display text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h4 className="font-bold">{s.title}</h4>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{s.description}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>

            {/* Requirements + licence */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal className="rounded-xl border border-line bg-white p-6">
                <h3 className="flex items-center gap-2 font-bold">
                  <Monitor className="size-4 text-brand-500" aria-hidden /> System requirements
                </h3>
                <ul className="mt-4 space-y-2 text-[14.5px] text-ink/80">
                  {app.requirements.map((r) => (
                    <li key={r} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500" />
                      {r}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={80} className="rounded-xl bg-navy-950 p-6 text-white">
                <h3 className="flex items-center gap-2 font-bold text-white">
                  <ShieldCheck className="size-4 text-brand-300" aria-hidden /> Licence: {app.license.label}
                </h3>
                <ul className="mt-4 space-y-2 text-[14.5px] text-white/75">
                  {app.license.details.map((d) => (
                    <li key={d} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-400" />
                      {d}
                    </li>
                  ))}
                </ul>
                {app.license.type === "trial" && (
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(`Licence: ${app.name}`)}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 hover:text-white"
                  >
                    <Mail className="size-4" aria-hidden /> Ask about a licence
                  </a>
                )}
              </Reveal>

              {app.notes && app.notes.length > 0 && (
                <Reveal delay={120} className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
                  <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
                  <div className="space-y-2">
                    {app.notes.map((n) => (
                      <p key={n}>{n}</p>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Download ---------- */}
      <section id="download" className="scroll-mt-32 py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Download</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">
              {app.license.type === "trial" ? "Start your free trial." : "Download for free."}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted">
              Choose the installer, or the portable version that runs without installing.
              {app.license.type === "trial" && " The trial starts inside the app after you install it."}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {app.downloads.map((d, i) => (
              <Reveal key={d.fileName} delay={i * 80}>
                <div className="card flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                        {d.kind === "portable" ? "Portable" : d.kind === "installer" ? "Installer" : "Download"}
                      </p>
                      <h3 className="mt-2 text-xl font-bold">{d.label}</h3>
                    </div>
                    <span className="flex size-11 items-center justify-center rounded-lg bg-navy-950 text-white">
                      <Download className="size-5" aria-hidden />
                    </span>
                  </div>
                  <dl className="mt-5 space-y-1.5 text-sm">
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 text-muted">File</dt>
                      <dd className="break-all font-medium">{d.fileName}</dd>
                    </div>
                    {d.size && (
                      <div className="flex gap-2">
                        <dt className="w-16 shrink-0 text-muted">Size</dt>
                        <dd className="font-medium">{d.size}</dd>
                      </div>
                    )}
                    {app.version && (
                      <div className="flex gap-2">
                        <dt className="w-16 shrink-0 text-muted">Version</dt>
                        <dd className="font-medium">{app.version}</dd>
                      </div>
                    )}
                  </dl>
                  <div className="mt-auto pt-7">
                    {d.url ? (
                      <Button href={d.url} size="lg" className="w-full">
                        <Download className="size-4" aria-hidden /> Download {d.kind === "portable" ? "portable" : "installer"}
                      </Button>
                    ) : (
                      <div>
                        <span
                          aria-disabled="true"
                          className="flex h-13 w-full cursor-not-allowed items-center justify-center rounded-md border border-dashed border-line bg-surface text-[15px] font-semibold text-muted"
                        >
                          Download link coming soon
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {!hasLinks && (
            <Reveal delay={120} className="mt-6">
              <p className="flex flex-col gap-3 rounded-lg border border-line bg-surface px-5 py-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
                <span>Download links are being prepared. Want it now? Ask us and we&apos;ll send you the file.</span>
                <a href={requestHref} className="inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700">
                  <Mail className="size-4" aria-hidden /> Request download
                </a>
              </p>
            </Reveal>
          )}

          <Reveal delay={160} className="mt-10 text-sm text-muted">
            <p>
              Download {app.name} only from adsolution.men. Need help installing? Contact{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-brand-600 hover:underline">
                {site.email}
              </a>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
    </>
  );
}
