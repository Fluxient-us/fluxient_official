import Link from 'next/link';
import { CONTACT_EMAIL, GITHUB_URL, LEGAL_ENTITY, SITE_TAGLINE } from '@/lib/site-config';
import { FluxientWordmark } from './FluxientWordmark';

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const NAV_LINKS = [
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Architecture', href: '/#architecture' },
  { label: 'Benchmarks', href: '/#benchmarks' },
  { label: 'Solutions', href: '/#solutions' },
] as const;

export function SiteFooter() {
  const linkClass = 'text-sm text-ink-3 hover:text-ink transition-colors';

  return (
    <footer className="border-t border-line bg-sunken">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 mb-8 border-b border-line">
          <div className="flex flex-col gap-3 max-w-sm">
            <Link href="/" aria-label="Fluxient home" className="self-start">
              <FluxientWordmark className="h-4 w-auto" />
            </Link>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-ink">
              {SITE_TAGLINE}
            </p>
            <p className="text-sm text-ink-3 leading-relaxed">
              Continual learning memory for any cloud or local model, paired with native on-device
              multimodal inference.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-8 gap-y-3">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
            <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
              Contact
            </a>
          </nav>
        </div>

        <div className="flex flex-col-reverse sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-muted">© 2026 {LEGAL_ENTITY} All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-xs text-muted hover:text-ink transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-muted hover:text-ink transition-colors">
              Terms of Use
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fluxient on GitHub (opens in a new tab)"
              title="GitHub"
              className="text-muted hover:text-ink transition-colors"
            >
              <GitHubIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
