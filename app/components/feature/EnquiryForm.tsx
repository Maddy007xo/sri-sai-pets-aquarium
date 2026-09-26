import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useContent } from "~/content";
import { submitEnquiry, type EnquiryResult } from "~/lib/enquiry";
import { Button } from "~/components/ui/Button";
import { SelectField, TextAreaField, TextField } from "~/components/ui/Field";
import { WhatsAppIcon } from "~/components/ui/WhatsAppIcon";

/**
 * Project enquiry form. V1 hands the enquiry to WhatsApp as a pre-filled
 * message (no backend). Delivery is isolated in ~/lib/enquiry so an email or
 * form service can be added later without touching this component.
 */
export function EnquiryForm({ defaultService }: { defaultService?: string }) {
  const { enquiryForm: f } = useContent();
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const schema = z.object({
    name: z.string().trim().min(2, f.errors.name),
    phone: z
      .string()
      .trim()
      .refine((v) => /^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, "").length >= 10 && v.replace(/\D/g, "").length <= 15, f.errors.phone),
    email: z.union([z.literal(""), z.email(f.errors.email)]),
    service: z.string().min(1, f.errors.service),
    projectType: z.string().min(1, f.errors.projectType),
    petType: z.string().trim().max(60),
    preferredTime: z.string().trim().max(80),
    message: z.string().trim().max(1000, f.errors.message),
  });
  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", email: "", service: defaultService ?? "", projectType: "", petType: "", preferredTime: "", message: "" },
  });

  // Pet spa bookings ask for the pet and a preferred time.
  const isSpa = f.spaServices.includes(watch("service")) || watch("projectType") === "Grooming or bathing booking";

  const onSubmit = (v: FormValues) => {
    const r = submitEnquiry({
      ...v,
      email: v.email || undefined,
      petType: isSpa ? v.petType || undefined : undefined,
      preferredTime: isSpa ? v.preferredTime || undefined : undefined,
      message: v.message || undefined,
    });
    setResult(r);
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  if (result) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex flex-col items-start gap-6 border-t border-line pt-10 outline-none">
        <span className="grid size-12 place-items-center rounded-full border border-line-strong text-accent">
          <Check aria-hidden="true" strokeWidth={1.5} className="size-5" />
        </span>
        <h3 className="font-display text-h3 text-fg">{f.success.title}</h3>
        <p className="max-w-[46ch] text-fg-muted">
          {f.success.body} {result.opened ? null : f.success.blocked}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={result.url} icon={<WhatsAppIcon />}>
            {f.success.open}
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              reset();
              setResult(null);
            }}
          >
            {f.success.again}
          </Button>
        </div>
      </div>
    );
  }

  const l = f.labels;
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-12" aria-label={f.eyebrow}>
      <fieldset className="grid grid-cols-1 gap-x-8 gap-y-9 md:grid-cols-2">
        <legend className="eyebrow mb-8 flex w-full items-center gap-4 text-accent">
          <span className="tabular">01</span> Your details <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </legend>
        <TextField label={l.name} required autoComplete="name" error={errors.name?.message} {...register("name")} />
        <TextField
          label={l.phone}
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          hint={f.hints.phone}
          error={errors.phone?.message}
          {...register("phone")}
        />
        <TextField
          label={l.email}
          type="email"
          autoComplete="email"
          optionalLabel={l.optional}
          error={errors.email?.message}
          wrapperClassName="md:col-span-2"
          {...register("email")}
        />
      </fieldset>

      <fieldset className="grid grid-cols-1 gap-x-8 gap-y-9 md:grid-cols-2">
        <legend className="eyebrow mb-8 flex w-full items-center gap-4 text-accent">
          <span className="tabular">02</span> Your enquiry <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </legend>
        <SelectField label={l.service} required options={f.services} placeholder={f.placeholders.select} error={errors.service?.message} {...register("service")} />
        <SelectField
          label={l.projectType}
          required
          options={f.projectTypes}
          placeholder={f.placeholders.select}
          error={errors.projectType?.message}
          {...register("projectType")}
        />
        {isSpa ? (
          <div className="reveal-fade grid grid-cols-1 gap-x-8 gap-y-9 border-l-2 border-accent pl-5 md:col-span-2 md:grid-cols-2 md:pl-6">
            <p className="eyebrow text-fg-muted md:col-span-2">Pet Spa details</p>
            <TextField label={f.spaFields.petType} optionalLabel={l.optional} hint={f.spaFields.petTypeHint} autoComplete="off" {...register("petType")} />
            <TextField label={f.spaFields.preferredTime} optionalLabel={l.optional} hint={f.spaFields.preferredTimeHint} autoComplete="off" {...register("preferredTime")} />
          </div>
        ) : null}
        <TextAreaField
          label={l.message}
          optionalLabel={l.optional}
          hint={f.hints.message}
          error={errors.message?.message}
          wrapperClassName="md:col-span-2"
          {...register("message")}
        />
      </fieldset>

      <div className="flex flex-col gap-4 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-[44ch] text-sm text-fg-muted">{f.requiredNote}</p>
        <Button type="submit" size="lg" icon={<WhatsAppIcon />} disabled={isSubmitting}>
          {f.submit}
        </Button>
      </div>
    </form>
  );
}
