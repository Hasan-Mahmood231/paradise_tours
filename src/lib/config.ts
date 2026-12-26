/**
 * Paradise Tours site configuration and social media links.
 * Replace the placeholder URLs in .env or right here before deploying.
 */

export const SITE_CONFIG = {
  brandName: 'Paradise Tours',
  tagline: 'Northern Areas of Pakistan',
  logoDarkUrl: '/assets/paradise-logo-dark.png',
  whatsappDisplay: '0328-5764570',
  whatsappUrl: import.meta.env.VITE_WHATSAPP_LINK || 'https://wa.me/923285764570',
  instagramUrl: import.meta.env.VITE_INSTAGRAM_URL || 'https://REPLACE_WITH_INSTAGRAM_URL',
  facebookUrl: import.meta.env.VITE_FACEBOOK_URL || 'https://REPLACE_WITH_FACEBOOK_URL',
  tiktokUrl: import.meta.env.VITE_TIKTOK_URL || 'https://REPLACE_WITH_TIKTOK_URL',
};

export function isConfiguredUrl(url: string): boolean {
  return Boolean(url) && !url.includes('REPLACE_WITH_');
}

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

export function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return parsed.toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function buildWhatsAppTourUrl(tourTitle: string): string {
  const base = SITE_CONFIG.whatsappUrl.startsWith('http')
    ? SITE_CONFIG.whatsappUrl
    : 'https://wa.me/923285764570';
  const text = encodeURIComponent(
    `Assalam o Alaikum Paradise Tours, I would like to ask about the "${tourTitle}" package.`,
  );
  return base.includes('?') ? `${base}&text=${text}` : `${base}?text=${text}`;
}
