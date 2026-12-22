import { createFileRoute } from "@tanstack/react-router";

import { FinalCta, GetScionButton, PageHero, SecondaryLink, Section, SectionHeading, SpecRow } from "@/components/site/primitives";
import { LINKS } from "@/lib/scion";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta(
      "About — Scion Wallet",
      "Scion builds a non-custodial digital asset wallet that pairs user control with a practical safety window. Learn what Scion is and what guides it.",
    ),
  component: AboutPage,
});

const VALUES = [
  { t: "Non-custodial, always", b: "Scion will never hold your private keys. Not for convenience, and not for recovery." },
  { t: "Transparency", b: "The smart contracts are publicly deployed and verified on-chain, so their logic can be read by anyone." },
  { t: "User control", b: "You choose the transfer mode, the one-time code session and the auto-lock timer." },
  { t: "Privacy by default", b: "Scion collects your name and email, organisation verification documents for enterprise accounts, and the wallet address used to pay for a subscription. It does not sell your data." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Control and a safety window can coexist."
        lede="Mistakes happen: a wrong address, a wrong amount, a counterparty who does not deliver. Scion Wallet was built so that holding your own keys does not mean giving up the chance to reconsider."
      >
        <GetScionButton />
        <SecondaryLink to="/product">See the product</SecondaryLink>
      </PageHero>

      <Section>
        <SectionHeading index="01" eyebrow="What Scion is" title="Three parts, one product." />
        <dl className="mt-12 max-w-4xl">
          <SpecRow term="Chrome extension">The non-custodial wallet itself. Keys, seed phrases and transaction history stay in your browser.</SpecRow>
          <SpecRow term="scion.digital">Account management, subscriptions and enterprise onboarding. It never touches your funds.</SpecRow>
          <SpecRow term="Smart contract">TransactionReversalContract, deployed on five networks, holds Normal Transfers for 24 hours.</SpecRow>
          <SpecRow term="Stage">Beta. Features and behaviour may change as the product matures.</SpecRow>
        </dl>
      </Section>

      <Section className="bg-surface/40">
        <SectionHeading index="02" eyebrow="Principles" title="What guides the product." />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2">
          {VALUES.map((v) => (
            <li key={v.t} className="bg-background p-6 sm:p-8">
              <h3 className="text-lg font-medium tracking-[-0.02em]">{v.t}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{v.b}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading index="03" eyebrow="Contact" title="Reach the team." />
        <dl className="mt-12 max-w-4xl">
          <SpecRow term="Support">
            <a className="underline underline-offset-4" href={`mailto:${LINKS.supportEmail}`}>{LINKS.supportEmail}</a>
          </SpecRow>
          <SpecRow term="LinkedIn">
            <a className="underline underline-offset-4" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">Scion Wallet on LinkedIn</a>
          </SpecRow>
        </dl>
      </Section>

      <FinalCta secondary={<SecondaryLink to="/security">Explore Security</SecondaryLink>} />
    </>
  );
}
