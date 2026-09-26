import { Link } from "react-router";
import { site } from "~/config/site";
import { cn } from "~/lib/cn";

/**
 * Brand mark. Until the official logo is supplied (config/site.ts → logo.src)
 * a typographic PLACEHOLDER wordmark is shown. The wrapper keeps the same
 * footprint either way, so dropping in the real logo needs no layout change.
 */
export function Logo({ onDark, className, compact, large }: { onDark?: boolean; className?: string; compact?: boolean; large?: boolean }) {
  const src = onDark ? (site.logo.srcOnDark ?? site.logo.src) : site.logo.src;

  return (
    <Link
      to="/"
      className={cn("inline-flex min-h-11 items-center text-fg", className)}
      data-logo={src ? "official" : "placeholder-wordmark"}
    >
      {src ? (
        <img
          src={src}
          alt={site.name}
          width={site.logo.width}
          height={site.logo.height}
          className={cn(
            "w-auto object-contain transition-[height] duration-[var(--duration-ui)]",
            site.logo.shape === "round"
              ? large
                ? "h-24"
                : compact
                  ? "h-11"
                  : "h-14 md:h-16"
              : large
                ? "h-12"
                : "h-8 md:h-9",
          )}
        />
      ) : (
        <span className="flex flex-col leading-none">
          <span className={cn("font-display font-medium tracking-[0.02em] transition-[font-size] duration-[var(--duration-ui)]", compact ? "text-[1.5rem]" : "text-[1.625rem] md:text-[1.75rem]")}>
            Sri Sai
          </span>{" "}
          <span className="mt-1 font-sans text-[0.5625rem] font-semibold uppercase tracking-[0.34em] text-fg-muted">
            Pets &amp; Aquarium
          </span>
        </span>
      )}
      <span className="sr-only">, home</span>
    </Link>
  );
}
