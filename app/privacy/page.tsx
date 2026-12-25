import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteHeader } from '@/app/components/SiteHeader';
import { SiteFooter } from '@/app/components/SiteFooter';
import { CONTACT_EMAIL, LEGAL_ENTITY } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${LEGAL_ENTITY} and fluxient.us.`,
  alternates: {
    canonical: '/privacy',
  },
};

const PRIVACY_SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: '1. Scope & Data Controller',
    body: [
      `This Privacy Policy is issued by ${LEGAL_ENTITY} ("Fluxient", "we", or "us") and governs our official website (fluxient.us) as well as business, technical evaluation, and proof-of-concept (POC) inquiries conducted directly with our team.`,
    ],
  },
  {
    heading: '2. On-Device & On-Premises Software (Zero Telemetry by Default)',
    body: [
      'Fluxient continual-learning memory engines and native multimodal inference runtimes deployed on customer hardware, private containers, or air-gapped environments operate locally with no built-in advertising trackers and no silent cloud telemetry. Your inference prompts, hot belief snapshots, and encrypted cold-ledger records remain within your deployment boundary and are not uploaded to Fluxient servers.',
      'When you connect a self-hosted Fluxient memory engine to a third-party cloud foundation model provider (such as OpenAI, Anthropic, Google, or other API endpoints), traffic sent to that model provider is governed directly by your configuration and your agreement with that provider.',
    ],
  },
  {
    heading: '3. Information Collected on This Website',
    body: [
      'Account-free browsing: Visiting fluxient.us requires no user account. We do not use cross-site advertising cookies, behavioral ad pixels, or data-broker tracking scripts.',
      `Voluntary business & technical inquiries: If you email us at ${CONTACT_EMAIL}, we receive your email address and any details you choose to share (such as your name, organization, target hardware platform, or evaluation requirements). We use this information solely to respond to your inquiry and coordinate technical or commercial discussions.`,
      'Standard infrastructure logs: Our web hosting provider maintains standard HTTP operational logs (such as IP address, timestamp, requested URL, and user-agent string) strictly for security, abuse mitigation, and service reliability.',
    ],
  },
  {
    heading: '4. Data Retention, Security & Your Rights',
    body: [
      'We retain business correspondence only as long as reasonably necessary to address your inquiry, support an active commercial relationship, or comply with applicable law. We never sell personal data to third parties.',
      `You may request access to, correction of, or deletion of personal contact information you have shared with us at any time by emailing ${CONTACT_EMAIL}.`,
    ],
  },
  {
    heading: '5. External Links',
    body: [
      'Our website may link to external platforms such as GitHub. Any interaction with third-party websites is governed by their respective privacy policies.',
    ],
  },
  {
    heading: '6. Policy Updates & Contact',
    body: [
      'We may update this Privacy Policy periodically to reflect operational or regulatory changes, with the latest revision date posted at the top of this page.',
      `For privacy questions or data requests, contact us at ${CONTACT_EMAIL}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-page text-ink min-h-screen flex flex-col">
      <SiteHeader />

      <main id="main" className="flex-1 pt-28 pb-20 px-6">
        <div className="max-w-[760px] mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-teal-strong hover:text-ink transition-colors mb-6"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Fluxient</span>
          </Link>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-2.5">
            Privacy Policy
          </h1>
          <p className="text-sm font-mono text-muted mb-12 pb-6 border-b border-line">
            Last updated: December 2026
          </p>

          <div className="space-y-10">
            {PRIVACY_SECTIONS.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-ink mb-3">
                  {section.heading}
                </h2>
                <div className="space-y-3">
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm sm:text-[15px] text-ink-2 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
