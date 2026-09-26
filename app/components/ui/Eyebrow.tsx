import { cn } from "~/lib/cn";

interface EyebrowProps {
  /** Section number, e.g. "02". */
  number?: string;
  children: React.ReactNode;
  className?: string;
}

/** Small uppercase section label: "02 ——— We design living environments". */
export function Eyebrow({ number, children, className }: EyebrowProps) {
  return (
    <p className={cn("eyebrow flex items-center gap-4 text-accent", className)}>
      {number ? (
        <>
          <span className="tabular">{number}</span>
          <span aria-hidden="true" className="h-px w-10 bg-current opacity-60" />
        </>
      ) : null}
      <span>{children}</span>
    </p>
  );
}
