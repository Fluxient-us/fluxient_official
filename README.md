# Fluxient Official Website

Official single-page website for **Fluxient Inc.** (`https://fluxient.us`), presenting Fluxient's model-agnostic continual-learning memory architecture and native on-device multimodal inference runtime.

## Stack

- **Framework**: Next.js 16 (App Router, Cache Components, Partial Prefetching)
- **Styling**: Tailwind CSS v4 (Light-first Fluxient brand design tokens)
- **Typography**: Geist Sans & Geist Mono

## Routes

- `/` — One-page overview (Hero & Dual-Core Architecture Panel, Core Capabilities, Frozen-Weight Memory Architecture, Heterogeneous Silicon Benchmarks, Commercial Deployment Offerings, Contact CTA)
- `/privacy` — Privacy Policy
- `/terms` — Terms of Use
- `/opengraph-image` — Generated OpenGraph social card
- `/robots.txt` & `/sitemap.xml` — Search engine metadata

## Development

```bash
npm run dev
npm run lint
npm run build
```

Optional public environment variables (defaults to `https://fluxient.us`, `contact@fluxient.us`, and `https://github.com/Fluxient-us`):

```bash
NEXT_PUBLIC_SITE_URL=https://fluxient.us
NEXT_PUBLIC_CONTACT_EMAIL=contact@fluxient.us
NEXT_PUBLIC_GITHUB_URL=https://github.com/Fluxient-us
```
