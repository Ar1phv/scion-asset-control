import { useId, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { joinWaitlist } from "@/lib/waitlist.functions";
import { waitlistSchema } from "@/lib/waitlist.schema";

const inputCls =
  "mt-2 block h-12 w-full rounded-md border border-input bg-background px-3.5 text-[0.9375rem] text-foreground placeholder:text-ink-dim transition-colors focus:border-primary focus:outline-hidden aria-[invalid=true]:border-destructive";

export function WaitlistForm() {
  const uid = useId();
  const [email, setEmail] = useState("");
  const [wallet, setWallet] = useState("");
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<{ email?: string; walletAddress?: string }>({});
  const send = useServerFn(joinWaitlist);
  const mutation = useMutation({ mutationFn: send });
  const failed = mutation.isError || (mutation.data && !mutation.data.ok);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = waitlistSchema.safeParse({ email, walletAddress: wallet, website: trap });
    if (!parsed.success) {
      const next: { email?: string; walletAddress?: string } = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "email" && !next.email) next.email = issue.message;
        if (key === "walletAddress" && !next.walletAddress) next.walletAddress = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  if (mutation.data?.ok) {
    return (
      <div role="status" className="rounded-lg border border-primary/30 bg-surface p-7 sm:p-10">
        <CheckCircle2 className="size-7 text-primary" aria-hidden="true" />
        <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em]">You are on the list.</h3>
        <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-muted-foreground">
          Thank you. Your place on the Scion waitlist has been saved. We will write to the email
          address you gave when early access opens.
        </p>
      </div>
    );
  }

  const emailId = `${uid}-email`;
  const walletId = `${uid}-wallet`;
  return (
    <form onSubmit={onSubmit} noValidate className="rounded-lg border border-hairline bg-surface p-6 sm:p-9">
      <div>
        <label htmlFor={emailId} className="text-sm font-medium">Email address</label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${emailId}-err` : undefined}
          className={inputCls}
        />
        {errors.email ? <p id={`${emailId}-err`} className="mt-1.5 text-sm text-destructive">{errors.email}</p> : null}
      </div>
      <div className="mt-5">
        <label htmlFor={walletId} className="text-sm font-medium">
          Wallet address <span className="font-normal text-ink-dim">(optional)</span>
        </label>
        <input
          id={walletId}
          name="walletAddress"
          type="text"
          autoComplete="off"
          spellCheck={false}
          placeholder="0x… or T…"
          value={wallet}
          onChange={(e) => setWallet(e.target.value)}
          aria-invalid={errors.walletAddress ? true : undefined}
          aria-describedby={`${walletId}-help${errors.walletAddress ? ` ${walletId}-err` : ""}`}
          className={`${inputCls} font-mono text-[0.8125rem]`}
        />
        {errors.walletAddress ? (
          <p id={`${walletId}-err`} className="mt-1.5 text-sm text-destructive">{errors.walletAddress}</p>
        ) : null}
        <p id={`${walletId}-help`} className="mt-2 text-xs leading-relaxed text-ink-dim">
          A public address only. Never enter a seed phrase, private key or password.
        </p>
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>
      {failed ? (
        <p role="alert" className="mt-5 rounded-md border border-destructive/40 px-4 py-3 text-sm text-destructive">
          We could not save your place. Please try again in a moment.
        </p>
      ) : null}
      <Button type="submit" size="lg" disabled={mutation.isPending} className="mt-7 w-full tracking-[0.06em]">
        {mutation.isPending ? (
          <>
            <Loader2 className="animate-spin" aria-hidden="true" /> SAVING
          </>
        ) : (
          "GET EARLY ACCESS"
        )}
      </Button>
    </form>
  );
}
