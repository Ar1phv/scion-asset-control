import { createFileRoute } from "@tanstack/react-router";
import { Building2, User } from "lucide-react";

import { HeroStage } from "@/components/mockups/HeroStage";
import { FaqList } from "@/components/site/FaqList";
import {
  AccessNote,
  Eyebrow,
  FinalCta,
  GetScionButton,
  SecondaryLink,
  Section,
  SectionHeading,
  StatusTag,
  TextLink,
} from "@/components/site/primitives";
import { AssetBlocks, InterfaceShowcase, NetworkTable, RoadmapList } from "@/components/site/sections";
import { TransferCompare } from "@/components/site/TransferCompare";
import { CORE_FAQ, type Status } from "@/lib/scion";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "Scion — Your assets. Your control. One wallet.",
      "Scion Wallet is a non-custodial digital asset wallet for Chrome. Manage assets on five networks and choose between a 24-hour held transfer or an instant, code-verified one.",
    ),
  component: Index,
});

const PROPOSITION: { title: string; body: string; status: Status }[] = [
  {
    title: "Non-custodial by design",
    body: "Keys and seed phrases are created inside the extension and stay encrypted on your device. Scion holds no copy.",
    status: "live",
  },
  {
    title: "Five networks, one wallet",
    body: "Ethereum, Polygon, BNB Smart Chain, Avalanche and Tron, with custom networks and tokens when you need them.",
    status: "live",
  },
  {
    title: "Two ways to send",
    body: "Hold a transfer in a smart contract for 24 hours, or send instantly after verifying an emailed code.",
    status: "live",
  },
  {
    title: "You execute every transaction",
    body: "Each transfer is reviewed, confirmed and signed locally by you. Nothing moves without your signature.",
    status: "live",
  },
  {
    title: "Unified portfolio",
    body: "A single view of balances across networks. Today, balances are viewed network by network.",
    status: "development",
  },
];

