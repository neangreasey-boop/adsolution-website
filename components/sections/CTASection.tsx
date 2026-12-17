import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import { T } from "@/components/i18n/T";

type Props = {
  title?: React.ReactNode;
  description?: React.ReactNode;
  primary?: { label: React.ReactNode; href: string };
  secondary?: { label: React.ReactNode; href: string };
};

export function CTASection({
  title = <T en="Let's Work Together." km="តោះធ្វើការជាមួយគ្នា។" />,
  description = (
    <T
      en="Tell us about your business and goals. We'll come back with a clear recommendation on how ADSolution can help you grow."
      km="ប្រាប់យើងអំពីអាជីវកម្ម និងគោលដៅរបស់អ្នក។ យើងនឹងផ្តល់អនុសាសន៍ច្បាស់លាស់ថា ADSolution អាចជួយអាជីវកម្មរបស់អ្នកឱ្យរីកចម្រើនដោយរបៀបណា។"
    />
  ),
  primary = { label: <T en="Start Your Project" km="ចាប់ផ្តើមគម្រោងរបស់អ្នក" />, href: "/contact" },
  secondary = { label: <T en="Explore Our Services" km="មើលសេវាកម្មរបស់យើង" />, href: "/services" },
}: Props) {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-2xl bg-navy-950 px-6 py-16 text-center text-white sm:px-12 sm:py-20 lg:py-24">
            <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/30 blur-[100px]" />
            <div className="relative mx-auto max-w-2xl">
              <p className="eyebrow eyebrow-dark justify-center"><T en="Ready when you are" km="ត្រៀមរួចជាស្រេច" /></p>
              <h2 className="mt-5 text-balance text-3xl text-white sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-5 text-pretty text-base leading-relaxed text-white/65 sm:text-lg">
                {description}
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href={primary.href} size="lg" arrow>
                  {primary.label}
                </Button>
                <Button href={secondary.href} size="lg" variant="outline-light">
                  {secondary.label}
                </Button>
              </div>
              <p className="mt-8 text-sm text-white/45">
                <T en="Prefer email?" km="ចង់ផ្ញើអ៊ីមែល?" />{" "}
                <a href={`mailto:${site.email}`} className="text-white/80 underline-offset-4 hover:underline">
                  {site.email}
                </a>
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
