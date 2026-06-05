import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <Link href="/contact" className="rounded-md bg-neutral-950 px-4 py-3 text-sm font-semibold text-white shadow-lg dark:bg-white dark:text-neutral-950">Get Quote</Link>
      <a href={siteConfig.whatsapp} className="inline-flex size-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg" aria-label="Chat with Bhavya Drishti Architects on WhatsApp">
        <MessageCircle className="size-5" aria-hidden="true" />
      </a>
    </div>
  );
}
