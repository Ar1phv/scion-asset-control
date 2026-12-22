import { createFileRoute } from "@tanstack/react-router";

import { PageHero, Section } from "@/components/site/primitives";
import { LINKS } from "@/lib/scion";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageMeta("Privacy Policy — Scion Wallet", "Where to read Scion Wallet's current Privacy Policy."),
  component: LegalPage,
});

function LegalPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        lede="The current, authoritative Privacy Policy is published by Scion Wallet on scion.digital. It is linked here rather than copied, so you always read the latest version."
      />
      <Section>
        <div className="max-w-2xl space-y-5 text-[0.9375rem] leading-relaxed text-muted-foreground">
          <p>
            <a className="text-foreground underline underline-offset-4" href="https://www.scion.digital/privacy-policy" target="_blank" rel="noopener noreferrer">
              Read the Privacy Policy on scion.digital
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
