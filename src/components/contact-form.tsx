"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/data/site";

const leadSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(8, "Enter a valid phone number"),
  service: z.string().min(1, "Choose a service"),
  budget: z.string().min(1, "Choose a budget"),
  message: z.string().min(10, "Tell us a little about the project"),
});

type LeadForm = z.infer<typeof leadSchema>;

const services = [
  "Architectural Design",
  "Residential Design",
  "Commercial Design",
  "Interior Design",
  "Construction Management",
  "Turnkey Design & Build",
];

export function ContactForm({ title = "Start a Project Conversation" }: { title?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<LeadForm>({ resolver: zodResolver(leadSchema) });

  function onSubmit(data: LeadForm) {
    const message = [
      "Hello Bhavya Drishti Architects, I submitted an enquiry from the website.",
      "",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Service Required: ${data.service}`,
      `Budget: ${data.budget}`,
      `Message: ${data.message}`,
    ].join("\n");

    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    form.reset();
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950" noValidate>
      <h2 className="text-2xl font-semibold text-neutral-950 dark:text-white">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">Until email integration is connected, enquiries open in WhatsApp with your details prefilled.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={form.formState.errors.name?.message}><Input autoComplete="name" {...form.register("name")} /></Field>
        <Field label="Email" error={form.formState.errors.email?.message}><Input type="email" autoComplete="email" {...form.register("email")} /></Field>
        <Field label="Phone" error={form.formState.errors.phone?.message}><Input type="tel" autoComplete="tel" {...form.register("phone")} /></Field>
        <Field label="Service Required" error={form.formState.errors.service?.message}>
          <Select defaultValue="" {...form.register("service")}>
            <option value="" disabled>Choose service</option>
            {services.map((service) => <option key={service} value={service}>{service}</option>)}
          </Select>
        </Field>
        <Field label="Budget" error={form.formState.errors.budget?.message}>
          <Select defaultValue="" {...form.register("budget")}>
            <option value="" disabled>Choose budget</option>
            <option value="under-25l">Under ₹25L</option>
            <option value="25-75l">₹25L - ₹75L</option>
            <option value="75l-2cr">₹75L - ₹2Cr</option>
            <option value="2cr-plus">₹2Cr+</option>
          </Select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Message" error={form.formState.errors.message?.message}><Textarea {...form.register("message")} /></Field>
        </div>
      </div>
      {submitted ? <p className="mt-4 text-sm font-medium text-emerald-700 dark:text-emerald-400">WhatsApp opened with your enquiry details. Send the message there to complete your request.</p> : null}
      <Button type="submit" className="mt-6 w-full sm:w-auto"><Send className="size-4" aria-hidden="true" />Send on WhatsApp</Button>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      {children}
      {error ? <p className="text-sm text-red-600" role="alert">{error}</p> : null}
    </div>
  );
}
