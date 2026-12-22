import { createFileRoute } from "@tanstack/react-router";

import { PageHero, Section } from "@/components/site/primitives";
import { LINKS } from "@/lib/scion";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/terms-of-service")({
  head: () => pageMeta("Terms of Service — Scion Wallet", "Where to read Scion Wallet's current Terms of Service."),
  component: LegalPage,
});

function LegalPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        lede="The current, authoritative Terms of Service is published by Scion Wallet on scion.digital. It is linked here rather than copied, so you always read the latest version."
      />
      <Section>
        <div className="max-w-2xl space-y-5 text-[0.9375rem] leading-relaxed text-muted-foreground">
          <p>
            <a className="text-foreground underline underline-offset-4" href="https://www.scion.digital/terms-of-service" target="_blank" rel="noopener noreferrer">
              Read the Terms of Service on scion.digital
            </a>{" "}
            (opens in a new tab).
          </p>
          <p>
            Questions? Email{" "}
            <a className="text-foreground underline underline-offset-4" href={`mailto:${LINKS.supportEmail}`}>{LINKS.supportEmail}</a>.
          </p>
        </div>
      </Section>
    </>
  );
}
