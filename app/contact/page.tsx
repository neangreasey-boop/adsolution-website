import type { Metadata } from "next";
import { Mail, Phone, MapPin, Globe, Clock, MessageSquareText } from "lucide-react";
import { site, socials, telHref } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ContactForm } from "@/components/sections/ContactForm";
import { T } from "@/components/i18n/T";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with ADSolution for digital advertising, creative, branding, social media and digital solutions. Send an inquiry and we'll get back to you.",
  alternates: { canonical: "/contact" },
};

const expectations = [
  { en: "A reply from a real person, not an auto-responder", km: "ការឆ្លើយតបពីមនុស្សពិត មិនមែនសារស្វ័យប្រវត្តិ" },
  { en: "A clear recommendation on the right services for your goals", km: "អនុសាសន៍ច្បាស់លាស់អំពីសេវាកម្មដែលសមស្របនឹងគោលដៅរបស់អ្នក" },
  { en: "A transparent scope and next steps — no pressure", km: "វិសាលភាពការងារ និងជំហានបន្ទាប់ប្រកបដោយតម្លាភាព ដោយគ្មានការបង្ខិតបង្ខំ" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={<T en="Let's Build Something That Grows." km="តោះកសាងអ្វីមួយដែលរីកចម្រើនជាមួយគ្នា។" />}
        description={
          <T
            en="Tell us about your business and what you need. We'll come back with a clear recommendation and next steps."
            km="ប្រាប់យើងអំពីអាជីវកម្ម និងអ្វីដែលអ្នកត្រូវការ។ យើងនឹងឆ្លើយតបវិញជាមួយអនុសាសន៍ច្បាស់លាស់ និងជំហានបន្ទាប់។"
          />
        }
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Details */}
            <aside className="lg:col-span-4">
              <Reveal>
                <h2 className="text-2xl"><T en="Contact details" km="ព័ត៌មានទំនាក់ទំនង" /></h2>
                <ul className="mt-6 space-y-5">
                  <li className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
                      <Mail className="size-[18px]" aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Email</p>
                      <a href={`mailto:${site.email}`} className="mt-1 block font-medium text-ink hover:text-brand-600">
                        {site.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
                      <Phone className="size-[18px]" aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted"><T en="Phone" km="ទូរស័ព្ទ" /></p>
                      {site.phones.map((ph) => (
                        <a key={ph} href={telHref(ph)} className="mt-1 block font-medium text-ink hover:text-brand-600">
                          {ph}
                        </a>
                      ))}
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
                      <MapPin className="size-[18px]" aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted"><T en="Address" km="អាសយដ្ឋាន" /></p>
                      <address className="mt-1 not-italic font-medium leading-relaxed text-ink">
                        {site.address.street},<br />
                        {site.address.commune}, {site.address.district},<br />
                        {site.address.province} {site.address.postalCode}, {site.address.country}
                      </address>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
                      <Globe className="size-[18px]" aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Website</p>
                      <a href={site.url} className="mt-1 block font-medium text-ink hover:text-brand-600">
                        {site.domain}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
                      <Clock className="size-[18px]" aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted"><T en="Response time" km="រយៈពេលឆ្លើយតប" /></p>
                      <p className="mt-1 font-medium text-ink"><T en="Usually within 1–2 business days" km="ជាធម្មតា ក្នុងរយៈពេល ១–២ ថ្ងៃធ្វើការ" /></p>
                    </div>
                  </li>
                </ul>
              </Reveal>

              <Reveal delay={100} className="mt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted"><T en="Follow ADSolution" km="តាមដាន ADSolution" /></p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {socials.map((s) => (
                    <li key={s.key}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-line px-3.5 py-2 text-sm font-medium text-ink transition hover:border-brand-300 hover:bg-brand-50"
                      >
                        <SocialIcon name={s.key} className="size-4 text-brand-600" />
                        {s.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={160} className="mt-10 rounded-xl bg-navy-950 p-6 text-white">
                <div className="flex items-center gap-2 text-brand-300">
                  <MessageSquareText className="size-4" aria-hidden />
                  <p className="text-xs font-semibold uppercase tracking-[0.18em]"><T en="What to expect" km="អ្វីដែលអ្នកនឹងទទួលបាន" /></p>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-white/75">
                  {expectations.map((e) => (
                    <li key={e.en} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-400" />
                      <span><T en={e.en} km={e.km} /></span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </aside>

            {/* Form */}
            <Reveal delay={80} className="lg:col-span-8">
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
