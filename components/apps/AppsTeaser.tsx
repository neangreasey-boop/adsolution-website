import { apps } from "@/lib/data/apps";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { AppCard } from "./AppCard";
import { T } from "@/components/i18n/T";

/** Homepage strip featuring the downloadable desktop apps. */
export function AppsTeaser() {
  const featured = apps.filter((a) => a.status === "available" && !a.externalPage).slice(0, 3);
  return (
    <section className="bg-surface py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="REASEY Apps"
            title={<T en="Tools We Build — Try Them Free." km="កម្មវិធីដែលយើងបង្កើត — សាកល្បងប្រើឥតគិតថ្លៃ។" />}
            description={
              <T
                en="Desktop software made by ADSolution. Some apps are completely free; others come with a free trial."
                km="កម្មវិធីកុំព្យូទ័រ ដែលបង្កើតដោយ ADSolution។ កម្មវិធីខ្លះឥតគិតថ្លៃទាំងស្រុង ខ្លះទៀតមានរយៈពេលសាកល្បងឥតគិតថ្លៃ។"
              />
            }
          />
          <Reveal delay={100} className="shrink-0">
            <Button href="/apps" variant="secondary" arrow>
              <T en="All apps" km="កម្មវិធីទាំងអស់" />
            </Button>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((a, i) => (
            <Reveal key={a.slug} delay={i * 90} className="h-full">
              <AppCard app={a} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
