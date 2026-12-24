import { ArrowDown, ArrowRight, Ban, Check, ShieldAlert, TriangleAlert } from "lucide-react";

import { ScionMark } from "@/components/site/Logo";

function Stage({ n, label, children, delay }: { n: string; label: string; children: React.ReactNode; delay: string }) {
  return (
    <div className="animate-rise min-w-0" style={{ animationDelay: delay }}>
      <p className="label-mono mb-3 flex gap-2.5 text-ink-dim">
        <span className="text-primary">{n}</span>
        {label}
      </p>
      {children}
    </div>
  );
}

function Connector() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center text-ink-dim lg:pt-7">
      <ArrowDown className="size-4 lg:hidden" />
      <ArrowRight className="hidden size-4 lg:block" />
    </div>
  );
}

const CHECKS = [
  { k: "Destination", v: "Flagged address", bad: true },
  { k: "Contract", v: "Unverified", bad: true },
  { k: "Approval scope", v: "Unlimited", bad: true },
  { k: "Network", v: "Ethereum", bad: false },
];

/** Hero centrepiece: one transaction passing through screening. Illustrative concept. */
export function HeroScreening() {
  return (
    <figure
      role="img"
      aria-label="Illustration of a transaction being screened: a user starts a token approval, Scion analyses it, identifies a threat and stops the transaction with a clear warning."
      className="relative"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-10 -top-20 bottom-1/2 bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_oklab,var(--primary)_12%,transparent),transparent_62%)]"
      />
      <div aria-hidden="true" className="relative overflow-hidden rounded-lg border border-hairline bg-background shadow-stage">
        <div className="flex h-11 items-center justify-between gap-3 border-b border-hairline bg-surface px-4">
          <span className="flex items-center gap-2 text-[0.8125rem] font-medium">
            <ScionMark className="h-4 w-auto text-primary" /> Scion screening
          </span>
          <span className="label-mono flex items-center gap-2 text-ink-dim">
            <span className="size-1.5 rounded-full bg-primary" /> Before signing
          </span>
        </div>

        <div className="grid-field relative p-4 sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--background)_100%)]" />
          <div className="relative grid gap-4 text-[0.8125rem] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1.1fr)] lg:gap-5">
            <Stage n="01" label="Transaction started" delay="300ms">
              <div className="rounded-md border border-hairline bg-surface p-4 shadow-panel">
                <p className="text-muted-foreground">Token approval</p>
                <p className="mt-2 font-mono text-xl font-medium leading-none tracking-[-0.03em]">
                  Unlimited <span className="text-xs text-muted-foreground">USDT</span>
                </p>
                <dl className="mt-4 divide-y divide-hairline border-t border-hairline">
                  <div className="flex justify-between gap-3 py-2">
                    <dt className="text-muted-foreground">Spender</dt>
                    <dd className="font-mono text-[0.75rem]">0x7B3c…D9f1</dd>
                  </div>
                  <div className="flex justify-between gap-3 py-2">
                    <dt className="text-muted-foreground">Requested by</dt>
                    <dd className="truncate font-mono text-[0.75rem]">claim-rewards.example</dd>
                  </div>
                </dl>
              </div>
            </Stage>

            <Connector />

            <Stage n="02" label="Scion analyses" delay="520ms">
              <div className="relative overflow-hidden rounded-md border border-hairline bg-surface p-4 shadow-panel">
                <span className="scan-line pointer-events-none absolute inset-x-0 top-0 h-10" />
                <ul className="divide-y divide-hairline">
                  {CHECKS.map((c) => (
                    <li key={c.k} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                      <span className="text-muted-foreground">{c.k}</span>
                      <span className={`flex items-center gap-1.5 font-mono text-[0.75rem] ${c.bad ? "text-destructive" : "text-foreground"}`}>
                        {c.bad ? <TriangleAlert className="size-3.5" /> : <Check className="size-3.5 text-primary" />}
                        {c.v}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Stage>

            <Connector />

            <Stage n="03" label="Threat identified · You are protected" delay="760ms">
              <div className="rounded-md border border-destructive/50 bg-surface p-4 shadow-panel">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 font-medium text-destructive">
                    <ShieldAlert className="size-4" /> Transaction stopped
                  </span>
                  <span className="label-mono rounded-sm border border-destructive/50 px-1.5 py-1 leading-none text-destructive">
                    Critical
                  </span>
                </div>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  This contract is flagged as a wallet drainer. Signing would let it move all of
                  your USDT.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <span className="flex h-9 items-center justify-center gap-1.5 rounded-md bg-primary font-medium text-primary-foreground">
                    <Ban className="size-3.5" /> Reject
                  </span>
                  <span className="flex h-9 items-center justify-center rounded-md border border-input font-medium">
                    See why
                  </span>
                </div>
              </div>
            </Stage>
          </div>
        </div>
      </div>
      <figcaption className="label-mono mt-4 text-center leading-relaxed text-ink-dim">
        Illustrative concept with sample data · Transaction screening is in development
      </figcaption>
    </figure>
  );
}
