import { ChevronDown } from "lucide-react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { useId } from "react";
import { cn } from "~/lib/cn";
import type { SelectOption } from "~/content/types";

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  optionalLabel?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

/** Label + control + hint/error, wired together for assistive technology. */
function FieldShell({ id, label, required, optionalLabel = "optional", hint, error, children, className }: FieldShellProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="eyebrow flex items-baseline gap-2 text-fg">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-accent">
            *
          </span>
        ) : (
          <span className="font-medium normal-case tracking-normal text-fg-muted">({optionalLabel})</span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-error" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-fg-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

const control =
  "w-full min-h-13 rounded-none border-0 border-b bg-transparent px-0 py-3 text-base text-fg " +
  "placeholder:text-fg-muted/70 transition-colors duration-[var(--duration-ui)] " +
  "border-line-strong hover:border-fg focus:border-fg focus-visible:outline-none focus-visible:border-b-2 " +
  "aria-[invalid=true]:border-error";

function describedBy(id: string, error?: string, hint?: string) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

type BaseFieldProps = {
  label: string;
  hint?: string;
  error?: string;
  optionalLabel?: string;
  wrapperClassName?: string;
};

export function TextField({ label, hint, error, required, optionalLabel, wrapperClassName, className, id, ...rest }: BaseFieldProps & ComponentPropsWithRef<"input">) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell id={fid} label={label} required={required} optionalLabel={optionalLabel} hint={hint} error={error} className={wrapperClassName}>
      <input
        id={fid}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fid, error, hint)}
        className={cn(control, className)}
        {...rest}
      />
    </FieldShell>
  );
}

export function TextAreaField({ label, hint, error, required, optionalLabel, wrapperClassName, className, id, ...rest }: BaseFieldProps & ComponentPropsWithRef<"textarea">) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell id={fid} label={label} required={required} optionalLabel={optionalLabel} hint={hint} error={error} className={wrapperClassName}>
      <textarea
        id={fid}
        rows={4}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fid, error, hint)}
        className={cn(control, "resize-y min-h-28", className)}
        {...rest}
      />
    </FieldShell>
  );
}

export function SelectField({
  label,
  hint,
  error,
  required,
  optionalLabel,
  wrapperClassName,
  className,
  id,
  options,
  placeholder,
  ...rest
}: BaseFieldProps & ComponentPropsWithRef<"select"> & { options: readonly SelectOption[]; placeholder: string }) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell id={fid} label={label} required={required} optionalLabel={optionalLabel} hint={hint} error={error} className={wrapperClassName}>
      <div className="relative">
        <select
          id={fid}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(fid, error, hint)}
          className={cn(control, "appearance-none pr-8 cursor-pointer [&>option]:text-ink", className)}
          defaultValue=""
          {...rest}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" strokeWidth={1.5} className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-fg-muted" />
      </div>
    </FieldShell>
  );
}
