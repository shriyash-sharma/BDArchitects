import { Breadcrumb } from "@/components/breadcrumb";
import { CTA } from "@/components/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/data/services";
import { breadcrumbJsonLd, generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Architecture & Interior Design Services | Bhavya Drishti Architects",
  description: "Explore Bhavya Drishti Architects services including architectural design, residential design, commercial design, interiors, visualization, approvals, renovation, landscape, and turnkey design-build.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Services", href: "/services" }])} />
      <Breadcrumb items={[{ label: "Services", href: "/services" }]} />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">Services</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">Architecture, interiors, approvals, and turnkey delivery.</h1>
            <p className="mt-6 leading-8 text-neutral-600 dark:text-neutral-400">Each service page is statically generated with its own metadata, structured data, FAQs, related projects, and conversion CTA.</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
