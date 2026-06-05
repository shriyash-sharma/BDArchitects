"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { siteConfig } from "@/data/site";

const schema = z.object({
  plotArea: z.string().min(1),
  projectType: z.string().min(1),
  preferredStart: z.string().min(1),
  city: z.string().min(2),
});

type FormValues = z.infer<typeof schema>;

export function ProjectConsultationForm() {
  const [sent, setSent] = useState(false);
  const form = useForm<FormValues>({ resolver: zodResolver(schema) });

  function onSubmit(values: FormValues) {
    const message = [
      "Hello Bhavya Drishti Architects, I would like to request a project consultation from the website.",
      "",
      `Plot Area: ${values.plotArea}`,
      `Project Type: ${values.projectType}`,
      `Preferred Start: ${values.preferredStart}`,
      `City: ${values.city}`,
    ].join("\n");

    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setSent(true);
    form.reset();
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="rounded-lg border border-neutral-200 p-6 dark:border-neutral-800">
      <h2 className="text-2xl font-semibold">Project Consultation</h2>
      <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">Until booking integration is connected, this request opens in WhatsApp with the details prefilled.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2"><Label>Plot Area</Label><Input placeholder="2400 sq ft" {...form.register("plotArea")} /></div>
        <div className="grid gap-2"><Label>Project Type</Label><Select defaultValue="" {...form.register("projectType")}><option value="" disabled>Choose type</option><option>New build</option><option>Renovation</option><option>Interior fit-out</option><option>Turnkey</option></Select></div>
        <div className="grid gap-2"><Label>Preferred Start</Label><Input placeholder="Within 3 months" {...form.register("preferredStart")} /></div>
        <div className="grid gap-2"><Label>City</Label><Input placeholder="Your city" {...form.register("city")} /></div>
      </div>
      {sent ? <p className="mt-4 text-sm font-medium text-emerald-700 dark:text-emerald-400">WhatsApp opened with your consultation details. Send the message there to complete your request.</p> : null}
      <Button type="submit" className="mt-6"><ClipboardCheck className="size-4" aria-hidden="true" />Request on WhatsApp</Button>
    </form>
  );
}
