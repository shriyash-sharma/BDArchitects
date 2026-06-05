import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { CTA } from "@/components/cta";
import { FAQ } from "@/components/faq";
import { JsonLd } from "@/components/seo/json-ld";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/projects";
import { getService, services } from "@/data/services";
import { breadcrumbJsonLd, faqJsonLd, generatePageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return generatePageMetadata({
    title: `${service.title} | Bhavya Drishti Architects`,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.heroImage,
    keywords: [service.title, service.slug.replaceAll("-", " ")],
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const relatedProjects = projects.slice(0, 3);

  return (
    <>
      <JsonLd data={[faqJsonLd(service.faqs), breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: service.title, href: `/services/${service.slug}` }])]} />
      <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: service.title, href: `/services/${service.slug}` }]} />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">{service.eyebrow}</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">{service.title}</h1>
            <p className="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-400">{service.description}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900"><Image src={service.heroImage} alt={`${service.title} architecture service feature image`} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" priority /></div>
        </div>
      </section>
      <section className="bg-neutral-100 py-16 dark:bg-neutral-900"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading eyebrow="Benefits" title="What clients gain" /><div className="mt-10 grid gap-4 md:grid-cols-4">{service.benefits.map((benefit) => <div key={benefit} className="rounded-lg bg-white p-5 dark:bg-neutral-950">{benefit}</div>)}</div></div></section>
      <section className="py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading eyebrow="Process" title="How this service works" /><div className="mt-10 grid gap-4 md:grid-cols-5">{service.process.map((step, index) => <div key={step} className="rounded-lg border border-neutral-200 p-5 dark:border-neutral-800"><p className="text-sm text-neutral-500">0{index + 1}</p><h2 className="mt-4 text-lg font-semibold">{step}</h2></div>)}</div></div></section>
      <section className="bg-neutral-100 py-16 dark:bg-neutral-900"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading eyebrow="Related Projects" title="Representative work" /><div className="mt-10 grid gap-8 md:grid-cols-3">{relatedProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></div></section>
      <section className="py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading eyebrow="FAQ" title={`${service.title} questions`} /><div className="mt-10"><FAQ items={service.faqs} /></div></div></section>
      <CTA title={`Plan your ${service.title.toLowerCase()} project`} />
    </>
  );
}
