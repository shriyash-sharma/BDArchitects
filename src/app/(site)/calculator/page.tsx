import { Breadcrumb } from "@/components/breadcrumb";
import { Calculator } from "@/components/calculator";
import { CTA } from "@/components/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Construction Cost Calculator | Bhavya Drishti Architects",
  description: "Estimate construction cost, material quantities, and timeline for residential and design-build projects.",
  path: "/calculator",
});

export default function CalculatorPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Calculator", href: "/calculator" }])} />
      <Breadcrumb items={[{ label: "Calculator", href: "/calculator" }]} />
      <section className="py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="max-w-3xl"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">Estimator</p><h1 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">Construction cost calculator</h1><p className="mt-5 leading-8 text-neutral-600 dark:text-neutral-400">Use this placeholder calculator for early planning. Replace rates with live regional costing data when production estimates are finalized.</p></div><div className="mt-10"><Calculator /></div></div></section>
      <CTA />
    </>
  );
}
