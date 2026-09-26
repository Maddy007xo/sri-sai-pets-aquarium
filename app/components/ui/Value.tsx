import { isPlaceholder } from "~/lib/placeholders";
import { cn } from "~/lib/cn";

/**
 * Renders a business value from config. Placeholders such as "[PHONE]" are
 * shown as a clearly marked "to be supplied" tag so they can never be
 * mistaken for real information.
 */
export function Value({ value, className }: { value: string; className?: string }) {
  if (!isPlaceholder(value)) return <span className={className}>{value}</span>;
  return (
    <span
      data-placeholder={value}
      title="To be supplied — replace in app/config/site.ts"
      className={cn(
        "inline-flex max-w-full items-center border border-dashed border-line-strong px-1.5 py-px [overflow-wrap:anywhere] font-sans text-[0.8em] font-semibold tracking-[0.06em] text-fg-muted tabular",
        className,
      )}
    >
      {value}
      <span className="sr-only"> (to be supplied)</span>
    </span>
  );
}
