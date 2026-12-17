import type { Metadata } from "next";
import { Compass, Eye, Lightbulb, Cpu, BarChart3, Handshake } from "lucide-react";
import { coreValues, mission, missionKm, vision, visionKm } from "@/lib/data/values";
import { FounderSection } from "@/components/sections/FounderSection";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CTASection } from "@/components/sections/CTASection";
import { T } from "@/components/i18n/T";

export const metadata: Metadata = {
  title: "About",
  description:
    "ADSolution is a digital advertising and creative solutions agency helping businesses build, grow and improve their digital presence. Meet the founder, Neang Reasey, and learn about our mission, vision and values.",
  alternates: { canonical: "/about" },
};

const pillars = [
  {
    icon: Compass,
    title: "Strategy",
    text: "Every project starts with understanding the business, the customer and the goal — before anything is designed or launched.",
    titleKm: "យុទ្ធសាស្ត្រ",
    textKm: "គ្រប់គម្រោងចាប់ផ្តើមដោយការស្វែងយល់ពីអាជីវកម្ម អតិថិជន និងគោលដៅ មុនពេលរចនា ឬដាក់ដំណើរការអ្វីមួយ។",
  },
  {
    icon: Lightbulb,
    title: "Creativity",
    text: "Attention is the scarcest resource online. We create work that earns it and communicates clearly.",
    titleKm: "ភាពច្នៃប្រឌិត",
    textKm: "ការចាប់អារម្មណ៍ គឺជាធនធានដ៏កម្របំផុតលើអនឡាញ។ យើងបង្កើតស្នាដៃដែលទាក់ទាញការចាប់អារម្មណ៍ និងបង្ហាញសារបានច្បាស់លាស់។",
  },
  {
    icon: Cpu,
    title: "Technology",
    text: "Websites, tools and automation that make your business faster, more professional and easier to run.",
    titleKm: "បច្ចេកវិទ្យា",
    textKm: "គេហទំព័រ ឧបករណ៍ និង Automation ដែលធ្វើឱ្យអាជីវកម្មរបស់អ្នកដំណើរការលឿន មានវិជ្ជាជីវៈ និងងាយស្រួលគ្រប់គ្រងជាងមុន។",
  },
  {
    icon: BarChart3,
    title: "Performance",
    text: "We measure what matters and keep improving. Results, not just activity.",
    titleKm: "លទ្ធផល",
    textKm: "យើងវាស់វែងអ្វីដែលសំខាន់ ហើយបន្តកែលម្អជានិច្ច។ ផ្តោតលើលទ្ធផល មិនមែនត្រឹមតែសកម្មភាពទេ។",
  },
  {
    icon: Handshake,
    title: "Long-term Partnership",
    text: "We aim to be the digital partner you keep — growing with your business over years, not campaigns.",
    titleKm: "ភាពជាដៃគូរយៈពេលវែង",
    textKm: "យើងមានគោលបំណងក្លាយជាដៃគូឌីជីថលដែលអ្នករក្សាទុកយូរ ដោយរីកចម្រើនជាមួយអាជីវកម្មរបស់អ្នកជាច្រើនឆ្នាំ មិនមែនត្រឹមតែមួយយុទ្ធនាការ។",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About ADSolution"
        title={<T en="Building Better Digital Experiences for Growing Businesses." km="កសាងបទពិសោធន៍ឌីជីថល កាន់តែប្រសើរ សម្រាប់អាជីវកម្ម ដែលកំពុងរីកចម្រើន។" />}
        description={
          <T
            en="ADSolution is a digital advertising and creative solutions agency focused on helping businesses build, grow, and improve their digital presence."
            km="ADSolution គឺជាភ្នាក់ងារផ្សាយពាណិជ្ជកម្មឌីជីថល និងដំណោះស្រាយច្នៃប្រឌិត ដែលផ្តោតលើការជួយអាជីវកម្មកសាង ពង្រីក និងកែលម្អវត្តមានឌីជីថលរបស់ខ្លួន។"
          />
        }
      />

      {/* Story */}
      <section className="py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow={<T en="Who We Are" km="យើងជានរណា" />}
                title={<T en="One Partner for Advertising, Creative and Digital." km="ដៃគូតែមួយ សម្រាប់ការផ្សាយពាណិជ្ជកម្ម ការច្នៃប្រឌិត និងឌីជីថល។" />}
              />
            </div>
            <Reveal delay={100} className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-7">
              <p>
                <T
                  en="We combine advertising strategy, creative content, social media, branding, and digital solutions to provide practical services designed around the needs of each business."
                  km="យើងរួមបញ្ចូលយុទ្ធសាស្ត្រផ្សាយពាណិជ្ជកម្ម មាតិកាច្នៃប្រឌិត Social Media ម៉ាកយីហោ (Branding) និងដំណោះស្រាយឌីជីថល ដើម្បីផ្តល់សេវាកម្មជាក់ស្តែង ដែលរៀបចំឡើងតាមតម្រូវការរបស់អាជីវកម្មនីមួយៗ។"
                />
              </p>
              <p>
                <T
                  en="From building a strong visual identity to managing digital campaigns and creating engaging content, ADSolution aims to make digital marketing simpler, more effective, and more accessible for businesses."
                  km="ចាប់ពីការកសាងអត្តសញ្ញាណម៉ាកយីហោដ៏រឹងមាំ រហូតដល់ការគ្រប់គ្រងយុទ្ធនាការឌីជីថល និងការបង្កើតមាតិកាដែលទាក់ទាញ ADSolution មានគោលបំណងធ្វើឱ្យ Digital Marketing កាន់តែសាមញ្ញ មានប្រសិទ្ធភាព និងងាយស្រួលទទួលបានសម្រាប់អាជីវកម្ម។"
                />
              </p>
              <p className="border-l-2 border-brand-500 pl-5 font-medium text-ink">
                <T
                  en="Advertising + Digital + Solution — one team that brings all three together."
                  km="Advertising + Digital + Solution — ក្រុមការងារតែមួយ ដែលនាំទាំងបីមករួមគ្នា។"
                />
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <FounderSection />

      {/* Mission / Vision */}
      <section className="bg-navy-950 py-20 text-white sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              {
                icon: Compass,
                label: "Our Mission",
                labelKm: "បេសកកម្ម",
                text: mission,
                textKm: missionKm,
              },
              {
                icon: Eye,
                label: "Our Vision",
                labelKm: "ចក្ខុវិស័យ",
                text: vision,
                textKm: visionKm,
              },
            ].map((m, i) => (
              <Reveal
                key={m.label}
                delay={i * 120}
                className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-8 sm:p-10"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand-500/20 blur-[70px]" />
                <span className="flex size-11 items-center justify-center rounded-lg bg-brand-500 text-white">
                  <m.icon className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
                  <T en={m.label} km={m.labelKm} />
                </p>
                <p className="mt-3 text-balance font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                  <T en={m.text} km={m.textKm} />
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Pillars */}
      <section className="py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeader
            eyebrow={<T en="What We Focus On" km="អ្វីដែលយើងផ្តោតលើ" />}
            title={<T en="Five Things That Shape Every Project." km="ចំណុចទាំង ៥ ដែលកំណត់គ្រប់គម្រោង។" />}
            align="center"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 90}>
                <div className="card card-hover group h-full p-7">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                    <p.icon className="size-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-bold"><T en={p.title} km={p.titleKm} /></h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted"><T en={p.text} km={p.textKm} /></p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={180}>
              <div className="flex h-full flex-col justify-center rounded-xl border border-dashed border-brand-300 bg-brand-50/60 p-7">
                <p className="font-display text-xl font-bold text-brand-800">
                  Strategy × Creativity × Technology
                </p>
                <p className="mt-2 text-[15px] text-brand-700/80">
                  <T en="The combination is what turns attention into growth." km="ការរួមបញ្ចូលគ្នានេះ គឺជាអ្វីដែលបំប្លែងការចាប់អារម្មណ៍ ទៅជាកំណើន។" />
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Core values */}
      <section className="bg-surface py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeader
                eyebrow={<T en="Core Values" km="គុណតម្លៃស្នូល" />}
                title={<T en="What We Stand For." km="អ្វីដែលយើងប្រកាន់ខ្ជាប់។" />}
                description={<T en="The principles behind how we work with every client." km="គោលការណ៍ដែលយើងអនុវត្ត ក្នុងការធ្វើការជាមួយអតិថិជនគ្រប់រូប។" />}
              />
            </div>
            <ol className="divide-y divide-line rounded-xl border border-line bg-white lg:col-span-8">
              {coreValues.map((v, i) => (
                <Reveal
                  key={v.title}
                  as="li"
                  delay={i * 70}
                  className="grid gap-2 p-6 sm:grid-cols-[4rem_1fr] sm:gap-6 sm:p-7"
                >
                  <span className="font-display text-sm font-bold text-brand-500">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold"><T en={v.title} km={v.km?.title} /></h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">
                      <T en={v.description} km={v.km?.description} />
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <ProcessTimeline />
      <CTASection
        title={<T en="Let's Build Something That Grows." km="តោះកសាងអ្វីមួយដែលរីកចម្រើនជាមួយគ្នា។" />}
        description={
          <T
            en="Ready to work with a partner that understands strategy, creative and technology? Let's talk about your business."
            km="ត្រៀមខ្លួនធ្វើការជាមួយដៃគូដែលយល់ពីយុទ្ធសាស្ត្រ ការច្នៃប្រឌិត និងបច្ចេកវិទ្យាហើយឬនៅ? តោះពិភាក្សាអំពីអាជីវកម្មរបស់អ្នក។"
          />
        }
        primary={{ label: <T en="Talk to ADSolution" km="ពិភាក្សាជាមួយ ADSolution" />, href: "/contact" }}
        secondary={{ label: <T en="View Our Services" km="មើលសេវាកម្មរបស់យើង" />, href: "/services" }}
      />
    </>
  );
}
