import type { ReactNode } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  Copy,
  KeyRound,
  Lock,
  Mail,
  Zap,
} from "lucide-react";

import { ScionMark } from "@/components/site/Logo";
import { MAINNETS } from "@/lib/scion";
import { cn } from "@/lib/utils";

/**
 * Illustrative Scion Wallet interface panels.
 * They depict released behaviour only (balances per network, send, confirm,
 * Normal/Secure modes, 24-hour hold, email code, auto-lock). Values are sample data.
 */

export function Panel({
  title = "Scion Wallet",
  right,
  children,
  className,
  label,
}: {
  title?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string | undefined;
  label: string;
}) {
  return (
    <figure
      role="img"
      aria-label={`Illustration: ${label}`}
      className={cn(
        "flex w-full max-w-[21rem] flex-col overflow-hidden rounded-lg border border-hairline bg-surface text-[0.8125rem] shadow-panel",
        className,
      )}
    >
      <div aria-hidden="true" className="contents">
        <div className="flex h-11 items-center justify-between border-b border-hairline px-4">
          <span className="flex items-center gap-2 font-medium">
            <ScionMark className="h-4 w-auto text-primary" />
            {title}
          </span>
          {right}
        </div>
        <div className="flex-1">{children}</div>
      </div>
    </figure>
  );
}

function NetworkPill({ name = "Ethereum" }: { name?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-surface-2 px-2 py-1 text-[0.6875rem] text-muted-foreground">
      <span className="size-1.5 rounded-full bg-primary" />
      {name}
      <ChevronDown className="size-3" />
    </span>
  );
}

function TokenBadge({ symbol }: { symbol: string }) {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface-2 font-mono text-[0.5625rem] font-medium tracking-wide text-foreground/80">
      {symbol}
    </span>
  );
}

function Row({ k, v, strong }: { k: string; v: ReactNode; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2">
      <span className="text-muted-foreground">{k}</span>
      <span className={cn("text-right font-mono text-[0.75rem]", strong && "text-foreground")}>{v}</span>
    </div>
  );
}

const ASSETS = [
  { symbol: "ETH", name: "Ether", amount: "1.2840" },
  { symbol: "USDC", name: "USD Coin", amount: "12,840.62" },
  { symbol: "USDT", name: "Tether", amount: "3,200.00" },
  { symbol: "DAI", name: "Dai", amount: "950.00" },
];

