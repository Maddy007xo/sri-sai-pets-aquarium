import { type ReactNode, useId, useRef, useState } from "react";
import { chat } from "~/content/en/chat";
import { indianMobile, sendCallback } from "~/lib/callback";
import type { Draft } from "./session";

const f = chat.form;
type Field = "name" | "mobile" | "lookingFor" | "consent";

const control =
  "min-h-11 w-full rounded-xl border border-line-strong bg-canvas px-3 py-2 text-base text-ink aria-[invalid=true]:border-error";

interface Props {
  draft: Draft;
  onDraft: (d: Draft) => void;
  summary: string;
  onSent: (name: string) => void;
  onSkip: () => void;
}

export function CallbackForm({ draft, onDraft, summary, onSent, onSkip }: Props) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "failed">("idle");
  const set = (change: Partial<Draft>) => onDraft({ ...draft, ...change });

  const submit = async () => {
    if (state === "sending") return;
    const mobile = indianMobile(draft.mobile);
    const name = draft.name.trim();
    const lookingFor = draft.lookingFor.trim();
    const found: typeof errors = {};
    if (name.length < 2) found.name = f.errors.name;
    if (!mobile) found.mobile = f.errors.mobile;
    if (!lookingFor) found.lookingFor = f.errors.lookingFor;
    if (!draft.consent) found.consent = f.errors.consent;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first || !mobile) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState("sending");
    try {
      await sendCallback({ name, mobile, lookingFor, callTime: draft.callTime, summary });
      onSent(name);
    } catch {
      setState("failed");
    }
  };

  const props = (field: Field) => ({
    id: `${id}-${field}`,
    name: field,
    "aria-required": true,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${id}-${field}-error` : undefined,
  });

  const row = (field: Field, label: string, input: ReactNode) => (
    <div>
      <label htmlFor={`${id}-${field}`} className="mb-1 block text-sm font-semibold text-ink">
        {label}
      </label>
      {input}
      <FieldError id={`${id}-${field}-error`} text={errors[field]} />
    </div>
  );

  return (
    <form
      ref={form}
      noValidate
      aria-label={f.title}
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
      className="noah-pop space-y-3 rounded-2xl bg-white p-4"
    >
      <p className="font-display text-2xl leading-none text-ink">{f.title}</p>
      {row("name", f.name, <input {...props("name")} autoComplete="name" maxLength={80} value={draft.name} onChange={(e) => set({ name: e.target.value })} className={control} />)}
      {row(
        "mobile",
        f.mobile,
        <input {...props("mobile")} type="tel" inputMode="tel" autoComplete="tel" maxLength={18} value={draft.mobile} onChange={(e) => set({ mobile: e.target.value })} className={control} />,
      )}
      {row(
        "lookingFor",
        f.lookingFor,
        <textarea {...props("lookingFor")} rows={2} maxLength={500} value={draft.lookingFor} onChange={(e) => set({ lookingFor: e.target.value })} className={control} />,
      )}
      <div>
        <label htmlFor={`${id}-time`} className="mb-1 block text-sm font-semibold text-ink">
          {f.callTime}
        </label>
        <select id={`${id}-time`} value={draft.callTime} onChange={(e) => set({ callTime: e.target.value })} className={`${control} cursor-pointer`}>
          {f.callTimes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ink">
          <input {...props("consent")} type="checkbox" checked={draft.consent} onChange={(e) => set({ consent: e.target.checked })} className="size-5 shrink-0 accent-[var(--color-current)]" />
          {f.consent}
        </label>
        <FieldError id={`${id}-consent-error`} text={errors.consent} />
      </div>
      {state === "failed" ? (
        <p role="alert" className="text-sm text-error">
          {f.errors.failed}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={state === "sending"} className="min-h-11 flex-1 cursor-pointer rounded-full bg-btn px-5 text-sm font-semibold text-btn-fg transition-colors hover:bg-btn-hover disabled:opacity-60">
          {state === "sending" ? f.sending : f.submit}
        </button>
        <button type="button" onClick={onSkip} className="min-h-11 cursor-pointer rounded-full px-4 text-sm font-semibold text-ink underline underline-offset-4">
          {f.skip}
        </button>
      </div>
    </form>
  );
}

function FieldError({ id, text }: { id: string; text?: string }) {
  return text ? (
    <p id={id} role="alert" className="mt-1 text-sm text-error">
      {text}
    </p>
  ) : null;
}
