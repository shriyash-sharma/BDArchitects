import { Breadcrumb } from "@/components/breadcrumb";
import { CTA } from "@/components/cta";
import { ProjectCard } from "@/components/project-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { projectCategories, projects } from "@/data/projects";
import { breadcrumbJsonLd, generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Architecture Portfolio | Bhavya Drishti Architects Projects",
  description: "Explore Bhavya Drishti Architects portfolio across residential, commercial, interiors, landscape, renovation, and turnkey categories.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Projects", href: "/projects" }])} />
      <Breadcrumb items={[{ label: "Projects", href: "/projects" }]} />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">Portfolio</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">Residential, commercial, interior, landscape, renovation, and turnkey work.</h1>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">{projectCategories.map((category) => <Badge key={category}>{category}</Badge>)}</div>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
        </div>
      </section>
      <CTA />
    </>
  );
}
