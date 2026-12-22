import { createFileRoute } from "@tanstack/react-router";

import { FaqList } from "@/components/site/FaqList";
import { FinalCta, GetScionButton, PageHero, SecondaryLink, Section, SectionHeading, SpecRow } from "@/components/site/primitives";
import { CORE_FAQ, LINKS, MORE_FAQ } from "@/lib/scion";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/resources")({
  head: () =>
    pageMeta(
      "Resources — Scion Wallet guide, FAQ and support",
      "Set-up guidance, answers to common questions and how to contact Scion support.",
    ),
  component: ResourcesPage,
});

const GUIDE = [
  { t: "Sending a Normal Transfer", b: "Unlock the wallet, select a network and choose Send. Pick Normal Transfer, enter the address and amount, then review and confirm. The transaction is signed locally." },
  { t: "Sending a Secure Transfer", b: "Unlock the wallet, select a network and choose Send. Pick Secure Transfer, enter the address and amount, then enter the code from your email. The transaction is signed and broadcast." },
  { t: "Cancelling or speeding up", b: "Open your transaction activity, find the pending Normal Transfer and choose Cancel or Speed Up. Speed Up asks for an emailed code." },
  { t: "Practising on a testnet", b: "Switch on testnet visibility in the extension settings, then pick Sepolia, Amoy or Tron Shasta from the network list." },
];

function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Guides, answers and support."
        lede="Practical documentation for setting up Scion Wallet, sending transfers and getting help."
      >
        <GetScionButton />
        <SecondaryLink to="/resources" hash="support">Contact support</SecondaryLink>
      </PageHero>

      <Section>
        <SectionHeading index="01" eyebrow="Documentation" title="How to do the common things." />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2">
          {GUIDE.map((g) => (
            <li key={g.t} className="bg-background p-6 sm:p-8">
              <h3 className="text-lg font-medium tracking-[-0.02em]">{g.t}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{g.b}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-surface/40">
        <SectionHeading index="02" eyebrow="FAQ" title="Frequently asked questions." />
        <div className="mt-12">
          <FaqList items={[...CORE_FAQ, ...MORE_FAQ]} idPrefix="res" />
        </div>
      </Section>

      <Section id="support" className="scroll-mt-16">
        <SectionHeading index="03" eyebrow="Support" title="Get help from the Scion team." />
        <dl className="mt-12 max-w-4xl">
          <SpecRow term="Email">
            <a className="underline underline-offset-4" href={`mailto:${LINKS.supportEmail}`}>{LINKS.supportEmail}</a>
            {" "}— stated response time: within 24 hours.
          </SpecRow>
          <SpecRow term="LinkedIn">
            <a className="underline underline-offset-4" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">Scion Wallet on LinkedIn</a>
          </SpecRow>
          <SpecRow term="Keep in mind">Support will never ask for your seed phrase, private key or wallet password.</SpecRow>
        </dl>
      </Section>

      <FinalCta secondary={<SecondaryLink to="/product">See the product</SecondaryLink>} />
    </>
  );
}
