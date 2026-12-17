import type { Metadata } from "next";
import { Download, Clapperboard, BookOpen } from "lucide-react";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { AppCatalog } from "@/components/apps/AppCatalog";
import { CTASection } from "@/components/sections/CTASection";
import { T } from "@/components/i18n/T";

export const metadata: Metadata = {
  title: "REASEY Apps — Download",
  description:
    "Download REASEY desktop apps by ADSolution: REASEY Dubber Pro (7-day free trial), REASEY Converter and REASEY RenameFlow (free). Demo videos and documentation for every app.",
  alternates: { canonical: "/apps" },
};

const highlights = [
  {
    icon: Download,
    title: "Free & trial downloads",
    titleKm: "ទាញយកឥតគិតថ្លៃ និងសាកល្បង",
    text: "Some apps are completely free; others include a free trial before you need a licence.",
    textKm: "កម្មវិធីខ្លះឥតគិតថ្លៃទាំងស្រុង ខ្លះទៀតមានរយៈពេលសាកល្បងឥតគិតថ្លៃ មុនពេលត្រូវការ Licence។",
  },
  {
    icon: Clapperboard,
    title: "Demo videos",
    titleKm: "វីដេអូបង្ហាញ",
    text: "Each app page has a demo video so you can see the features before you install.",
    textKm: "ទំព័រកម្មវិធីនីមួយៗ មានវីដេអូបង្ហាញមុខងារ ដើម្បីឱ្យអ្នកមើលមុនពេលដំឡើង។",
  },
  {
    icon: BookOpen,
    title: "Documentation",
    titleKm: "ឯកសារណែនាំ",
    text: "Features, system requirements and a quick-start guide for every app.",
    textKm: "មុខងារ តម្រូវការប្រព័ន្ធ និងការណែនាំចាប់ផ្តើម សម្រាប់គ្រប់កម្មវិធី។",
  },
];

export default function AppsPage() {
  return (
    <>
      <PageHeader
        eyebrow="REASEY Apps"
        title={<T en="Software Built by ADSolution." km="កម្មវិធីដែលបង្កើតដោយ ADSolution។" />}
        description={
          <T
            en="Desktop and web tools for content creators and businesses — video dubbing, PDF and document tools, file management and social media publishing. Try them free."
            km="ឧបករណ៍សម្រាប់កុំព្យូទ័រ និង Web សម្រាប់អ្នកបង្កើតមាតិកា និងអាជីវកម្ម៖ បញ្ចូលសំឡេងវីដេអូ ឧបករណ៍ PDF និងឯកសារ ការគ្រប់គ្រងឯកសារ និងការបង្ហោះលើបណ្តាញសង្គម។ សាកល្បងប្រើដោយឥតគិតថ្លៃ។"
          />
        }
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
                  <h2 className="text-[15px] font-bold"><T en={h.title} km={h.titleKm} /></h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted"><T en={h.text} km={h.textKm} /></p>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={80} className="mt-14">
            <AppCatalog />
          </Reveal>

          <Reveal delay={120} className="mt-10">
            <p className="rounded-lg border border-dashed border-line bg-surface px-5 py-4 text-sm text-muted">
              <T
                en="More REASEY applications will be added here as they are released. Questions about an app or a licence? Email"
                km="កម្មវិធី REASEY ថ្មីៗ នឹងត្រូវបានបន្ថែមនៅទីនេះ នៅពេលចេញផ្សាយ។ មានសំណួរអំពីកម្មវិធី ឬ Licence? ផ្ញើអ៊ីមែលមក"
              />{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-brand-600 underline-offset-2 hover:underline">
                {site.email}
              </a>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      <CTASection
        title={<T en="Need a Custom Tool for Your Business?" km="ត្រូវការឧបករណ៍ផ្ទាល់ខ្លួនសម្រាប់អាជីវកម្មរបស់អ្នកមែនទេ?" />}
        description={
          <T
            en="ADSolution builds digital tools and automation around the way your team works. Tell us what you need."
            km="ADSolution បង្កើតឧបករណ៍ឌីជីថល និង Automation តាមរបៀបដែលក្រុមការងាររបស់អ្នកធ្វើការ។ ប្រាប់យើងពីអ្វីដែលអ្នកត្រូវការ។"
          />
        }
        primary={{ label: <T en="Talk to ADSolution" km="ពិភាក្សាជាមួយ ADSolution" />, href: "/contact" }}
        secondary={{ label: "Digital Tools & Automation", href: "/services#digital-tools-automation" }}
      />
    </>
  );
}
