import { createFileRoute } from "@tanstack/react-router";

import { NetworkPanel } from "@/components/mockups/WalletPanels";
import {
  Eyebrow,
  FinalCta,
  GetScionButton,
  PageHero,
  SecondaryLink,
  Section,
  SectionHeading,
  SpecRow,
} from "@/components/site/primitives";
import { AssetBlocks, ContractTable, NetworkTable, RoadmapList } from "@/components/site/sections";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/networks")({
  head: () =>
    pageMeta(
      "Networks and assets — Scion Wallet",
      "Scion Wallet supports Ethereum, Polygon, BNB Smart Chain, Avalanche and Tron. See supported assets, contract addresses and the multichain roadmap.",
    ),
  component: NetworksPage,
});

function NetworksPage() {
  return (
    <>
      <PageHero
        eyebrow="Networks"
        title="Five networks today. A measured path to more."
        lede="Scion supports four EVM networks and Tron. This page lists exactly what is available now, and separately, what is planned."
      >
        <GetScionButton />
        <SecondaryLink to="/networks" hash="roadmap">See the roadmap</SecondaryLink>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading className="lg:block" index="01" eyebrow="Available now" title="Supported networks." />
            <div className="mt-10">
              <NetworkTable withTestnets />
            </div>
            <dl className="mt-10">
              <SpecRow term="Custom networks">
                Add any EVM or TVM network by providing an RPC URL. Custom network details are stored locally and encrypted.
              </SpecRow>
              <SpecRow term="Testnets">
                Switch on testnet visibility in the extension settings to practise with Sepolia, Amoy or Tron Shasta before using real funds.
              </SpecRow>
            </dl>
          </div>
          <div className="flex justify-center lg:col-span-5 lg:justify-end lg:pt-24">
            <NetworkPanel />
          </div>
        </div>
      </Section>

      <Section className="bg-surface/40">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading className="lg:block" index="02" eyebrow="Available now" title="Supported assets." />
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-muted-foreground">
              Scion works with each network's native currency and with standard tokens you add
              yourself. It does not yet ship a curated default token list.
            </p>
          </div>
          <div className="lg:col-span-7">
            <AssetBlocks />
          </div>
        </div>
      </Section>

      <Section id="contracts" className="scroll-mt-16">
        <SectionHeading
          index="03"
          eyebrow="On-chain"
          title="The contract behind Normal Transfers."
          lede="TransactionReversalContract is deployed on every supported mainnet. The source is publicly verified, so anyone can read exactly what it does."
        />
        <div className="mt-14">
          <ContractTable />
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-dim">
          Addresses are as published in Scion's Terms of Service. Always confirm an address on the
          block explorer before relying on it.
        </p>
      </Section>

      <Section id="roadmap" className="scroll-mt-16 bg-surface/40">
        <SectionHeading
          index="04"
          eyebrow="Multichain roadmap"
          title="Planned, and labelled as such."
          lede="Scion's direction is curated support for major tokens and a single portfolio across networks. None of the items below are available yet."
        />
        <div className="mt-14">
          <Eyebrow>Not yet available</Eyebrow>
          <div className="mt-5">
            <RoadmapList />
          </div>
        </div>
      </Section>

      <FinalCta
        title="Use Scion on the networks you already rely on."
        secondary={<SecondaryLink to="/product">See how it works</SecondaryLink>}
      />
    </>
  );
}
