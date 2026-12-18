import { ArrowUpRight } from "lucide-react";

import {
  ConfirmPanel,
  NetworkPanel,
  NoticePanel,
  PortfolioPanel,
  SendPanel,
  StatusPanel,
} from "@/components/mockups/WalletPanels";
import { CONTRACTS, LISTED_STABLECOINS, MAINNETS, ROADMAP, SHIELD_CAPABILITIES, TESTNETS } from "@/lib/scion";
import { StatusTag } from "./primitives";

function Chip({ children }: { children: string }) {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface-2 font-mono text-[0.5625rem] font-medium tracking-wide text-foreground/85">
      {children}
    </span>
  );
}

export function NetworkTable({ withTestnets = false }: { withTestnets?: boolean }) {
  return (
    <div className="overflow-hidden rounded-lg border border-hairline">
      <div className="flex items-center justify-between gap-4 border-b border-hairline bg-surface px-5 py-4">
        <h3 className="text-base font-medium">Supported networks</h3>
        <StatusTag status="live" />
      </div>
      <ul>
        {MAINNETS.map((n, i) => (
          <li
            key={n.name}
            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-hairline px-5 py-4 last:border-0"
          >
            <span className="label-mono w-5 text-ink-dim">0{i + 1}</span>
            <span className="flex min-w-0 items-center gap-3">
              <Chip>{n.code}</Chip>
              <span className="min-w-0">
                <span className="block truncate font-medium">{n.full}</span>
                <span className="block text-sm text-muted-foreground">Native currency {n.currency}</span>
              </span>
            </span>
            <span className="label-mono rounded-sm border border-hairline px-1.5 py-1 leading-none text-muted-foreground">
              {n.type}
            </span>
          </li>
        ))}
      </ul>
      {withTestnets ? (
        <div className="border-t border-hairline bg-surface px-5 py-5">
          <p className="label-mono text-ink-dim">Testnets for practice</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {TESTNETS.map((t) => (
              <li key={t.name} className="rounded-sm border border-hairline px-2.5 py-1.5 text-sm text-muted-foreground">
                {t.name} <span className="text-ink-dim">· {t.pairs} · {t.currency}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function AssetBlocks() {
  return (
    <div className="overflow-hidden rounded-lg border border-hairline">
      <div className="flex items-center justify-between gap-4 border-b border-hairline bg-surface px-5 py-4">
        <h3 className="text-base font-medium">Supported assets</h3>
        <StatusTag status="live" />
      </div>
      <div className="border-b border-hairline px-5 py-5">
        <p className="label-mono text-ink-dim">Native currencies</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
          {MAINNETS.map((n) => (
            <li key={n.currency} className="flex items-center gap-2.5">
              <Chip>{n.currency}</Chip>
              <span className="text-sm text-muted-foreground">{n.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-b border-hairline px-5 py-5">
        <p className="label-mono text-ink-dim">Stablecoins listed on scion.digital</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-3">
          {LISTED_STABLECOINS.map((s) => (
            <li key={`${s.symbol}-${s.network}`} className="flex items-center gap-2.5">
              <Chip>{s.symbol}</Chip>
              <span className="min-w-0 text-sm leading-tight">
                <span className="block font-medium">{s.symbol}</span>
                <span className="block truncate text-muted-foreground">{s.network}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-ink-dim">
          These are the stablecoins Scion currently lists as accepted for subscription payments.
        </p>
      </div>
      <div className="px-5 py-5">
        <p className="label-mono text-ink-dim">Custom tokens</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Import ERC-20 tokens on EVM networks and TRC-20 tokens on Tron by contract address. Name,
          symbol and decimals are fetched automatically.
        </p>
      </div>
    </div>
  );
}

export function RoadmapList() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-lg border border-dashed border-foreground/20 bg-hairline sm:grid-cols-2">
      {ROADMAP.map((r) => (
        <li key={r.title} className="bg-background p-6 sm:p-7">
          <StatusTag status={r.status} />
          <h3 className="mt-5 text-lg font-medium tracking-[-0.02em]">{r.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function ContractTable() {
  return (
    <div className="overflow-x-auto rounded-lg border border-hairline">
      <table className="w-full min-w-[40rem] text-left text-sm">
        <caption className="sr-only">TransactionReversalContract deployments</caption>
        <thead>
          <tr className="label-mono border-b border-hairline bg-surface text-ink-dim">
            <th scope="col" className="px-5 py-4 font-normal">Network</th>
            <th scope="col" className="px-5 py-4 font-normal">Contract address</th>
            <th scope="col" className="px-5 py-4 font-normal">Explorer</th>
          </tr>
        </thead>
        <tbody>
          {CONTRACTS.map((c) => (
            <tr key={c.network} className="border-b border-hairline last:border-0">
              <th scope="row" className="whitespace-nowrap px-5 py-4 font-medium">{c.network}</th>
              <td className="px-5 py-4 font-mono text-[0.75rem] text-muted-foreground">{c.address}</td>
              <td className="px-5 py-4">
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-foreground/25 underline-offset-4 hover:decoration-primary"
                >
                  {c.explorer}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const SHOWCASE = [
  { key: "overview", caption: "Overview and asset balances", node: <PortfolioPanel /> },
  { key: "network", caption: "Network selection", node: <NetworkPanel /> },
  { key: "send", caption: "Send and choose a mode", node: <SendPanel /> },
  { key: "confirm", caption: "Transaction confirmation", node: <ConfirmPanel /> },
  { key: "status", caption: "Transfer status", node: <StatusPanel /> },
  { key: "security", caption: "Security notifications", node: <NoticePanel /> },
];

export function InterfaceShowcase() {
  return (
    <div>
      <div
        role="region"
        aria-label="Interface previews"
        tabIndex={0}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12 lg:overflow-visible lg:px-0"
      >
        {SHOWCASE.map((s, i) => (
          <div key={s.key} className="w-[82vw] max-w-[21rem] shrink-0 snap-center lg:w-auto lg:max-w-none">
            <p className="label-mono mb-4 flex gap-3 text-muted-foreground">
              <span className="text-primary">0{i + 1}</span>
              {s.caption}
            </p>
            {s.node}
          </div>
        ))}
      </div>
      <p className="label-mono mt-8 text-ink-dim">
        Illustrative previews with sample data · They depict released behaviour; the extension's appearance may differ
      </p>
    </div>
  );
}

export function ShieldRoadmap() {
  return (
    <div className="overflow-hidden rounded-lg border border-dashed border-foreground/20">
      <div className="grid gap-px bg-hairline lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="bg-background p-6 sm:p-9">
          <StatusTag status="development" />
          <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
            Fraud Control and Security Shield
          </h3>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">
            Scion is building a transaction-screening layer that looks at an outgoing transfer
            before you sign it. None of it is available today, and nothing below should be read as
            a description of the current product.
          </p>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-md border border-hairline bg-hairline sm:grid-cols-2">
            <div className="bg-surface p-5">
              <dt className="label-mono text-ink-dim">Basic protection</dt>
              <dd className="mt-2 text-sm leading-relaxed">Intended to remain free.</dd>
            </div>
            <div className="bg-surface p-5">
              <dt className="label-mono text-ink-dim">Security Shield</dt>
              <dd className="mt-2 text-sm leading-relaxed">
                Advanced transaction analysis, planned as a paid offering.
              </dd>
            </div>
          </dl>
        </div>
        <div className="bg-background p-6 sm:p-9">
          <p className="label-mono text-ink-dim">Planned capabilities</p>
          <ul className="mt-4">
            {SHIELD_CAPABILITIES.map((c, i) => (
              <li
                key={c}
                className="flex items-center justify-between gap-4 border-b border-hairline py-3.5 text-[0.9375rem] last:border-0"
              >
                <span className="flex min-w-0 items-baseline gap-4">
                  <span className="label-mono text-ink-dim">{String(i + 1).padStart(2, "0")}</span>
                  <span>{c}</span>
                </span>
                <span className="label-mono shrink-0 text-ink-dim">Upcoming</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
