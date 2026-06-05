import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/badge";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block" aria-label={`View ${project.title} project`}>
      <article>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900">
          <Image src={project.image} alt={`${project.title} ${project.category.toLowerCase()} architecture project photo`} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
        </div>
        <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge>{project.category}</Badge>
            <h3 className="mt-3 text-xl font-semibold text-neutral-950 dark:text-white">{project.title}</h3>
            <p className="mt-2 text-sm text-neutral-500">{project.location} · {project.year}</p>
          </div>
        </div>
        <p className="mt-3 leading-7 text-neutral-600 dark:text-neutral-400">{project.summary}</p>
      </article>
    </Link>
  );
}
