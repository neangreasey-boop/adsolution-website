import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { T } from "@/components/i18n/T";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-navy-950 pt-24 text-white">
      <Container className="py-24 text-center">
        <p className="eyebrow eyebrow-dark justify-center">404</p>
        <h1 className="mt-5 text-4xl text-white sm:text-5xl"><T en="Page not found." km="រកមិនឃើញទំព័រនេះទេ។" /></h1>
        <p className="mx-auto mt-4 max-w-md text-white/60">
          <T en="The page you're looking for doesn't exist or has moved." km="ទំព័រដែលអ្នកកំពុងស្វែងរក មិនមាន ឬត្រូវបានផ្លាស់ប្តូរទីតាំង។" />
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/" arrow><T en="Back to Home" km="ត្រឡប់ទៅទំព័រដើម" /></Button>
          <Button href="/contact" variant="outline-light"><T en="Contact Us" km="ទាក់ទងយើង" /></Button>
        </div>
      </Container>
    </section>
  );
}
