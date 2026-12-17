import type { Metadata } from "next";
import { projects } from "@/lib/data/portfolio";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { CTASection } from "@/components/sections/CTASection";
import { T } from "@/components/i18n/T";

export const metadata: Metadata = {
  title: "Portfolio & Capabilities",
  description:
    "What ADSolution can do across digital advertising, social media, creative, branding, web and digital tools. Client case studies are published as they become available.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  const hasProjects = projects.length > 0;

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title={
          hasProjects ? (
            <T en="Work That Turns Attention Into Results." km="ស្នាដៃដែលបំប្លែងការចាប់អារម្មណ៍ ទៅជាលទ្ធផល។" />
          ) : (
            <T en="What We Can Do for Your Business." km="អ្វីដែលយើងអាចធ្វើសម្រាប់អាជីវកម្មរបស់អ្នក។" />
          )
        }
        description={
          hasProjects
            ? <T en="A selection of the projects we take on across advertising, branding, creative, social media and web." km="គម្រោងមួយចំនួនដែលយើងធ្វើ លើការផ្សាយពាណិជ្ជកម្ម Branding មាតិកាច្នៃប្រឌិត Social Media និង Web។" />
            : <T en="Client case studies are published here as they become available. In the meantime, here is the work ADSolution delivers across every service area." km="ករណីសិក្សាពីគម្រោងអតិថិជន នឹងត្រូវបានផ្សព្វផ្សាយនៅទីនេះ នៅពេលមានរួចរាល់។ ក្នុងពេលនេះ នេះគឺជាការងារដែល ADSolution ផ្តល់ជូនក្នុងគ្រប់ផ្នែកសេវាកម្ម។" />
        }
      />

      {hasProjects ? (
        <section className="py-16 sm:py-20 lg:py-24">
          <Container>
            <Reveal>
              <PortfolioGrid />
            </Reveal>
          </Container>
        </section>
      ) : (
        <CapabilitiesSection />
      )}

      <CTASection
        title={<T en="Your Project Could Be Next." km="គម្រោងបន្ទាប់ អាចជាគម្រោងរបស់អ្នក។" />}
        description={<T en="Tell us what you're working on and we'll show you how ADSolution can help." km="ប្រាប់យើងពីអ្វីដែលអ្នកកំពុងធ្វើ ហើយយើងនឹងបង្ហាញពីរបៀបដែល ADSolution អាចជួយបាន។" />}
        primary={{ label: <T en="Start Your Project" km="ចាប់ផ្តើមគម្រោងរបស់អ្នក" />, href: "/contact" }}
        secondary={{ label: <T en="Explore Our Services" km="មើលសេវាកម្មរបស់យើង" />, href: "/services" }}
      />
    </>
  );
}