export function PortfolioPanel({ className }: { className?: string }) {
  return (
    <Panel label="wallet overview with asset balances on Ethereum" right={<NetworkPill />} className={className}>
      <div className="px-4 pb-4 pt-5">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Account 1</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] text-muted-foreground">
            0x71C4…9E2b <Copy className="size-3" />
          </span>
        </div>
        <p className="mt-4 font-mono text-[1.75rem] font-medium leading-none tracking-[-0.04em]">
          12,840.62 <span className="text-sm text-muted-foreground">USDC</span>
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <span className="flex h-9 items-center justify-center gap-1.5 rounded-md bg-primary font-medium text-primary-foreground">
            <ArrowUpRight className="size-3.5" /> Send
          </span>
          <span className="flex h-9 items-center justify-center gap-1.5 rounded-md border border-input font-medium">
            <ArrowDownLeft className="size-3.5" /> Receive
          </span>
        </div>
      </div>
      <div className="border-t border-hairline px-4 py-3">
        <p className="label-mono pb-1 text-ink-dim">Assets · Ethereum</p>
        <ul>
          {ASSETS.map((a) => (
            <li key={a.symbol} className="flex items-center gap-3 border-b border-hairline py-2.5 last:border-0">
              <TokenBadge symbol={a.symbol} />
              <span className="min-w-0 flex-1">
                <span className="block font-medium leading-tight">{a.symbol}</span>
                <span className="block text-[0.6875rem] text-muted-foreground">{a.name}</span>
              </span>
              <span className="font-mono text-[0.75rem]">{a.amount}</span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}

export function NetworkPanel({ className }: { className?: string }) {
  return (
    <Panel label="network selection listing the five supported mainnets" title="Select a network" className={className}>
      <div className="px-4 py-3">
        <p className="label-mono pb-1 text-ink-dim">Mainnets</p>
        <ul>
          {MAINNETS.map((n, i) => (
            <li key={n.name} className="flex items-center gap-3 border-b border-hairline py-2.5 last:border-0">
              <TokenBadge symbol={n.code} />
              <span className="min-w-0 flex-1">
                <span className="block font-medium leading-tight">{n.name}</span>
                <span className="block text-[0.6875rem] text-muted-foreground">
                  {n.type} · {n.currency}
                </span>
              </span>
              <span
                className={cn(
                  "flex size-4 items-center justify-center rounded-full border",
                  i === 0 ? "border-primary bg-primary text-primary-foreground" : "border-input",
                )}
              >
                {i === 0 ? <Check className="size-2.5" strokeWidth={3} /> : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center justify-between border-t border-hairline px-4 py-3 text-muted-foreground">
        <span>Show testnets</span>
        <span className="flex h-4 w-7 items-center rounded-full bg-surface-2 px-0.5">
          <span className="size-3 rounded-full bg-muted-foreground" />
        </span>
      </div>
    </Panel>
  );
}

export function SendPanel({ className }: { className?: string }) {
  return (
    <Panel label="send form with a choice between Normal and Secure transfer" title="Send" right={<NetworkPill />} className={className}>
      <div className="space-y-4 px-4 py-4">
        <div>
          <p className="label-mono pb-1.5 text-ink-dim">Recipient</p>
          <div className="flex h-10 items-center rounded-md border border-input px-3 font-mono text-[0.75rem]">
            0x9aF2…41C7
          </div>
        </div>
        <div>
          <p className="label-mono pb-1.5 text-ink-dim">Amount</p>
          <div className="flex h-10 items-center justify-between rounded-md border border-input px-3">
            <span className="font-mono text-[0.9375rem]">2,500.00</span>
            <span className="text-muted-foreground">USDC</span>
          </div>
        </div>
        <div>
          <p className="label-mono pb-1.5 text-ink-dim">Transfer mode</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md border border-primary/60 bg-primary/[0.07] p-3">
              <span className="flex items-center gap-1.5 font-medium">
                <Clock3 className="size-3.5 text-primary" /> Normal
              </span>
              <span className="mt-1 block text-[0.6875rem] leading-snug text-muted-foreground">
                Held 24 hours. Cancel before release.
              </span>
            </div>
            <div className="rounded-md border border-input p-3">
              <span className="flex items-center gap-1.5 font-medium">
                <Zap className="size-3.5" /> Secure
              </span>
              <span className="mt-1 block text-[0.6875rem] leading-snug text-muted-foreground">
                Instant. Verified by email code.
              </span>
            </div>
          </div>
        </div>
        <span className="flex h-9 items-center justify-center rounded-md bg-primary font-medium text-primary-foreground">
          Review transfer
        </span>
      </div>
    </Panel>
  );
}

export function ConfirmPanel({ className }: { className?: string }) {
  return (
    <Panel label="transaction review before signing" title="Review and confirm" className={className}>
      <div className="px-4 pb-4 pt-5">
        <p className="text-muted-foreground">You are sending</p>
        <p className="mt-2 font-mono text-[1.75rem] font-medium leading-none tracking-[-0.04em]">
          2,500.00 <span className="text-sm text-muted-foreground">USDC</span>
        </p>
        <div className="mt-5 divide-y divide-hairline border-y border-hairline">
          <Row k="To" v="0x9aF2…41C7" strong />
          <Row k="Network" v="Ethereum" />
          <Row k="Mode" v="Normal Transfer" />
          <Row k="Hold period" v="24 hours" />
          <Row k="Network fee" v="Shown before signing" />
        </div>
        <p className="mt-4 flex items-start gap-2 text-[0.6875rem] leading-snug text-muted-foreground">
          <KeyRound className="mt-px size-3.5 shrink-0 text-primary" />
          Signed locally on this device. Your keys are never sent to Scion.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <span className="flex h-9 items-center justify-center rounded-md border border-input font-medium">
            Reject
          </span>
          <span className="flex h-9 items-center justify-center rounded-md bg-primary font-medium text-primary-foreground">
            Confirm
          </span>
        </div>
      </div>
    </Panel>
  );
}

export function HoldRing({ className }: { className?: string }) {
  const r = 46;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 108 108" className={className} aria-hidden="true">
      <circle cx="54" cy="54" r={r} fill="none" strokeWidth="3" className="stroke-surface-2" />
      <circle
        cx="54"
        cy="54"
        r={r}
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * 0.115}
        transform="rotate(-90 54 54)"
        className="stroke-hold"
      />
    </svg>
  );
}

export function StatusPanel({ className }: { className?: string }) {
  return (
    <Panel
      label="a Normal Transfer held by the smart contract with time remaining, and Cancel and Speed up actions"
      title="Transfer status"
      right={
        <span className="label-mono inline-flex items-center gap-1.5 rounded-sm border border-hold/40 px-1.5 py-1 leading-none text-hold">
          <span className="size-1.5 rounded-full bg-hold" /> Held
        </span>
      }
      className={className}
    >
      <div className="px-4 pb-4 pt-5">
        <div className="flex items-center gap-4">
          <div className="relative size-[5.5rem] shrink-0">
            <HoldRing className="size-full" />
            <span className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-[0.9375rem] font-medium leading-none">21:14</span>
              <span className="label-mono mt-1 text-[0.5625rem] text-ink-dim">left</span>
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-mono text-lg font-medium leading-none tracking-[-0.03em]">
              2,500.00 <span className="text-xs text-muted-foreground">USDC</span>
            </p>
            <p className="mt-2 font-mono text-[0.6875rem] text-muted-foreground">to 0x9aF2…41C7</p>
            <p className="mt-1 text-[0.6875rem] text-muted-foreground">Normal Transfer · Ethereum</p>
          </div>
        </div>

        <ol className="mt-5 space-y-3 border-t border-hairline pt-4">
          <li className="flex items-center gap-3">
            <span className="flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="size-2.5" strokeWidth={3} />
            </span>
            <span className="flex-1">Sent to contract</span>
            <span className="font-mono text-[0.6875rem] text-muted-foreground">09:42</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="flex size-4 items-center justify-center rounded-full border border-hold">
              <span className="size-1.5 rounded-full bg-hold" />
            </span>
            <span className="flex-1">Held by smart contract</span>
            <span className="font-mono text-[0.6875rem] text-hold">Now</span>
          </li>
          <li className="flex items-center gap-3 text-muted-foreground">
            <span className="size-4 rounded-full border border-input" />
            <span className="flex-1">Released to recipient</span>
            <span className="font-mono text-[0.6875rem]">Tomorrow 09:42</span>
          </li>
        </ol>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <span className="flex h-9 items-center justify-center rounded-md border border-input font-medium">
            Cancel
          </span>
          <span className="flex h-9 items-center justify-center rounded-md border border-input font-medium">
            Speed up
          </span>
        </div>
      </div>
    </Panel>
  );
}

export function NoticePanel({ className }: { className?: string }) {
  return (
    <Panel label="security prompts: an email code request and an auto-lock notice" title="Security" className={className}>
      <div className="space-y-3 px-4 py-4">
        <div className="rounded-md border border-hairline bg-surface-2/60 p-3.5">
          <p className="flex items-center gap-2 font-medium">
            <Mail className="size-3.5 text-primary" /> Enter the code we emailed you
          </p>
          <p className="mt-1.5 text-[0.6875rem] leading-snug text-muted-foreground">
            Secure Transfers are verified with a one-time code before signing.
          </p>
          <div className="mt-3 grid grid-cols-6 gap-1.5">
            {["4", "8", "1", "", "", ""].map((d, i) => (
              <span
                key={i}
                className={cn(
                  "flex h-9 items-center justify-center rounded-sm border font-mono text-sm",
                  i === 3 ? "border-primary" : "border-input",
                )}
              >
                {d}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-md border border-hairline p-3.5">
          <Lock className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
          <div>
            <p className="font-medium">Wallet locked</p>
            <p className="mt-1 text-[0.6875rem] leading-snug text-muted-foreground">
              Locked after 15 minutes of inactivity. Enter your wallet password to continue.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-md border border-hairline p-3.5">
          <Clock3 className="mt-0.5 size-3.5 shrink-0 text-hold" />
          <div>
            <p className="font-medium">Transfer is on hold</p>
            <p className="mt-1 text-[0.6875rem] leading-snug text-muted-foreground">
              You can cancel this Normal Transfer until the hold period ends.
            </p>
          </div>
        </div>
      </div>
    </Panel>
  );
}
