import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  return (
    <form className="flex flex-col gap-3 rounded-lg border border-neutral-200 p-5 dark:border-neutral-800 sm:flex-row" aria-label="Newsletter signup">
      <Input type="email" placeholder="Email for design notes" aria-label="Email address" />
      <Button type="submit"><Mail className="size-4" aria-hidden="true" />Subscribe</Button>
    </form>
  );
}
