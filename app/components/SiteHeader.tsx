'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { FluxientWordmark } from './FluxientWordmark';

const NAV_ITEMS = [
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Architecture', href: '/#architecture' },
  { label: 'Benchmarks', href: '/#benchmarks' },
  { label: 'Solutions', href: '/#solutions' },
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-page/88 backdrop-blur-md border-b border-line/80">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        {/* Brand Wordmark */}
        <Link
          href="/"
          aria-label="Fluxient home"
          className="inline-flex items-center py-1 transition-opacity hover:opacity-85"
        >
          <FluxientWordmark className="h-[18px] md:h-5 w-auto" />
        </Link>

        {/* Desktop Anchor Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium tracking-wide text-ink-3 hover:text-ink transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Contact CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-1.5 text-[13px] font-medium px-4 py-2 rounded-full bg-navy text-on-ink hover:bg-navy-hover transition-colors"
          >
            <span>Get in Touch</span>
            <ArrowUpRight
              size={14}
              className="text-teal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Mobile Drawer Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-1.5 text-ink rounded-lg hover:bg-sunken transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-page border-t border-line px-6 py-5 shadow-lg shadow-navy/[0.04]">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-[15px] font-medium text-ink-2 hover:text-ink hover:bg-sunken rounded-lg px-3 py-2.5 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="h-px bg-line my-2.5" aria-hidden="true" />
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 text-sm font-medium px-4 py-2.5 rounded-full bg-navy text-on-ink hover:bg-navy-hover transition-colors"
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
