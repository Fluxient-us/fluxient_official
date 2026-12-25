export const SITE_NAME = 'Fluxient';
export const LEGAL_ENTITY = 'Fluxient Inc.';
export const SITE_TAGLINE = 'Continuous Learning AI';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://fluxient.us'
).replace(/\/+$/, '');

export const CONTACT_EMAIL = (
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@fluxient.us'
).trim();

export const GITHUB_URL = (
  process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/Fluxient-us'
).replace(/\/+$/, '');
