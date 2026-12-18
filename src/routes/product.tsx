import { createFileRoute } from "@tanstack/react-router";

import { ConfirmPanel, PortfolioPanel } from "@/components/mockups/WalletPanels";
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
import { InterfaceShowcase } from "@/components/site/sections";
import { TransferCompare } from "@/components/site/TransferCompare";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/product")({
  head: () =>
    pageMeta(
      "Product — Scion Wallet for Chrome",
      "How Scion Wallet works: set up in four steps, manage accounts, tokens and networks, and send with Normal or Secure Transfer.",
    ),
  component: ProductPage,
});

const STEPS = [
  {
    title: "Install the extension",
    body: "Add Scion Wallet from the Chrome Web Store and pin it to your toolbar. Wallet features are only available through the extension.",
  },
  {
    title: "Register your account",
    body: "Sign up on scion.digital with your name, email and password, or with Google, then verify your email with a one-time code.",
  },
  {
    title: "Log in to the extension",
    body: "Sign in, enter the code sent to your email, and set a wallet password. That password encrypts your local vault.",
  },
  {
    title: "Create or import a wallet",
    body: "Generate a new 12-word seed phrase and store it offline, or import an existing 12 or 24-word phrase or private key.",
  },
];

function ProductPage() {
  return (
    <>
      <PageHero
        eyebrow="Product"
        title="One wallet. Every decision yours."
        lede="Scion Wallet is a non-custodial Chrome extension for holding and moving digital assets on five networks, with a choice of how each transfer settles."
      >
        <GetScionButton />
        <SecondaryLink to="/resources">Read the guide</SecondaryLink>
      </PageHero>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              className="lg:block"
              index="01"
              eyebrow="The wallet"
              title="Your keys are made here, and stay here."
            />
            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground">
              The extension generates your keys, encrypts them with your wallet password and
              stores them in your browser. The Scion website handles sign-in and subscriptions.
              It never touches your funds.
            </p>
            <dl className="mt-10">
              <SpecRow term="Accounts">
                Create additional accounts from your seed phrase, or import one with a private key.
              </SpecRow>
              <SpecRow term="Tokens">
                Import tokens by contract address. Name, symbol and decimals are filled in for you.
              </SpecRow>
              <SpecRow term="Networks">
                Five mainnets and three testnets built in. Add custom EVM or TVM networks with an RPC URL.
              </SpecRow>
              <SpecRow term="Auto-lock">
                The wallet locks after a period of inactivity that you set. The default is 15 minutes.
              </SpecRow>
            </dl>
          </div>
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div className="grid-field relative w-full max-w-xl rounded-lg border border-hairline p-6 sm:p-10">
              <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-center">
                <PortfolioPanel className="sm:max-w-[17.5rem]" />
                <ConfirmPanel className="hidden sm:mt-12 sm:flex sm:max-w-[17.5rem]" />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          index="02"
          eyebrow="Transfers"
          title="Normal or Secure. You choose each time."
          lede="Both modes are signed locally by you. They differ in when the recipient receives the funds, and whether you can still cancel."
        />
        <div className="mt-14">
          <TransferCompare />
        </div>
      </Section>

      <Section className="bg-surface/40">
        <SectionHeading
          index="03"
          eyebrow="Getting started"
          title="Operational in four steps."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="bg-background p-6 sm:p-8">
              <span className="font-mono text-3xl font-medium tracking-[-0.04em] text-primary">0{i + 1}</span>
              <h3 className="mt-8 text-lg font-medium tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 grid gap-6 rounded-lg border border-hairline bg-background p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div>
            <h3 className="text-lg font-medium tracking-[-0.02em]">Access and subscription</h3>
            <p className="mt-2 max-w-3xl text-[0.9375rem] leading-relaxed text-muted-foreground">
              The extension checks for an active Scion subscription before enabling transaction
              features. Access comes from your own organisation account, or from an organisation
              that has invited you.
            </p>
          </div>
          <TextLink to="/enterprise">How subscriptions work</TextLink>
        </div>
      </Section>

      <Section className="overflow-hidden">
        <SectionHeading
          index="04"
          eyebrow="Interface"
          title="The whole flow, screen by screen."
        />
        <div className="mt-14">
          <InterfaceShowcase />
        </div>
      </Section>

      <FinalCta
        title="Install Scion and set up in minutes."
        secondary={<SecondaryLink to="/security">Explore Security</SecondaryLink>}
      />
    </>
  );
}
