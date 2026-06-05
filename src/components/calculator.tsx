"use client";

import { useMemo, useState } from "react";
import { CalculatorIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

const rates = {
  standard: 2200,
  premium: 3200,
  luxury: 4800,
};

const cityMultiplier = {
  tier1: 1.12,
  tier2: 1,
  hill: 1.18,
};

export function Calculator() {
  const [plotArea, setPlotArea] = useState(1800);
  const [floors, setFloors] = useState(2);
  const [constructionType, setConstructionType] = useState<keyof typeof rates>("premium");
  const [city, setCity] = useState<keyof typeof cityMultiplier>("tier2");

  const estimate = useMemo(() => {
    const builtUpArea = Math.max(plotArea, 0) * Math.max(floors, 1) * 0.78;
    const cost = builtUpArea * rates[constructionType] * cityMultiplier[city];
    return {
      cost,
      steel: Math.round(builtUpArea * 3.5),
      cement: Math.round(builtUpArea * 0.42),
      timeline: Math.max(6, Math.ceil(builtUpArea / 900) + 4),
    };
  }, [city, constructionType, floors, plotArea]);

  return (
    <section className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950" aria-labelledby="calculator-heading">
      <div className="flex items-center gap-3">
        <CalculatorIcon className="size-6" aria-hidden="true" />
        <h2 id="calculator-heading" className="text-2xl font-semibold">Construction Cost Calculator</h2>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-4">
        <div className="grid gap-2"><Label>Plot Area</Label><Input type="number" min="100" value={plotArea} onChange={(event) => setPlotArea(Number(event.target.value))} /></div>
        <div className="grid gap-2"><Label>Floors</Label><Input type="number" min="1" max="12" value={floors} onChange={(event) => setFloors(Number(event.target.value))} /></div>
        <div className="grid gap-2"><Label>Construction Type</Label><Select value={constructionType} onChange={(event) => setConstructionType(event.target.value as keyof typeof rates)}><option value="standard">Standard</option><option value="premium">Premium</option><option value="luxury">Luxury</option></Select></div>
        <div className="grid gap-2"><Label>City</Label><Select value={city} onChange={(event) => setCity(event.target.value as keyof typeof cityMultiplier)}><option value="tier1">Metro / Tier 1</option><option value="tier2">Tier 2</option><option value="hill">Hill / Complex Site</option></Select></div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3" aria-live="polite">
        <Result label="Estimated Cost" value={`₹${Math.round(estimate.cost).toLocaleString("en-IN")}`} />
        <Result label="Material Estimate" value={`${estimate.steel.toLocaleString("en-IN")} kg steel · ${estimate.cement.toLocaleString("en-IN")} bags cement`} />
        <Result label="Timeline Estimate" value={`${estimate.timeline} - ${estimate.timeline + 3} months`} />
      </div>
      <Button className="mt-6" type="button">Request Detailed BOQ</Button>
    </section>
  );
}

function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-neutral-100 p-5 dark:bg-neutral-900">
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="mt-2 text-xl font-semibold leading-tight">{value}</p>
    </div>
  );
}
