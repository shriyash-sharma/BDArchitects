import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      className={cn("min-h-32 w-full rounded-md border border-neutral-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-neutral-950 focus:ring-2 focus:ring-neutral-200 dark:border-neutral-700 dark:bg-neutral-950 dark:focus:border-white dark:focus:ring-neutral-800", className)}
      ref={ref}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";
