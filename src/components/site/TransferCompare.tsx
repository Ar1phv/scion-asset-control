import { Check, Clock3, Minus, Zap } from "lucide-react";

import { cn } from "@/lib/utils";

function Step({
  n,
  title,
  body,
  tone = "default",
  last,
}: {
  n: string;
  title: string;
  body: string;
  tone?: "default" | "hold" | "final";
  last?: boolean;
}) {
  return (
    <li className="relative flex gap-4 pb-7 last:pb-0">
      {!last ? (
        <span aria-hidden="true" className="absolute left-[0.6875rem] top-7 h-[calc(100%-1.75rem)] w-px bg-hairline" />
      ) : null}
      <span
        className={cn(
          "relative flex size-[1.4375rem] shrink-0 items-center justify-center rounded-full border font-mono text-[0.625rem]",
          tone === "hold" && "border-hold text-hold",
          tone === "final" && "border-primary bg-primary text-primary-foreground",
          tone === "default" && "border-input text-muted-foreground",
        )}
      >
        {n}
      </span>
      <div className="min-w-0 pt-px">
        <p className="font-medium leading-snug">{title}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
      </div>
    </li>
  );
}

const ROWS: { k: string; normal: string; secure: string }[] = [
  { k: "Settlement", normal: "After a 24-hour hold", secure: "Immediately" },
  { k: "Route", normal: "Via a public smart contract", secure: "Direct, on-chain" },
  { k: "Cancel before release", normal: "yes", secure: "no" },
  { k: "Email one-time code", normal: "To speed up", secure: "Before signing" },
  { k: "Reversible after settlement", normal: "no", secure: "no" },
];

function Cell({ v }: { v: string }) {
  if (v === "yes")
    return (
      <span className="inline-flex items-center gap-1.5 text-foreground">
        <Check className="size-4 text-primary" aria-hidden="true" /> Yes
      </span>
    );
  if (v === "no")
    return (
      <span className="inline-flex items-center gap-1.5 text-muted-foreground">
        <Minus className="size-4" aria-hidden="true" /> No
      </span>
    );
  return <span>{v}</span>;
}

export function TransferCompare() {
  return (
    <div>
      <div className="grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline lg:grid-cols-2">
        <article className="bg-surface p-6 sm:p-9">
          <header className="flex items-start justify-between gap-4">
            <div>
              <p className="label-mono text-hold">24-hour hold</p>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em]">Normal Transfer</h3>
            </div>
            <Clock3 className="size-5 text-hold" aria-hidden="true" />
          </header>
          <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted-foreground">
            For larger amounts and new counterparties. Your funds wait in a smart contract, giving
            you a window to change your mind.
          </p>
          {/* Timeline bar */}
          <div aria-hidden="true" className="mt-8">
            <div className="flex h-2 overflow-hidden rounded-full bg-surface-2">
              <span className="w-[6%] bg-foreground/60" />
              <span className="w-[82%] bg-hold/70" />
              <span className="w-[12%] bg-primary" />
            </div>
            <div className="label-mono mt-2.5 flex justify-between text-ink-dim">
              <span>Send</span>
              <span className="text-hold">Held · cancel or speed up</span>
              <span>Released</span>
            </div>
          </div>
          <ol className="mt-9">
            <Step n="1" title="You confirm and sign" body="The transfer amount is sent to Scion's TransactionReversalContract on the network you chose — not to the recipient." />
            <Step n="2" tone="hold" title="The contract holds the funds for 24 hours" body="The recipient cannot access them. You can cancel to have the amount returned, or speed up with an emailed code to release at once." />
            <Step n="3" tone="final" last title="Funds are released" body="When the hold ends, the release is executed automatically. From this point the transfer is final." />
          </ol>
        </article>

        <article className="bg-surface p-6 sm:p-9">
          <header className="flex items-start justify-between gap-4">
            <div>
              <p className="label-mono text-primary">Instant</p>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em]">Secure Transfer</h3>
            </div>
            <Zap className="size-5 text-primary" aria-hidden="true" />
          </header>
          <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted-foreground">
            For everyday transfers where speed matters. A one-time code confirms it is you before
            anything is signed.
          </p>
          <div aria-hidden="true" className="mt-8">
            <div className="flex h-2 overflow-hidden rounded-full bg-surface-2">
              <span className="w-[6%] bg-foreground/60" />
              <span className="w-[12%] bg-primary" />
            </div>
            <div className="label-mono mt-2.5 flex gap-6 text-ink-dim">
              <span>Code</span>
              <span className="text-primary">Settled</span>
            </div>
          </div>
          <ol className="mt-9">
            <Step n="1" title="You verify a one-time code" body="A code is sent to your registered email. After verifying, further Secure Transfers skip the code for a session window you control (60 minutes by default)." />
            <Step n="2" title="The extension signs and broadcasts" body="The transaction goes directly to the blockchain. No smart contract intermediary, no hold period." />
            <Step n="3" tone="final" last title="Funds arrive" body="Once the network confirms the transaction it is final and cannot be cancelled or reversed." />
          </ol>
        </article>
      </div>

      <div className="mt-8 overflow-x-auto rounded-lg border border-hairline">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <caption className="sr-only">Normal Transfer compared with Secure Transfer</caption>
          <thead>
            <tr className="label-mono border-b border-hairline text-ink-dim">
              <th scope="col" className="px-5 py-4 font-normal">At a glance</th>
              <th scope="col" className="px-5 py-4 font-normal">Normal Transfer</th>
              <th scope="col" className="px-5 py-4 font-normal">Secure Transfer</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.k} className="border-b border-hairline last:border-0">
                <th scope="row" className="px-5 py-4 font-normal text-muted-foreground">{r.k}</th>
                <td className="px-5 py-4"><Cell v={r.normal} /></td>
                <td className="px-5 py-4"><Cell v={r.secure} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-dim">
        The 24-hour window exists only while funds are held by the contract. Once funds are
        released — or a Secure Transfer is confirmed — the transaction is final. Network gas fees
        are consumed by the blockchain and are not refunded in any case.
      </p>
    </div>
  );
}
