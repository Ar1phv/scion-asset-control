import { createFileRoute } from "@tanstack/react-router";
import { Check, Minus } from "lucide-react";

import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero, SecondaryLink, Section, SectionHeading, SpecRow } from "@/components/site/primitives";
import { LINKS } from "@/lib/scion";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/enterprise")({
  head: () =>
    pageMeta(
      "Enterprise — Scion Wallet for organisations",
      "Give your team non-custodial wallet access under one verified organisation account. See how onboarding and the subscription work, and make an enquiry.",
    ),
  component: EnterprisePage,
});

const FLOW = [
  { t: "Register and verify", b: "Create an organisation account on scion.digital and submit verification documents. Scion's team reviews them before a plan can be purchased." },
  { t: "Subscribe", b: "Purchase the plan by connecting a wallet and paying in stablecoins. That payment wallet is separate from any wallet inside the extension." },
  { t: "Invite your team", b: "Add people one at a time by email, or upload a CSV or Excel file to invite in bulk. Each person receives a registration link." },
  { t: "Manage access", b: "See who has been invited and their account status from the dashboard, and control access centrally." },
];

const SEES = ["User names and email addresses", "Invitation status", "Account status"];
const NEVER = ["Wallet addresses", "Private keys or seed phrases", "Transaction history or balances"];

function EnterprisePage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise"
        title="Team access, without taking custody."
        lede="Scion gives an organisation one account to bring its people onto a non-custodial wallet. Access and billing are central. Keys stay with each individual."
      >
        <SecondaryLink to="/enterprise" hash="enquire" className="border-primary bg-primary text-primary-foreground hover:bg-primary/85 hover:border-primary">
          Make an enquiry
        </SecondaryLink>
        <SecondaryLink to="/security">Explore Security</SecondaryLink>
      </PageHero>

      <Section>
        <SectionHeading
          index="01"
          eyebrow="How it works"
          title="From verification to a working team."
          lede="This is the enterprise flow as it exists on scion.digital today."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {FLOW.map((s, i) => (
            <li key={s.t} className="bg-background p-6 sm:p-8">
              <span className="font-mono text-3xl font-medium tracking-[-0.04em] text-primary">0{i + 1}</span>
              <h3 className="mt-8 text-lg font-medium tracking-[-0.02em]">{s.t}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.b}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="bg-surface/40">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading className="lg:block" index="02" eyebrow="Separation of control" title="Admins manage access. Not assets." />
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-muted-foreground">
              An enterprise account decides who can use the wallet. It has no view into what they
              do with it. There is no link between a person's identity and their wallet addresses.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:col-span-7">
            <div className="bg-background p-6 sm:p-8">
              <p className="label-mono text-primary">Admins can see</p>
              <ul className="mt-6 space-y-4">
                {SEES.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[0.9375rem]">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" /> {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-background p-6 sm:p-8">
              <p className="label-mono text-ink-dim">Admins never see</p>
              <ul className="mt-6 space-y-4">
                {NEVER.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[0.9375rem] text-muted-foreground">
                    <Minus className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading className="lg:block" index="03" eyebrow="Plan" title="One plan. No per-seat fees." />
            <p className="mt-8 font-mono text-5xl font-medium tracking-[-0.05em] sm:text-6xl">
              USD 200
              <span className="ml-3 font-sans text-base font-normal tracking-normal text-muted-foreground">/ 30 days</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-dim">
              Monthly Enterprise Plan, as currently listed on scion.digital. Paid in stablecoins
              only (USDC, USDT, DAI or BUSD).
            </p>
          </div>
          <dl className="lg:col-span-7">
            <SpecRow term="Users">Invite as many people as you need. There are no per-seat fees or user limits.</SpecRow>
            <SpecRow term="Wallets">Each invited user can create and manage unlimited wallets, with both Normal and Secure Transfer.</SpecRow>
            <SpecRow term="Networks">Ethereum, Polygon, BNB Smart Chain, Avalanche and Tron, with custom token imports.</SpecRow>
            <SpecRow term="Platform fees">No platform fee on Scion-to-Scion transfers on supported networks. Network gas fees still apply.</SpecRow>
            <SpecRow term="Security controls">Emailed one-time codes, auto-lock and encrypted local storage for every user.</SpecRow>
            <SpecRow term="If a plan lapses">Wallet transaction features are disabled for the organisation and its users until a subscription is active again. Keys remain on each user's device.</SpecRow>
          </dl>
        </div>
      </Section>

      <Section id="enquire" className="scroll-mt-16 bg-surface/40">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading className="lg:block" index="04" eyebrow="Enquire" title="Talk to Scion about your organisation." />
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-muted-foreground">
              Tell us about your team and what you need from a wallet. If you would rather write
              directly, email{" "}
              <a href={`mailto:${LINKS.supportEmail}`} className="text-foreground underline decoration-foreground/25 underline-offset-4 hover:decoration-primary">
                {LINKS.supportEmail}
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </Section>
    </>
  );
}