const SECURITY: { title: string; body: string; status: Status }[] = [
  {
    title: "Non-custodial architecture",
    body: "Private keys never leave your device and are never transmitted to Scion's servers.",
    status: "live",
  },
  {
    title: "Transaction awareness",
    body: "Recipient, amount, network, mode and the active hold period are shown for review before you sign.",
    status: "live",
  },
  {
    title: "Security infrastructure",
    body: "AES-256-GCM vault encryption, an isolated service worker, emailed codes on every login and automatic locking.",
    status: "live",
  },
  {
    title: "Recipient verification",
    body: "Checks on the address you are sending to, as part of the upcoming Fraud Control work.",
    status: "development",
  },
  {
    title: "Risk warnings",
    body: "Risk-based warnings on outgoing transactions, planned with Security Shield.",
    status: "development",
  },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="grid-field pointer-events-none absolute inset-x-0 top-0 h-[44rem] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)]"
        />
        <div className="shell relative pt-32 sm:pt-44">
          <div className="mx-auto max-w-4xl text-center">
            <div className="animate-rise">
              <span className="label-mono inline-flex items-center gap-2 rounded-sm border border-hairline bg-surface px-2.5 py-1.5 text-muted-foreground">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                Non-custodial wallet for Chrome · Beta
              </span>
              <h1 className="display mt-8 text-[2.75rem] sm:text-7xl lg:text-[5.5rem]">
                Your assets. Your control. <span className="text-primary">One wallet.</span>
              </h1>
            </div>
            <div className="animate-rise [animation-delay:120ms]">
              <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
                Manage digital assets across supported networks with a wallet designed around
                control, transparency and security.
              </p>
              <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <GetScionButton />
                <SecondaryLink to="/security">Explore Security</SecondaryLink>
              </div>
              <AccessNote className="mt-6" />
            </div>
          </div>
          <div className="mt-16 animate-rise [animation-delay:260ms] sm:mt-24">
            <HeroStage />
          </div>
        </div>
      </section>

      {/* Product proposition */}
      <Section className="mt-20 sm:mt-28">
        <SectionHeading
          index="01"
          eyebrow="Product"
          title="A wallet that keeps you in the decision."
          lede="Scion is built around a simple idea: you hold the keys, you see what you are about to sign, and you decide how a transfer should settle."
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-6">
          {PROPOSITION.map((p, i) => (
            <li
              key={p.title}
              className={`flex flex-col bg-background p-6 transition-colors duration-300 hover:bg-surface sm:p-8 ${
                i < 3 ? "lg:col-span-2" : "lg:col-span-3"
              } ${i === 4 ? "sm:col-span-2" : ""}`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="label-mono text-ink-dim">0{i + 1}</span>
                <StatusTag status={p.status} />
              </div>
              <h3 className="mt-10 text-xl font-medium tracking-[-0.025em]">{p.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <TextLink to="/product">See how the product works</TextLink>
        </div>
      </Section>

      {/* Transfer flexibility */}
      <Section>
        <SectionHeading
          index="02"
          eyebrow="Transfers"
          title="Choose how each transfer settles."
          lede="Every send starts with one decision. Give yourself a 24-hour window to cancel, or settle immediately after verifying it is you."
        />
        <div className="mt-14">
          <TransferCompare />
        </div>
      </Section>

      {/* Security */}
      <Section className="bg-surface/40">
        <SectionHeading
          index="03"
          eyebrow="Security"
          title="Security you can inspect, not just trust."
          lede="Scion's approach is user control, clear information before signing, and publicly verifiable contracts. No wallet removes risk entirely, and Scion does not claim to."
        />
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <ul className="lg:col-span-7">
            {SECURITY.map((s) => (
              <li
                key={s.title}
                className="grid gap-3 border-t border-hairline py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8"
              >
                <div>
                  <h3 className="text-lg font-medium tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
                <StatusTag status={s.status} className="self-start justify-self-start sm:mt-1" />
              </li>
            ))}
          </ul>

          <aside className="lg:col-span-5">
            <div className="rounded-lg border border-hairline bg-background p-6 sm:p-8 lg:sticky lg:top-24">
              <p className="label-mono text-ink-dim">Where your data lives</p>
              <div className="mt-6 space-y-px overflow-hidden rounded-md border border-hairline bg-hairline">
                <div className="bg-surface p-5">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                    On your device, encrypted
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Private keys · Seed phrase · Wallet addresses · Token and network settings
                  </p>
                </div>
                <div className="bg-surface p-5">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <span className="size-1.5 rounded-full bg-muted-foreground" aria-hidden="true" />
                    On Scion's servers
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Name and email · Subscription status · Organisation verification documents
                    (enterprise accounts)
                  </p>
                </div>
                <div className="bg-surface p-5">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <span className="size-1.5 rounded-full bg-hold" aria-hidden="true" />
                    On public blockchains
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Your transactions and the verified contract that holds Normal Transfers
                  </p>
                </div>
              </div>
              <div className="mt-7">
                <TextLink to="/security">Read the security overview</TextLink>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {/* Networks and assets */}
      <Section>
        <SectionHeading
          index="04"
          eyebrow="Networks and assets"
          title="What Scion supports today, and what comes next."
          lede="Available and planned are kept apart on purpose. If something is not marked available, it has not been released."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <NetworkTable />
          <AssetBlocks />
        </div>
        <div className="mt-14">
          <Eyebrow>Roadmap · Not yet available</Eyebrow>
          <div className="mt-5">
            <RoadmapList />
          </div>
        </div>
        <div className="mt-8">
          <TextLink to="/networks">Network details and contract addresses</TextLink>
        </div>
      </Section>

      {/* Interface showcase */}
      <Section className="overflow-hidden bg-surface/40">
        <SectionHeading
          index="05"
          eyebrow="Interface"
          title="Clear at every step of a transfer."
          lede="From choosing a network to watching a held transfer count down, each screen answers one question: what is about to happen to my assets?"
        />
        <div className="mt-14">
          <InterfaceShowcase />
        </div>
      </Section>

      {/* Retail and enterprise */}
      <Section>
        <SectionHeading
          index="06"
          eyebrow="Who it is for"
          title="For individuals. For organisations."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline lg:grid-cols-2">
          <article className="flex flex-col bg-background p-7 sm:p-10">
            <User className="size-5 text-muted-foreground" aria-hidden="true" />
            <p className="label-mono mt-8 text-ink-dim">Individuals</p>
            <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
              Straightforward control of your own assets.
            </h3>
            <ul className="mt-7 space-y-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
              <li className="border-t border-hairline pt-3">Create or import a wallet and keep the keys yourself.</li>
              <li className="border-t border-hairline pt-3">Send, receive and review activity on five networks.</li>
              <li className="border-t border-hairline pt-3">Keep a 24-hour cancel window on transfers you are unsure about.</li>
            </ul>
            <div className="mt-auto pt-9">
              <GetScionButton />
            </div>
          </article>
          <article className="flex flex-col bg-surface p-7 sm:p-10">
            <Building2 className="size-5 text-muted-foreground" aria-hidden="true" />
            <p className="label-mono mt-8 text-ink-dim">Enterprise</p>
            <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
              A foundation for organisational asset management.
            </h3>
            <ul className="mt-7 space-y-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
              <li className="border-t border-hairline pt-3">Give your team wallet access under one verified organisation account.</li>
              <li className="border-t border-hairline pt-3">Invite people individually or in bulk, and manage access centrally.</li>
              <li className="border-t border-hairline pt-3">Each person keeps their own keys. Admins never see wallets or activity.</li>
            </ul>
            <div className="mt-auto pt-9">
              <SecondaryLink to="/enterprise" hash="enquire">Make an enterprise enquiry</SecondaryLink>
            </div>
          </article>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow index="07">Questions</Eyebrow>
            <h2 className="display mt-5 text-[2rem] sm:text-[2.75rem]">Answers, stated plainly.</h2>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted-foreground">
              Every answer here reflects Scion's published guide, terms and privacy policy.
            </p>
            <div className="mt-7">
              <TextLink to="/resources">More in Resources</TextLink>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={CORE_FAQ} />
          </div>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
