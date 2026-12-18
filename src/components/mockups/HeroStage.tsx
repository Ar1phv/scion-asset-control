import { Lock, Puzzle } from "lucide-react";

import { ScionMark } from "@/components/site/Logo";
import { PortfolioPanel, SendPanel, StatusPanel } from "./WalletPanels";

/** Desktop browser frame showing the Scion Wallet extension. Illustrative. */
export function HeroStage() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-10 -top-24 bottom-1/3 bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_oklab,var(--primary)_13%,transparent),transparent_62%)]"
      />
      <div className="relative overflow-hidden rounded-xl border border-hairline bg-background shadow-stage">
        {/* Browser chrome */}
        <div aria-hidden="true" className="flex h-12 items-center gap-3 border-b border-hairline bg-surface px-4">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-surface-2" />
            <span className="size-2.5 rounded-full bg-surface-2" />
            <span className="size-2.5 rounded-full bg-surface-2" />
          </span>
          <span className="mx-auto flex h-7 w-full max-w-md items-center gap-2 rounded-md bg-background px-3 text-[0.6875rem] text-ink-dim">
            <Lock className="size-3" /> Scion Wallet — Chrome extension
          </span>
          <span className="hidden items-center gap-2 sm:flex">
            <Puzzle className="size-4 text-ink-dim" />
            <span className="flex size-7 items-center justify-center rounded-md border border-primary/40 bg-primary/10">
              <ScionMark className="h-3.5 w-auto text-primary" />
            </span>
          </span>
        </div>

        <div className="grid-field relative px-4 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--background)_95%)]"
          />
          <div className="relative grid items-start justify-items-center gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            <PortfolioPanel />
            <SendPanel className="hidden md:flex lg:mt-10" />
            <StatusPanel className="hidden lg:flex" />
          </div>
        </div>
      </div>
      <p className="label-mono mt-4 text-center text-ink-dim">
        Illustrative interface with sample data · The extension's appearance may differ
      </p>
    </div>
  );
}
