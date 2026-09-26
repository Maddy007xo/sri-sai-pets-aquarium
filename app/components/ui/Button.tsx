import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Link } from "react-router";
import { cn } from "~/lib/cn";

type Variant = "primary" | "secondary" | "text";
type Size = "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  /** Icon before the label (e.g. WhatsApp). */
  icon?: ReactNode;
  /** Show the trailing arrow. Defaults to true for "text" buttons. */
  arrow?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type LinkProps = BaseProps & { href: string; external?: boolean } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;
type NativeButtonProps = BaseProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonProps = LinkProps | NativeButtonProps;

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 font-sans font-semibold uppercase tracking-[0.16em] " +
  "transition-[background-color,color,border-color] duration-[var(--duration-ui)] ease-[var(--ease-out-expo)] " +
  "disabled:pointer-events-none disabled:opacity-45 cursor-pointer select-none";

const sizes: Record<Size, string> = {
  md: "min-h-12 px-7 text-[0.75rem]",
  lg: "min-h-14 px-9 text-[0.8125rem]",
};

const variants: Record<Variant, string> = {
  primary: "bg-btn text-btn-fg hover:bg-btn-hover rounded-[var(--radius-hair)]",
  secondary:
    "border border-line-strong text-fg hover:border-fg hover:bg-fg hover:text-bg rounded-[var(--radius-hair)]",
  text: "min-h-11 text-[0.75rem] text-fg after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-100 after:bg-current after:transition-transform after:duration-[var(--duration-ui)] after:ease-[var(--ease-out-expo)] hover:after:scale-x-0 hover:after:origin-right",
};

/**
 * Primary / secondary / text button. Renders a router <Link> for internal
 * paths, an <a> for external URLs and a <button> otherwise.
 * Colours come from the section theme, so the same button works on light
 * and dark backgrounds.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", icon, arrow, fullWidth, className, children } = props;
  const showArrow = arrow ?? variant === "text";
  const classes = cn(base, variant !== "text" && sizes[size], variants[variant], fullWidth && "w-full", className);

  const inner = (
    <>
      {icon ? <span aria-hidden="true" className="inline-flex shrink-0">{icon}</span> : null}
      <span>{children}</span>
      {showArrow ? (
        <ArrowRight
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-4 shrink-0 transition-transform duration-[var(--duration-ui)] ease-[var(--ease-out-expo)] group-hover/btn:translate-x-1"
        />
      ) : null}
    </>
  );

  if (props.href !== undefined) {
    const { href, external, variant: _v, size: _s, icon: _i, arrow: _a, fullWidth: _f, className: _c, children: _ch, ...rest } = props;
    const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      const newTab = href.startsWith("http");
      return (
        <a href={href} className={classes} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
          {inner}
        </a>
      );
    }
    return (
      <Link to={href} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }

  const { variant: _v, size: _s, icon: _i, arrow: _a, fullWidth: _f, className: _c, children: _ch, href: _h, type, ...rest } = props;
  return (
    <button type={type ?? "button"} className={classes} {...rest}>
      {inner}
    </button>
  );
}
