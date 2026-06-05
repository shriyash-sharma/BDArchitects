import { timeline } from "@/data/content";

export function Timeline() {
  return (
    <ol className="relative border-l border-neutral-200 dark:border-neutral-800">
      {timeline.map((item) => (
        <li key={item.year} className="ml-6 pb-8 last:pb-0">
          <span className="absolute -left-2 mt-1 size-4 rounded-full bg-neutral-950 ring-4 ring-white dark:bg-white dark:ring-neutral-950" />
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">{item.year}</p>
          <p className="mt-2 text-lg leading-7">{item.event}</p>
        </li>
      ))}
    </ol>
  );
}
