import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-950 text-white dark:border-neutral-800">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_0.7fr_0.8fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-neutral-400">BHAVYA DRISHTI ARCHITECTS</p>
          <p className="mt-5 max-w-md text-2xl leading-tight text-white">Architecture, interiors, construction management, and turnkey design-build for refined spaces.</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-400">Explore</h2>
          <div className="mt-5 grid gap-3">
            {siteConfig.navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-neutral-300 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-400">Contact</h2>
          <div className="mt-5 grid gap-3 text-sm text-neutral-300">
            <p className="flex gap-3"><MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />{siteConfig.address}</p>
            <a className="flex gap-3 hover:text-white" href={`mailto:${siteConfig.email}`}><Mail className="size-4" aria-hidden="true" />{siteConfig.email}</a>
            <a className="flex gap-3 hover:text-white" href={`tel:${siteConfig.phone}`}><Phone className="size-4" aria-hidden="true" />{siteConfig.phone}</a>
            <div className="mt-2 flex gap-3">
              <a aria-label="Bhavya Drishti Architects Instagram" href={siteConfig.socials.instagram}><ExternalLink className="size-5" aria-hidden="true" /></a>
              <a aria-label="Bhavya Drishti Architects LinkedIn" href={siteConfig.socials.linkedin}><ExternalLink className="size-5" aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-800 px-4 py-5 text-center text-xs text-neutral-500">
        <p>© {new Date().getFullYear()} Bhavya Drishti Architects. Placeholder business details are ready to replace.</p>
        <p className="mt-1">
          Website by{" "}
          <a
            href="https://shriyashsharma.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            Shriyash Sharma
          </a>
        </p>
      </div>
    </footer>
  );
}
