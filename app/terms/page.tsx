import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteHeader } from '@/app/components/SiteHeader';
import { SiteFooter } from '@/app/components/SiteFooter';
import { CONTACT_EMAIL, LEGAL_ENTITY } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: `Terms of Use for ${LEGAL_ENTITY} and fluxient.us.`,
  alternates: {
    canonical: '/terms',
  },
};

const TERMS_SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: '1. Operator & Acceptance',
    body: [
      `This website (fluxient.us) is operated by ${LEGAL_ENTITY} ("Fluxient", "we", or "us"). By accessing or using this website, you agree to these Terms of Use.`,
      'Enterprise proof-of-concept (POC) evaluations, silicon bring-up engagements, on-premises deployments, and commercial software licenses are governed by separate written agreements executed between Fluxient and the customer, which supersede these Terms in the event of any conflict.',
    ],
  },
  {
    heading: '2. Technical Benchmarks & Architecture Descriptions',
    body: [
      'Performance metrics, latency measurements, memory footprints, and hardware compatibility descriptions presented on this website reflect verified test configurations and are provided for informational reference only. Binding production specifications, deliverables, and service-level commitments are defined exclusively in executed commercial contracts.',
    ],
  },
  {
    heading: '3. Acceptable Use',
    body: [
      'You agree not to misuse this website, interfere with its availability or security, conduct unauthorized automated scraping or vulnerability probing, or use any site materials in violation of applicable laws or regulations.',
    ],
  },
  {
    heading: '4. Intellectual Property',
    body: [
      `Except where expressly licensed under an open-source license or attributed to third-party trademark holders, all content on this website—including the Fluxient name, the XI emblem, visual design, architectural diagrams, and technical copy—is the intellectual property of ${LEGAL_ENTITY}. Third-party product and silicon names referenced for compatibility identification remain the property of their respective owners.`,
    ],
  },
  {
    heading: '5. Disclaimers & Limitation of Liability',
    body: [
      'This public website and its informational content are provided "AS IS" and "AS AVAILABLE" without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, or non-infringement.',
      `To the fullest extent permitted by applicable law, ${LEGAL_ENTITY} shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your access to or reliance on this public website.`,
    ],
  },
  {
    heading: '6. Modifications & Contact',
    body: [
      'We may revise these Terms of Use from time to time, with the updated effective date displayed at the top of this page. Continued use of the website following an update constitutes acceptance of the revised Terms.',
      `For legal, licensing, or partnership inquiries, please contact ${CONTACT_EMAIL}.`,
    ],
  },
];

export default function TermsPage() {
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
            Terms of Use
          </h1>
          <p className="text-sm font-mono text-muted mb-12 pb-6 border-b border-line">
            Last updated: December 2026
          </p>

          <div className="space-y-10">
            {TERMS_SECTIONS.map((section) => (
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
