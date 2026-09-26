import { cn } from "~/lib/cn";

/** Thin architectural divider that follows the section theme. */
export function Hairline({ className, strong }: { className?: string; strong?: boolean }) {
  return <hr className={cn("border-0 h-px", strong ? "bg-line-strong" : "bg-line", className)} />;
}
