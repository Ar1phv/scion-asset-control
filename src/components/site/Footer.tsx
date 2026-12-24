import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Logo } from "./Logo";
import { LINKS } from "@/lib/scion";

const linkCls = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Scion — home" className="inline-block">
              <Logo />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The undo button of crypto. Security infrastructure for wallets, built to stop
              dangerous transactions before they are signed.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h2 className="label-mono text-ink-dim">Platform</h2>
              <ul className="mt-5 space-y-3">
                <li><Link to="/" hash="how-it-works" className={linkCls}>How it works</Link></li>
                <li><Link to="/product" className={linkCls}>Wallet</Link></li>
                <li><Link to="/security" className={linkCls}>Security</Link></li>
                <li><Link to="/networks" className={linkCls}>Networks</Link></li>
                <li><Link to="/enterprise" className={linkCls}>Enterprise</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="label-mono text-ink-dim">Company</h2>
              <ul className="mt-5 space-y-3">
                <li><Link to="/about" className={linkCls}>About</Link></li>
                <li><Link to="/resources" className={linkCls}>Documentation</Link></li>
                <li><Link to="/resources" hash="support" className={linkCls}>Support</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="label-mono text-ink-dim">Legal</h2>
              <ul className="mt-5 space-y-3">
                <li><Link to="/privacy-policy" className={linkCls}>Privacy Policy</Link></li>
                <li><Link to="/terms-of-service" className={linkCls}>Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="label-mono text-ink-dim">Connect</h2>
              <ul className="mt-5 space-y-3">
                <li>
                  <a href={LINKS.x} target="_blank" rel="noopener noreferrer" className={`${linkCls} inline-flex items-center gap-1`}>
                    X <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={`${linkCls} inline-flex items-center gap-1`}>
                    LinkedIn <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${LINKS.supportEmail}`} className={`${linkCls} break-all`}>
                    {LINKS.supportEmail}
                  </a>
                </li>
                <li>
                  <a href={LINKS.chromeStore} target="_blank" rel="noopener noreferrer" className={`${linkCls} inline-flex items-center gap-1`}>
                    Chrome Web Store <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-hairline pt-8 text-xs leading-relaxed text-ink-dim sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Scion Wallet. All rights reserved.</p>
          <p className="max-w-xl sm:text-right">
            Scion Wallet is beta software. Transaction screening is in development. Blockchain
            transactions are irreversible once confirmed.
            Nothing on this site is financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
