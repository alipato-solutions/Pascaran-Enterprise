import { getEntry } from 'astro:content';

export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('src/data/site.json is missing or does not match src/content.config.ts.');
  return entry.data;
}

/** Contact links that really exist, best first: Messenger, then phone, then email. Never invent one. */
export function primaryContact(s: Awaited<ReturnType<typeof getSite>>) {
  if (s.messenger) return { href: s.messenger, label: 'Message us' };
  if (s.facebook) return { href: s.facebook, label: 'Message us' };
  if (s.phone) return { href: `tel:${s.phone.replace(/[^+\d]/g, '')}`, label: 'Call us' };
  if (s.email) return { href: `mailto:${s.email}`, label: 'Email us' };
  return null;
}

type Site = Awaited<ReturnType<typeof getSite>>;

/**
 * Where every "Order" button goes. The owner wants orders on Facebook: set "messenger" or "facebook"
 * in src/data/site.json and every button switches. Until then it calls the real phone number.
 */
export function orderLink(s: Site) {
  const fb = s.messenger || s.facebook;
  if (fb) return { href: fb, label: 'Order na sa Facebook', short: 'Order na', icon: 'messenger' as const, external: true };
  const tel = `tel:${s.phone.replace(/[^+\d]/g, '')}`;
  return { href: tel, label: 'Tumawag para umorder', short: 'Order na', icon: 'phone' as const, external: false };
}

export const telHref = (s: Site) => `tel:${s.phone.replace(/[^+\d]/g, '')}`;
export const smsHref = (s: Site) => `sms:${s.phone.replace(/[^+\d]/g, '')}`;
export const mapsHref = (s: Site) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`;
