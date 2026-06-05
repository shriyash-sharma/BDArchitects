import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { ContactForm } from "@/components/contact-form";
import { CTA } from "@/components/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { ProjectCard } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";
import { localPages } from "@/data/content";
import { projects } from "@/data/projects";
import { breadcrumbJsonLd, generatePageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return localPages.map((page) => ({ localSlug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ localSlug: string }> }) {
  const { localSlug } = await params;
  const page = localPages.find((item) => item.slug === localSlug);
  if (!page) return {};
  return generatePageMetadata({
    title: `${page.title} | Bhavya Drishti Architects`,
    description: page.description,
    path: `/${page.slug}`,
    keywords: [page.title, page.serviceFocus],
  });
}

export default async function LocalSeoPage({ params }: { params: Promise<{ localSlug: string }> }) {
  const { localSlug } = await params;
  const page = localPages.find((item) => item.slug === localSlug);
  if (!page) notFound();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: page.title, href: `/${page.slug}` }])} />
      <Breadcrumb items={[{ label: page.title, href: `/${page.slug}` }]} />
      <section className="py-16"><div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8"><div><Badge>Local SEO</Badge><h1 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">{page.title}</h1><p className="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-400">{page.description} This template page is structured for localized search demand and can be duplicated for city-specific pages when final markets are confirmed.</p><div className="mt-8 grid gap-4 sm:grid-cols-2">{page.highlights.map((highlight) => <div key={highlight} className="rounded-lg border border-neutral-200 p-5 dark:border-neutral-800">{highlight}</div>)}</div></div><ContactForm title={`Enquire About ${page.serviceFocus}`} /></div></section>
      <section className="bg-neutral-100 py-16 dark:bg-neutral-900"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><h2 className="text-3xl font-semibold">Relevant projects</h2><div className="mt-8 grid gap-8 md:grid-cols-3">{projects.slice(0, 3).map((project) => <ProjectCard key={project.slug} project={project} />)}</div></div></section>
      <CTA title={`Book a ${page.serviceFocus.toLowerCase()} consultation`} />
    </>
  );
}
