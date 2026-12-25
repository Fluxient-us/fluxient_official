'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CONTACT_EMAIL } from '@/lib/site-config';

interface CopyEmailButtonProps {
  email?: string;
  variant?: 'on-navy' | 'on-light';
  className?: string;
}

export function CopyEmailButton({
  email = CONTACT_EMAIL,
  variant = 'on-navy',
  className = '',
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted browser contexts
    }
  }

  const baseStyle =
    variant === 'on-navy'
      ? 'border-white/20 bg-white/[0.06] text-white/90 hover:bg-white/[0.12] hover:border-white/35'
      : 'border-line-strong bg-card text-ink hover:border-ink hover:bg-sunken';

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={copied ? 'Email address copied' : `Copy email address ${email}`}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-mono transition-colors cursor-pointer ${baseStyle} ${className}`}
    >
      {copied ? (
        <Check size={15} className="text-teal shrink-0" aria-hidden="true" />
      ) : (
        <Copy size={15} className="opacity-75 shrink-0" aria-hidden="true" />
      )}
      <span>{copied ? 'Copied to clipboard' : email}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </button>
  );
}
