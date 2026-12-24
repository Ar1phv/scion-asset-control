import type { ReactNode } from "react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { LINKS, STATUS_LABEL, type Status } from "@/lib/scion";
import { cn } from "@/lib/utils";

export function StatusTag({ status, className }: { status: Status; className?: string }) {
  const live = status === "live";
  return (
    <span
      className={cn(
        "label-mono inline-flex shrink-0 items-center gap-1.5 rounded-sm border px-1.5 py-1 leading-none",
        live
          ? "border-primary/30 text-primary"
          : "border-dashed border-foreground/25 text-muted-foreground",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", live ? "bg-primary" : "border border-muted-foreground")}
      />
      {STATUS_LABEL[status]}
    </span>
  );
}

export function Eyebrow({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <p className="label-mono flex items-center gap-3 text-muted-foreground">
      {index ? <span className="text-primary">{index}</span> : null}
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  lede,
  className,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:gap-8", className)}>
      <div className="lg:col-span-7">
        <Eyebrow {...(index ? { index } : {})}>{eyebrow}</Eyebrow>
        <h2 className="display mt-5 text-[2rem] sm:text-[2.75rem] lg:text-[3.25rem]">{title}</h2>
      </div>
      {lede ? (
        <p className="text-pretty text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:pt-11 lg:text-[1.0625rem]">
          {lede}
        </p>
      ) : null}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("border-t border-hairline py-20 sm:py-28 lg:py-32", className)}>
      <div className="shell">{children}</div>
    </section>
  );
}

export function GetScionButton({
  size = "lg",
  className,
  label = "Get Scion",
}: {
  size?: "default" | "sm" | "lg";
  className?: string;
  label?: string;
}) {
  return (
    <Button asChild size={size} className={className}>
      <a href={LINKS.chromeStore} target="_blank" rel="noopener noreferrer">
        {label}
        <ArrowUpRight aria-hidden="true" />
        <span className="sr-only"> — opens the Chrome Web Store in a new tab</span>
      </a>
    </Button>
  );
}

export function WaitlistButton({
  size = "lg",
  className,
}: {
  size?: "default" | "sm" | "lg";
  className?: string;
}) {
  return (
    <Button asChild size={size} className={className}>
      <Link to="/" hash="waitlist">
        Join the Waitlist
        <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

type To = NonNullable<LinkProps["to"]>;

export function SecondaryLink({
  to,
  hash,
  children,
  className,
}: {
  to: To;
  hash?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Button asChild size="lg" variant="outline" className={className}>
      <Link to={to} {...(hash ? { hash } : {})}>
        {children}
        <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

export function TextLink({
  to,
  hash,
  children,
}: {
  to: To;
  hash?: string;
  children: ReactNode;
}) {
  return (
    <Link
      to={to}
      {...(hash ? { hash } : {})}
      className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-foreground/25 underline-offset-[6px] transition-colors hover:decoration-primary"
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </Link>
  );
}

export function AccessNote({ className }: { className?: string }) {
  return (
    <p className={cn("label-mono leading-relaxed text-ink-dim", className)}>
      Chrome extension · Beta · Wallet features require an active Scion subscription
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="grid-field pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_90%_at_80%_0%,black,transparent)]"
      />
      <div className="shell relative pb-20 pt-36 sm:pb-24 sm:pt-44">
        <div className="max-w-3xl animate-rise">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="display mt-6 text-[2.5rem] sm:text-6xl lg:text-[4.25rem]">{title}</h1>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {lede}
          </p>
          {children ? <div className="mt-9 flex flex-wrap items-center gap-3">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({
  title = "Make your next transaction with confidence.",
  body = "Join the waitlist for early access to Scion's transaction screening. The Scion Wallet extension for Chrome is available today, in beta.",
  secondary,
}: {
  title?: string;
  body?: string;
  secondary?: ReactNode;
}) {
  return (
    <section className="border-t border-hairline">
      <div className="shell py-24 sm:py-32">
        <div className="relative overflow-hidden rounded-lg border border-hairline bg-surface px-6 py-16 sm:px-14 sm:py-24">
          <div
            aria-hidden="true"
            className="grid-field pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_70%)]"
          />
          <div className="relative max-w-2xl">
            <h2 className="display text-[2.25rem] sm:text-5xl lg:text-6xl">{title}</h2>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {body}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <WaitlistButton />
              {secondary ?? <SecondaryLink to="/product">See the wallet</SecondaryLink>}
            </div>
            <AccessNote className="mt-7" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Hairline-ruled spec row used across pages. */
export function SpecRow({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5 border-t border-hairline py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6">
      <dt className="label-mono pt-0.5 text-ink-dim">{term}</dt>
      <dd className="text-[0.9375rem] leading-relaxed text-foreground/90">{children}</dd>
    </div>
  );
}
