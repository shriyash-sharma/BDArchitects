import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BlogCard } from "@/components/blog-card";
import { ContactForm } from "@/components/contact-form";
import { CTA } from "@/components/cta";
import { FAQ } from "@/components/faq";
import { JsonLd } from "@/components/seo/json-ld";
import { MotionFade } from "@/components/motion-fade";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { Stats } from "@/components/stats";
import { Testimonials } from "@/components/testimonials";
import { Button } from "@/components/ui/button";
import { faqs } from "@/data/content";
import { processSteps } from "@/data/site";
import { siteImages } from "@/data/images";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { getAllBlogPosts } from "@/lib/blog";
import { breadcrumbJsonLd, faqJsonLd, generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Bhavya Drishti Architects | Premium Architecture, Interiors & Turnkey Design-Build",
  description: "Premium architecture studio website for Bhavya Drishti Architects with design, interiors, construction management, local SEO, projects, blog, and lead generation.",
  path: "/",
});

export default function HomePage() {
  const posts = getAllBlogPosts().slice(0, 3);

  return (
    <>
      <JsonLd data={[faqJsonLd(faqs), breadcrumbJsonLd([{ name: "Home", href: "/" }])]} />
      <section className="relative min-h-[calc(100svh-4rem)] overflow-hidden bg-neutral-950 text-white sm:min-h-[calc(100vh-5rem)]">
        <Image src={siteImages.hero} alt="Modern luxury residence designed with clean architectural lines" fill priority className="object-cover opacity-70" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-transparent" />
        <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl items-center px-4 py-16 sm:min-h-[calc(100vh-5rem)] sm:px-6 sm:py-20 lg:px-8">
          <MotionFade>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-300">Architecture · Interiors · Construction Management</p>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-normal sm:text-6xl lg:text-7xl">Bhavya Drishti Architects</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-200">A premium design-build studio crafting elegant homes, commercial spaces, interiors, landscapes, and construction experiences with clarity from first brief to handover.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg"><Link href="/contact">Book Consultation <ArrowRight className="size-4" aria-hidden="true" /></Link></Button>
                <Button asChild size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10"><Link href="/projects">View Projects</Link></Button>
              </div>
            </div>
          </MotionFade>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Services" title="Complete studio capability" description="Replace this content with final service messaging while keeping the SEO-ready page structure intact." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </section>

      <section className="bg-neutral-100 py-20 dark:bg-neutral-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Portfolio" title="Featured projects" description="Project photos are local placeholders in public/images and can be replaced without changing component code." />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {projects.slice(0, 3).map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">Why Choose Us</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-normal">Design confidence with delivery discipline</h2>
            <p className="mt-5 leading-8 text-neutral-600 dark:text-neutral-400">Bhavya Drishti Architects combines architectural restraint, interior detail, site coordination, approvals awareness, and cost visibility in a single scalable workflow.</p>
          </div>
          <div className="grid gap-4">
            {["Single accountable design team", "Approval-aware planning and documentation", "Refined material and lighting direction", "Transparent construction milestones"].map((item) => (
              <div key={item} className="flex gap-3 rounded-lg border border-neutral-200 p-5 dark:border-neutral-800"><CheckCircle2 className="mt-1 size-5 shrink-0 text-[#b99b6b]" aria-hidden="true" /><p>{item}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Process" title="A clear path from brief to handover" />
          <div className="mt-12 grid gap-5 md:grid-cols-5">
            {processSteps.map((step, index) => (
              <div key={step} className="rounded-lg border border-neutral-200 p-5 dark:border-neutral-800">
                <p className="text-sm text-neutral-500">0{index + 1}</p>
                <h3 className="mt-4 font-semibold leading-6">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><Testimonials /></div></section>
      <section className="pb-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><Stats /></div></section>
      <CTA />
      <section className="py-20"><div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8"><ContactForm /></div></section>
      <section className="bg-neutral-100 py-20 dark:bg-neutral-900"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading eyebrow="FAQ" title="Common questions" /><div className="mt-10"><FAQ items={faqs} /></div></div></section>
      <section className="py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading eyebrow="Journal" title="Architecture insights" /><div className="mt-12 grid gap-8 md:grid-cols-3">{posts.map((post) => <BlogCard key={post.slug} post={post} />)}</div></div></section>
    </>
  );
}
