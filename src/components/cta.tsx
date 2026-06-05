import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA({ title = "Ready to shape your next space?", description = "Book a consultation with Bhavya Drishti Architects and turn your brief into a build-ready path." }: { title?: string; description?: string }) {
  return (
    <section className="bg-neutral-950 py-16 text-white dark:bg-white dark:text-neutral-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-normal sm:text-4xl">{title}</h2>
          <p className="mt-4 text-neutral-300 dark:text-neutral-700">{description}</p>
        </div>
        <Button asChild variant="secondary" size="lg">
          <Link href="/contact">Plan a Consultation <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </Button>
      </div>
    </section>
  );
}
