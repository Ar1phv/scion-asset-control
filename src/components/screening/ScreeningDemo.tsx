import { useState } from "react";
import { ArrowLeft, ArrowRight, Ban, Check, ShieldAlert, ShieldCheck, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Level = "low" | "high" | "critical";
type Finding = { k: string; v: string; flag?: boolean };
type Scenario = {
  id: string;
  tab: string;
  action: string;
  amount: string;
  unit: string;
  to: string;
  network: string;
  findings: Finding[];
  level: Level;
  assessment: string;
  outcomeTitle: string;
  outcome: string;
};

const SCENARIOS: Scenario[] = [
  {
    id: "routine",
    tab: "Routine transfer",
    action: "Send",
    amount: "250.00",
    unit: "USDC",
    to: "0x9aF2…41C7",
    network: "Polygon",
    findings: [
      { k: "Destination", v: "No flags found" },
      { k: "Behaviour", v: "Standard token transfer" },
      { k: "Threat intelligence", v: "No matches" },
    ],
    level: "low",
    assessment: "Nothing unusual was found about this address or what the transaction does.",
    outcomeTitle: "You proceed",
    outcome: "No warning is shown. You review the details and sign as normal.",
  },
  {
    id: "approval",
    tab: "Unlimited approval",
    action: "Approve",
    amount: "Unlimited",
    unit: "USDT",
    to: "0x7B3c…D9f1",
    network: "Ethereum",
    findings: [
      { k: "Destination", v: "Unverified contract", flag: true },
      { k: "Behaviour", v: "Can move all of this token", flag: true },
      { k: "Threat intelligence", v: "No confirmed match" },
    ],
    level: "high",
    assessment: "This approval would let an unverified contract spend all of your USDT at any time.",
    outcomeTitle: "You review a warning",
    outcome: "Scion explains the risk in plain language. The decision to reject or continue stays with you.",
  },
  {
    id: "flagged",
    tab: "Flagged recipient",
    action: "Send",
    amount: "1.80",
    unit: "ETH",
    to: "0xBad0…7e11",
    network: "Ethereum",
    findings: [
      { k: "Destination", v: "Confirmed threat record", flag: true },
      { k: "Behaviour", v: "Matches a drainer pattern", flag: true },
      { k: "Threat intelligence", v: "Match", flag: true },
    ],
    level: "critical",
    assessment: "The recipient is a confirmed malicious address. Sending would very likely mean losing these funds.",
    outcomeTitle: "The transaction is stopped",
    outcome: "When a critical threat is confirmed, Scion prevents the transaction from proceeding before anything is signed.",
  },
];

const STAGES = [
  { label: "Initiate", body: "The user prepares a transaction." },
  { label: "Analyze", body: "Scion evaluates the destination, the transaction's behaviour and available threat intelligence." },
  { label: "Assess", body: "The transaction receives an appropriate risk assessment." },
  { label: "Protect", body: "The user proceeds, reviews a warning, or is prevented from proceeding when a critical threat is confirmed." },
] as const;

const LEVEL: Record<Level, { label: string; text: string; border: string; fill: string; bars: number }> = {
  low: { label: "Low risk", text: "text-primary", border: "border-primary/40", fill: "bg-primary", bars: 1 },
  high: { label: "High risk", text: "text-hold", border: "border-hold/50", fill: "bg-hold", bars: 3 },
  critical: { label: "Critical", text: "text-destructive", border: "border-destructive/50", fill: "bg-destructive", bars: 4 },
};

export function ScreeningDemo() {
  const [scenarioId, setScenarioId] = useState("flagged");
  const [stage, setStage] = useState(0);
  const s = SCENARIOS.find((x) => x.id === scenarioId) ?? SCENARIOS[0]!;
  const lv = LEVEL[s.level];
  const current = STAGES[stage] ?? STAGES[0];

  return (
    <div className="overflow-hidden rounded-lg border border-hairline bg-surface">
      {/* Scenario picker */}
      <div className="border-b border-hairline p-4 sm:px-7">
        <p className="label-mono text-ink-dim">Choose an example transaction</p>
        <div role="group" aria-label="Example transaction" className="mt-3 grid gap-2 sm:grid-cols-3">
          {SCENARIOS.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={x.id === s.id}
              onClick={() => {
                setScenarioId(x.id);
                setStage(0);
              }}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-md border px-3.5 py-3 text-left text-sm font-medium transition-colors",
                x.id === s.id ? "border-primary/60 bg-primary/[0.07] text-foreground" : "border-hairline text-muted-foreground hover:border-foreground/25 hover:text-foreground",
              )}
            >
              {x.tab}
              <span className={cn("size-1.5 rounded-full", LEVEL[x.level].fill)} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {/* Stage tabs */}
      <div role="tablist" aria-label="Screening stages" className="grid grid-cols-4 border-b border-hairline">
        {STAGES.map((st, i) => (
          <button
            key={st.label}
            type="button"
            role="tab"
            id={`stage-tab-${i}`}
            aria-selected={i === stage}
            aria-controls="stage-panel"
            onClick={() => setStage(i)}
            className={cn(
              "relative cursor-pointer border-r border-hairline px-2 py-4 text-left transition-colors last:border-r-0 sm:px-7",
              i === stage ? "bg-background text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span className={cn("label-mono block", i <= stage ? "text-primary" : "text-ink-dim")}>0{i + 1}</span>
            <span className="mt-1.5 block text-[0.75rem] font-medium uppercase tracking-[0.04em] sm:text-sm">{st.label}</span>
            <span aria-hidden="true" className={cn("absolute inset-x-0 bottom-0 h-px", i === stage ? "bg-primary" : "bg-transparent")} />
          </button>
        ))}
      </div>

      <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${stage}`} className="grid gap-px bg-hairline lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
        {/* The transaction */}
        <div className="bg-background p-5 sm:p-8">
          <p className="label-mono text-ink-dim">The transaction</p>
          <p className="mt-5 text-sm text-muted-foreground">{s.action}</p>
          <p className="mt-1.5 font-mono text-3xl font-medium leading-none tracking-[-0.04em]">
            {s.amount} <span className="text-sm text-muted-foreground">{s.unit}</span>
          </p>
          <dl className="mt-6 divide-y divide-hairline border-y border-hairline text-sm">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-muted-foreground">{s.action === "Approve" ? "Spender" : "To"}</dt>
              <dd className="font-mono text-[0.8125rem]">{s.to}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-muted-foreground">Network</dt>
              <dd className="font-mono text-[0.8125rem]">{s.network}</dd>
            </div>
          </dl>
          <p className="mt-6 text-[0.9375rem] leading-relaxed text-muted-foreground">{current.body}</p>
        </div>

        {/* Stage result */}
        <div key={`${s.id}-${stage}`} className="animate-rise bg-background p-5 sm:p-8">
          {stage === 0 ? (
            <div className="flex h-full flex-col justify-center">
              <p className="label-mono text-ink-dim">Status</p>
              <p className="mt-4 text-xl font-medium tracking-[-0.02em]">Ready to sign. Not yet sent.</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                Nothing has left the wallet. This is the moment screening happens: after you
                prepare a transaction, before you approve it.
              </p>
            </div>
          ) : null}

          {stage === 1 ? (
            <div>
              <p className="label-mono text-ink-dim">What Scion looks at</p>
              <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
                {s.findings.map((f) => (
                  <li key={f.k} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3.5 text-sm">
                    <span className="text-muted-foreground">{f.k}</span>
                    <span className={cn("flex items-center gap-2 text-right font-medium", f.flag ? lv.text : "text-foreground")}>
                      {f.flag ? <TriangleAlert className="size-4 shrink-0" aria-hidden="true" /> : <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />}
                      {f.v}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {stage === 2 ? (
            <div>
              <p className="label-mono text-ink-dim">Risk assessment</p>
              <p className={cn("mt-4 text-3xl font-medium tracking-[-0.03em]", lv.text)}>{lv.label}</p>
              <div className="mt-5 grid grid-cols-4 gap-1.5" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className={cn("h-1.5 rounded-full", i < lv.bars ? lv.fill : "bg-surface-2")} />
                ))}
              </div>
              <p className="mt-6 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.assessment}</p>
            </div>
          ) : null}

          {stage === 3 ? (
            <div className={cn("rounded-md border p-5", lv.border)}>
              <p className={cn("flex items-center gap-2 text-lg font-medium tracking-[-0.02em]", lv.text)}>
                {s.level === "low" ? <ShieldCheck className="size-5" aria-hidden="true" /> : s.level === "critical" ? <Ban className="size-5" aria-hidden="true" /> : <ShieldAlert className="size-5" aria-hidden="true" />}
                {s.outcomeTitle}
              </p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.outcome}</p>
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-hairline p-4 sm:px-7">
        <Button variant="outline" size="default" disabled={stage === 0} onClick={() => setStage((v) => Math.max(0, v - 1))}>
          <ArrowLeft aria-hidden="true" /> Back
        </Button>
        <p className="label-mono hidden text-ink-dim sm:block">Illustrative examples · Sample data</p>
        {stage < 3 ? (
          <Button size="default" onClick={() => setStage((v) => Math.min(3, v + 1))}>
            Next stage <ArrowRight aria-hidden="true" />
          </Button>
        ) : (
          <Button size="default" onClick={() => setStage(0)}>
            Start again
          </Button>
        )}
      </div>
    </div>
  );
}
