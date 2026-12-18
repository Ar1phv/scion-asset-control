import { useId, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { enquirySchema } from "@/lib/enquiry.schema";
import { LINKS } from "@/lib/scion";
import { cn } from "@/lib/utils";

type Fields = "name" | "email" | "organisation" | "teamSize" | "message";
const EMPTY: Record<Fields, string> = { name: "", email: "", organisation: "", teamSize: "", message: "" };

const inputCls =
  "mt-2 block w-full rounded-md border border-input bg-background px-3.5 py-3 text-[0.9375rem] text-foreground placeholder:text-ink-dim transition-colors focus:border-primary focus:outline-hidden aria-[invalid=true]:border-destructive";

export function EnquiryForm() {
  const uid = useId();
  const [values, setValues] = useState(EMPTY);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const send = useServerFn(submitEnquiry);
  const mutation = useMutation({ mutationFn: send });

  const failed = mutation.isError || (mutation.data && !mutation.data.ok);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = enquirySchema.safeParse({ ...values, website: trap });
    if (!parsed.success) {
      const next: Partial<Record<Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key in EMPTY && !next[key as Fields]) {
          next[key as Fields] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  if (mutation.data?.ok) {
    return (
      <div role="status" className="flex h-full flex-col justify-center rounded-lg border border-hairline bg-surface p-8 sm:p-10">
        <CheckCircle2 className="size-7 text-primary" aria-hidden="true" />
        <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em]">Enquiry received.</h3>
        <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-muted-foreground">
          Thank you. Your message has been saved and passed to the Scion team, who will reply to
          the email address you provided.
        </p>
      </div>
    );
  }

  const field = (name: Fields, label: string, opts: { type?: string; optional?: boolean; auto?: string; placeholder?: string } = {}) => {
    const id = `${uid}-${name}`;
    const err = errors[name];
    return (
      <div>
        <label htmlFor={id} className="text-sm font-medium">
          {label} {opts.optional ? <span className="font-normal text-ink-dim">(optional)</span> : null}
        </label>
        <input
          id={id}
          name={name}
          type={opts.type ?? "text"}
          autoComplete={opts.auto}
          placeholder={opts.placeholder}
          value={values[name]}
          onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
          aria-invalid={err ? true : undefined}
          aria-describedby={err ? `${id}-err` : undefined}
          className={inputCls}
        />
        {err ? <p id={`${id}-err`} className="mt-1.5 text-sm text-destructive">{err}</p> : null}
      </div>
    );
  };

  const msgId = `${uid}-message`;
  return (
    <form onSubmit={onSubmit} noValidate className="rounded-lg border border-hairline bg-surface p-6 sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name", { auto: "name" })}
        {field("email", "Work email", { type: "email", auto: "email" })}
        {field("organisation", "Organisation", { auto: "organization" })}
        {field("teamSize", "Approximate team size", { optional: true, placeholder: "e.g. 25" })}
      </div>
      <div className="mt-5">
        <label htmlFor={msgId} className="text-sm font-medium">What would you like to discuss?</label>
        <textarea
          id={msgId}
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${msgId}-err` : undefined}
          className={cn(inputCls, "resize-y")}
        />
        {errors.message ? <p id={`${msgId}-err`} className="mt-1.5 text-sm text-destructive">{errors.message}</p> : null}
      </div>
      {/* Honeypot: hidden from people, left empty */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>
      {failed ? (
        <p role="alert" className="mt-5 rounded-md border border-destructive/40 px-4 py-3 text-sm text-destructive">
          Your enquiry could not be sent. Please try again, or email{" "}
          <a className="underline" href={`mailto:${LINKS.supportEmail}`}>{LINKS.supportEmail}</a>.
        </p>
      ) : null}
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={mutation.isPending}>
          {mutation.isPending ? (
            <>
              <Loader2 className="animate-spin" aria-hidden="true" /> Sending
            </>
          ) : (
            "Send enquiry"
          )}
        </Button>
        <p className="text-xs leading-relaxed text-ink-dim sm:max-w-[16rem] sm:text-right">
          Never include seed phrases, private keys or passwords in this form.
        </p>
      </div>
    </form>
  );
}
