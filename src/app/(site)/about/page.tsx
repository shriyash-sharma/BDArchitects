import Image from "next/image";
import { Breadcrumb } from "@/components/breadcrumb";
import { CTA } from "@/components/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { Stats } from "@/components/stats";
import { Timeline } from "@/components/timeline";
import { certifications, team } from "@/data/content";
import { siteImages } from "@/data/images";
import { breadcrumbJsonLd, generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "About Bhavya Drishti Architects | Architecture & Design-Build Studio",
  description: "Learn about Bhavya Drishti Architects, our mission, vision, team, experience, certifications, and studio timeline.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "About", href: "/about" }])} />
      <Breadcrumb items={[{ label: "About", href: "/about" }]} />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">Company Story</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">A studio built around design clarity and accountable delivery.</h1>
            <p className="mt-6 leading-8 text-neutral-600 dark:text-neutral-400">Bhavya Drishti Architects is a placeholder-ready premium architecture, interior design, construction management, and design-build firm. Replace this copy with the final company story while preserving the page structure and SEO hierarchy.</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900"><Image src={siteImages.studio} alt="Architecture studio workspace with desks, daylight, and collaborative planning" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" /></div>
        </div>
      </section>
      <section className="bg-neutral-100 py-16 dark:bg-neutral-900"><div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8"><div><h2 className="text-3xl font-semibold">Mission</h2><p className="mt-4 leading-8 text-neutral-600 dark:text-neutral-400">To create thoughtful, refined, and buildable environments that make design decisions easier for clients and execution teams.</p></div><div><h2 className="text-3xl font-semibold">Vision</h2><p className="mt-4 leading-8 text-neutral-600 dark:text-neutral-400">To become a trusted design-build partner for premium residential and commercial projects across cities.</p></div></div></section>
      <section className="py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading eyebrow="Team" title="Studio leadership" /><div className="mt-12 grid gap-6 md:grid-cols-3">{team.map((member) => <article key={member.name}><div className="relative aspect-[5/6] overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900"><Image src={member.image} alt={`${member.name}, ${member.role} at Bhavya Drishti Architects`} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" /></div><h2 className="mt-5 text-xl font-semibold">{member.name}</h2><p className="text-sm text-neutral-500">{member.role}</p><p className="mt-3 leading-7 text-neutral-600 dark:text-neutral-400">{member.bio}</p></article>)}</div></div></section>
      <section className="pb-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><Stats /></div></section>
      <section className="bg-neutral-100 py-20 dark:bg-neutral-900"><div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><div><SectionHeading eyebrow="Certifications" title="Quality systems" /></div><ul className="grid gap-4">{certifications.map((item) => <li key={item} className="rounded-lg border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">{item}</li>)}</ul></div></section>
      <section className="py-20"><div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">Timeline</p><h2 className="mt-5 text-4xl font-semibold">How the practice evolved</h2></div><Timeline /></div></section>
      <CTA />
    </>
  );
}
