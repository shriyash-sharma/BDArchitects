import { stats } from "@/data/site";

export function Stats() {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-neutral-200 bg-neutral-200 dark:border-neutral-800 dark:bg-neutral-800 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.value} className="bg-white p-7 dark:bg-neutral-950">
          <p className="text-4xl font-semibold text-neutral-950 dark:text-white">{stat.value}</p>
          <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
