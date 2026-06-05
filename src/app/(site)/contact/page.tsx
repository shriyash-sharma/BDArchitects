import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/breadcrumb";
import { ContactForm } from "@/components/contact-form";
import { ProjectConsultationForm } from "@/components/project-consultation-form";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { siteImages } from "@/data/images";
import { breadcrumbJsonLd, generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Contact Bhavya Drishti Architects | Book Architecture Consultation",
  description: "Contact Bhavya Drishti Architects for architecture, interior design, construction management, approvals, renovation, landscape, and turnkey design-build projects.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }])} />
      <Breadcrumb items={[{ label: "Contact", href: "/contact" }]} />
      <section className="py-16"><div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8"><div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">Contact</p><h1 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">Tell us what you want to build.</h1><div className="mt-8 grid gap-4 break-words text-neutral-600 dark:text-neutral-400"><p className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0" aria-hidden="true" />{siteConfig.address}</p><a href={`mailto:${siteConfig.email}`} className="flex gap-3 hover:text-neutral-950 dark:hover:text-white"><Mail className="size-5" aria-hidden="true" />{siteConfig.email}</a><a href={`tel:${siteConfig.phone}`} className="flex gap-3 hover:text-neutral-950 dark:hover:text-white"><Phone className="size-5" aria-hidden="true" />{siteConfig.phone}</a></div><Button asChild className="mt-8"><a href={siteConfig.whatsapp}><MessageCircle className="size-4" aria-hidden="true" />WhatsApp Bhavya Drishti Architects</a></Button></div><ContactForm /></div></section>
      <section className="bg-neutral-100 py-16 dark:bg-neutral-900"><div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><ProjectConsultationForm /><div className="relative min-h-96 overflow-hidden rounded-lg bg-neutral-200 dark:bg-neutral-800"><Image src={siteImages.contact} alt="Urban architecture district representing the Bhavya Drishti Architects service area" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" /></div></div></section>
    </>
  );
}
