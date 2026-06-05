import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/90 backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Bhavya Drishti Architects home">
          <Image src="/logos/BD_Architects_Logo.svg" alt="Bhavya Drishti Architects logo" width={80} height={80} priority className="h-14 w-14 shrink-0 object-contain sm:h-[4.5rem] sm:w-[4.5rem]" />
          <span className="truncate text-sm font-semibold tracking-[0.12em] sm:text-base sm:tracking-[0.18em]">BHAVYA DRISHTI ARCHITECTS</span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {siteConfig.navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/contact"><CalendarDays className="size-4" aria-hidden="true" />Book Consultation</Link>
          </Button>
        </div>
      </div>
      <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto border-t border-neutral-200 px-4 py-2 text-sm dark:border-neutral-800 lg:hidden" aria-label="Mobile navigation">
        {siteConfig.navigation.map((item) => (
          <Link key={item.href} href={item.href} className="shrink-0 rounded-md px-3 py-2 text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
