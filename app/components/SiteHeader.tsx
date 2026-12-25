'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { FluxientWordmark } from './FluxientWordmark';

const NAV_ITEMS = [
  { label: 'Capabilities', id: 'capabilities' },
  { label: 'Architecture', id: 'architecture' },
  { label: 'Benchmarks', id: 'benchmarks' },
  { label: 'Solutions', id: 'solutions' },
] as const;

/** Highlights the section currently in view (home page only). */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const visible = new Map<string, boolean>();
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting);
        const current = NAV_ITEMS.find((item) => visible.get(item.id));
        setActive(current ? current.id : null);
      },
      // A thin band just below the header decides which section is "current".
      { rootMargin: '-72px 0px -70% 0px', threshold: 0 }
    );
    sections.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [enabled]);

  return enabled ? active : null;
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const active = useActiveSection(pathname === '/');

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-page/85 backdrop-blur-md border-b border-line/80">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link
          href="/"
          aria-label="Fluxient home"
          className="inline-flex items-center py-1 transition-opacity hover:opacity-80"
        >
          <FluxientWordmark className="h-[17px] md:h-[19px] w-auto" />
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3 py-2 text-[13.5px] font-medium rounded-full transition-colors ${
                  isActive ? 'text-ink' : 'text-ink-3 hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-3 right-3 -bottom-px h-[2px] rounded-full bg-teal transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium pl-4 pr-3.5 py-2 rounded-full bg-navy text-on-ink hover:bg-navy-hover transition-colors"
          >
            <span>Get in Touch</span>
            <ArrowUpRight
              size={14}
              className="text-teal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden -mr-2 p-2 text-ink rounded-lg hover:bg-sunken transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="md:hidden bg-page border-t border-line px-6 pt-3 pb-6 shadow-[0_24px_40px_-24px_rgba(11,27,43,0.25)]"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between text-base font-medium text-ink-2 hover:text-ink border-b border-line py-3.5 transition-colors"
              >
                {item.label}
                <span className="font-mono text-xs text-muted" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-5 inline-flex items-center justify-center gap-1.5 text-sm font-medium px-4 py-3 rounded-full bg-navy text-on-ink hover:bg-navy-hover transition-colors"
            >
              <span>Get in Touch</span>
              <ArrowUpRight size={14} className="text-teal" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
