import { Check } from "lucide-react";
import { services } from "@/lib/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { T } from "@/components/i18n/T";

/**
 * "What We Can Do" — shown on the Portfolio page while no real client
 * projects are published. Lists real capabilities only; no invented work.
 */
export function CapabilitiesSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader
          eyebrow={<T en="What We Can Do" km="អ្វីដែលយើងអាចធ្វើបាន" />}
          title={<T en="Our Capabilities." km="សមត្ថភាពរបស់យើង។" />}
          description={
            <T
              en="Case studies from client projects will be published here as they become available. Until then, this is the work ADSolution delivers across six service areas."
              km="ករណីសិក្សាពីគម្រោងអតិថិជន នឹងត្រូវបានផ្សព្វផ្សាយនៅទីនេះ នៅពេលមានរួចរាល់។ រហូតដល់ពេលនោះ នេះគឺជាការងារដែល ADSolution ផ្តល់ជូនក្នុងសេវាកម្មទាំង ៦ ផ្នែក។"
            />
          }
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 90}>
              <div className="card card-hover group flex h-full flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-navy-950 text-white transition-colors group-hover:bg-brand-500">
                    <s.icon className="size-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="font-display text-sm font-bold text-line transition-colors group-hover:text-brand-200">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <ul className="mt-4 space-y-2 text-[14px] text-ink/80">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-500" strokeWidth={2.5} aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="max-w-lg text-muted">
            <T
              en="Want to see how these capabilities apply to your business? Tell us about your project and we'll walk you through our approach."
              km="ចង់ដឹងថាសមត្ថភាពទាំងនេះអាចប្រើសម្រាប់អាជីវកម្មរបស់អ្នកយ៉ាងដូចម្តេច? ប្រាប់យើងអំពីគម្រោងរបស់អ្នក ហើយយើងនឹងពន្យល់ពីវិធីសាស្ត្ររបស់យើង។"
            />
          </p>
          <Button href="/contact" arrow>
            <T en="Talk to ADSolution" km="ពិភាក្សាជាមួយ ADSolution" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
