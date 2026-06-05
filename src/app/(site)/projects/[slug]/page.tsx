import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { CTA } from "@/components/cta";
import { Gallery } from "@/components/gallery";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { getProject, projects } from "@/data/projects";
import { breadcrumbJsonLd, generatePageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return generatePageMetadata({
    title: `${project.title} | ${project.category} Project | Bhavya Drishti Architects`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    image: project.image,
    keywords: [project.category, project.location, project.title],
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Projects", href: "/projects" }, { name: project.title, href: `/projects/${project.slug}` }])} />
      <Breadcrumb items={[{ label: "Projects", href: "/projects" }, { label: project.title, href: `/projects/${project.slug}` }]} />
      <section className="py-16"><div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><div><Badge>{project.category}</Badge><h1 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">{project.title}</h1><p className="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-400">{project.overview}</p><p className="mt-5 text-sm text-neutral-500">{project.location} · {project.year}</p></div><div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900"><Image src={project.image} alt={`${project.title} hero placeholder project photo`} fill priority className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" /></div></div></section>
      <section className="bg-neutral-100 py-16 dark:bg-neutral-900"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><h2 className="text-3xl font-semibold">Gallery</h2><div className="mt-8"><Gallery images={project.gallery} title={project.title} /></div></div></section>
      <section className="py-16"><div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8"><List title="Scope" items={project.scope} /><List title="Challenges" items={project.challenges} /><List title="Solutions" items={project.solutions} /><List title="Technologies" items={project.technologies} /></div></section>
      <section className="bg-neutral-100 py-16 dark:bg-neutral-900"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><h2 className="text-3xl font-semibold">Before and after</h2><div className="mt-8 grid gap-6 md:grid-cols-2"><div className="relative aspect-[4/3] overflow-hidden rounded-lg"><Image src={project.beforeImage} alt={`${project.title} before renovation reference photo`} fill className="object-cover" sizes="50vw" /></div><div className="relative aspect-[4/3] overflow-hidden rounded-lg"><Image src={project.afterImage} alt={`${project.title} completed architecture reference photo`} fill className="object-cover" sizes="50vw" /></div></div></div></section>
      <CTA title={`Discuss a project like ${project.title}`} />
    </>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return <div><h2 className="text-xl font-semibold">{title}</h2><ul className="mt-4 grid gap-3 text-neutral-600 dark:text-neutral-400">{items.map((item) => <li key={item}>• {item}</li>)}</ul></div>;
}
