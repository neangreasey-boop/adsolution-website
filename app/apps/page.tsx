import type { Metadata } from "next";
import { Download, Clapperboard, BookOpen } from "lucide-react";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { AppCatalog } from "@/components/apps/AppCatalog";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "REASEY Apps — Download",
  description:
    "Download REASEY desktop apps by ADSolution: REASEY Dubber Pro (7-day free trial), REASEY Converter and REASEY RenameFlow (free). Demo videos and documentation for every app.",
  alternates: { canonical: "/apps" },
};

const highlights = [
  { icon: Download, title: "Free & trial downloads", text: "Some apps are completely free; others include a free trial before you need a licence." },
  { icon: Clapperboard, title: "Demo videos", text: "Each app page has a demo video so you can see the features before you install." },
  { icon: BookOpen, title: "Documentation", text: "Features, system requirements and a quick-start guide for every app." },
];

export default function AppsPage() {
  return (
    <>
      <PageHeader
        eyebrow="REASEY Apps"
        title="Software Built by ADSolution."
        description="Desktop and web tools for content creators and businesses — video dubbing, PDF and document tools, file management and social media publishing. Try them free."
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="flex gap-4 bg-white p-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
                  <h.icon className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h2 className="text-[15px] font-bold">{h.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{h.text}</p>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={80} className="mt-14">
            <AppCatalog />
          </Reveal>

          <Reveal delay={120} className="mt-10">
            <p className="rounded-lg border border-dashed border-line bg-surface px-5 py-4 text-sm text-muted">
              More REASEY applications will be added here as they are released.
              Questions about an app or a licence? Email{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-brand-600 underline-offset-2 hover:underline">
                {site.email}
              </a>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      <CTASection
        title="Need a Custom Tool for Your Business?"
        description="ADSolution builds digital tools and automation around the way your team works. Tell us what you need."
        primary={{ label: "Talk to ADSolution", href: "/contact" }}
        secondary={{ label: "Digital Tools & Automation", href: "/services#digital-tools-automation" }}
      />
    </>
  );
}
