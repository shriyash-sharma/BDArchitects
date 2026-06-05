import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumb({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pt-8 text-sm sm:px-6 lg:px-8">
      <ol className="flex flex-wrap items-center gap-2 text-neutral-500 dark:text-neutral-400">
        <li>
          <Link href="/" aria-label="Home" className="inline-flex items-center hover:text-neutral-950 dark:hover:text-white">
            <Home className="size-4" aria-hidden="true" />
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.href} className="flex items-center gap-2">
            <ChevronRight className="size-4" aria-hidden="true" />
            <Link href={item.href} className="hover:text-neutral-950 dark:hover:text-white">{item.label}</Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
