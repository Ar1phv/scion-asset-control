import { createFileRoute } from "@tanstack/react-router";
import { Check, X } from "lucide-react";

import { NoticePanel, StatusPanel } from "@/components/mockups/WalletPanels";
import {
  FinalCta,
  GetScionButton,
  PageHero,
  SecondaryLink,
  Section,
  SectionHeading,
  SpecRow,
  TextLink,
} from "@/components/site/primitives";
import { ShieldRoadmap } from "@/components/site/sections";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/security")({
  head: () =>
    pageMeta(
      "Security — How Scion Wallet protects keys and transfers",
      "Scion's security model in plain terms: non-custodial keys, local AES-256-GCM encryption, verified smart contracts, and what is still in development.",
    ),
  component: SecurityPage,
});

const HOLDS = ["Private keys and seed phrase", "Wallet account names and addresses", "Transaction history and balances"];
const KEEPS = ["Name and email address", "Subscription status and payment wallet address", "Organisation verification documents (enterprise accounts only)"];

const ESSENTIALS = [
  { t: "Back up your seed phrase", b: "Write it on paper and store it offline. Never screenshot it or save it digitally." },
  { t: "Never share your keys", b: "Scion will never ask for your seed phrase or private key. Nor will its support staff." },
  { t: "Use strong, unique passwords", b: "One for your scion.digital account and a different one for the extension vault." },
  { t: "Keep auto-lock on", b: "Set the wallet to lock after inactivity in Settings, then Advanced Settings." },
];

function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security"
        title="Control first. Claims kept honest."
        lede="Scion's security rests on three things: you hold the keys, you see what you sign, and the contract that holds your transfers is public. This page explains each, and is clear about what is not yet built."
      >
        <GetScionButton />
        <SecondaryLink to="/networks" hash="contracts">View contract addresses</SecondaryLink>
      </PageHero>

      <Section>
        <SectionHeading
          index="01"
          eyebrow="Non-custodial architecture"
          title="Scion cannot move your funds, because it never has your keys."
          lede="The extension is the wallet. The website and backend handle sign-in, subscriptions and the scheduled release of held transfers. They never receive key material."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline lg:grid-cols-2">
          <div className="bg-surface p-6 sm:p-9">
            <p className="label-mono text-primary">Stays on your device</p>
            <ul className="mt-6 space-y-4">
              {HOLDS.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[0.9375rem]">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" /> {h}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm leading-relaxed text-muted-foreground">
              Encrypted before storage. Scion does not collect, transmit or store any of it.
            </p>
          </div>
          <div className="bg-background p-6 sm:p-9">
            <p className="label-mono text-ink-dim">Held by Scion</p>
            <ul className="mt-6 space-y-4">
              {KEEPS.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[0.9375rem] text-muted-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" /> {h}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm leading-relaxed text-muted-foreground">
              For Normal Transfers, the backend also receives scheduling metadata (such as the
              transaction hash and release time). It is processed anonymously and is not linked
              to your identity.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-surface/40">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              className="lg:block"
              index="02"
              eyebrow="Security infrastructure"
              title="The technical detail, without the gloss."
            />
            <dl className="mt-10">
              <SpecRow term="Vault encryption">AES-256-GCM, authenticated encryption with integrity protection.</SpecRow>
              <SpecRow term="Key derivation">PBKDF2 with SHA-256, 600,000 iterations, and a unique random 16-byte salt per vault.</SpecRow>
              <SpecRow term="Isolation">All cryptographic operations run in the extension's service worker using the Web Crypto API. Raw key material is not exposed to the interface layer or to web pages.</SpecRow>
              <SpecRow term="Unlock key">Held only in memory while the wallet is unlocked, and cleared on lock, idle timeout or when the browser session ends.</SpecRow>
              <SpecRow term="Login">Every login requires a one-time code sent by email, including Google sign-in.</SpecRow>
              <SpecRow term="Message handling">The service worker validates the origin and schema of incoming messages, rate-limits requests, sanitises input and only exposes an allowlisted set of wallet functions.</SpecRow>
              <SpecRow term="Transport">All communication with Scion's backend uses HTTPS.</SpecRow>
            </dl>
          </div>
          <div className="flex flex-col items-center gap-6 lg:col-span-5 lg:items-end">
            <NoticePanel />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="order-2 flex justify-center lg:order-1 lg:col-span-5 lg:justify-start">
            <StatusPanel />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <SectionHeading
              className="lg:block"
              index="03"
              eyebrow="Transaction awareness"
              title="Time to notice a mistake, while it can still be undone."
            />
            <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-muted-foreground">
              Before you sign, the extension shows the recipient, amount, network, transfer mode
              and the active hold period. With a Normal Transfer, the funds then wait in a public
              smart contract for 24 hours.
            </p>
            <dl className="mt-10">
              <SpecRow term="Contract">TransactionReversalContract, open source and publicly verified on each supported network's block explorer.</SpecRow>
              <SpecRow term="Built with">OpenZeppelin ReentrancyGuard, Ownable2Step and Pausable.</SpecRow>
              <SpecRow term="Authorisation">Each held transfer is authorised by a single-use signature bound to sender, receiver, amount, chain and contract, with replay protection.</SpecRow>
              <SpecRow term="Owner controls">The contract owner can adjust the hold period (between 1 minute and 30 days; currently 24 hours) and can pause the contract. While paused, an emergency withdrawal returns pending funds to their original senders.</SpecRow>
              <SpecRow term="After release">Released funds are final. The window does not extend to transfers that have already executed.</SpecRow>
            </dl>
            <div className="mt-8">
              <TextLink to="/networks" hash="contracts">Inspect the deployed contracts</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-surface/40">
        <SectionHeading
          index="04"
          eyebrow="In development"
          title="What comes next for transaction security."
          lede="Recipient verification and risk warnings are part of this work. Until they are released, checking the address and details of each transfer remains your responsibility."
        />
        <div className="mt-14">
          <ShieldRoadmap />
        </div>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading className="lg:block" index="05" eyebrow="Limits" title="What Scion does not promise." />
          </div>
          <ul className="lg:col-span-7">
            {[
              "Scion does not guarantee protection against scams, phishing, exploits or financial loss.",
              "A Secure Transfer, and a Normal Transfer after release, cannot be reversed by you or by Scion.",
              "If you lose both your wallet password and your seed phrase, your wallet cannot be recovered.",
              "Scion is beta software. Features and behaviour may change as the product matures.",
            ].map((t) => (
              <li key={t} className="flex items-start gap-4 border-t border-hairline py-5 text-[0.9375rem] leading-relaxed">
                <X className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="bg-surface/40">
        <SectionHeading index="06" eyebrow="Your part" title="Four habits that matter more than any feature." />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {ESSENTIALS.map((e) => (
            <li key={e.t} className="bg-background p-6 sm:p-8">
              <h3 className="text-lg font-medium tracking-[-0.02em]">{e.t}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{e.b}</p>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta
        title="Hold your own keys."
        body="Install Scion Wallet for Chrome. Keys are generated and encrypted on your device, and never sent to Scion."
        secondary={<SecondaryLink to="/resources">Read the guide</SecondaryLink>}
      />
    </>
  );
}
