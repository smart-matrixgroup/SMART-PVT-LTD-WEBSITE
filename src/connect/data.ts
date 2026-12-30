// Data for the /connect promotional page only.
// The main website keeps its own links in src/data/site.ts; this page does not change them.

export type SocialKey = 'facebook' | 'instagram' | 'linkedin' | 'tiktok' | 'youtube' | 'threads';

export type Social = {
  key: SocialKey;
  platform: string;
  /** Profile name shown on the card. */
  name: string;
  handle: string;
  url: string;
  line: string;
  /** Brand colour for the card glow. */
  color: string;
  color2: string;
};

export const socials: Social[] = [
  {
    key: 'facebook', platform: 'Facebook', name: 'SMART [PVT] LTD', handle: 'Official Facebook page',
    url: 'https://www.facebook.com/profile.php?id=61593893646038',
    line: 'News, offers and new launches', color: '#1877f2', color2: '#5aa2ff',
  },
  {
    key: 'instagram', platform: 'Instagram', name: 'SMART [PVT] LTD', handle: '@smartoffice1111',
    url: 'https://www.instagram.com/smartoffice1111/',
    line: 'Photos, reels and stories', color: '#e1306c', color2: '#f8a13a',
  },
  {
    key: 'linkedin', platform: 'LinkedIn', name: 'SMART PVT LTD', handle: 'Official LinkedIn profile',
    url: 'https://www.linkedin.com/in/smart-pvt-ltd-b5b242449/',
    line: 'Company updates and insights', color: '#0a66c2', color2: '#4fa3ff',
  },
  {
    key: 'tiktok', platform: 'TikTok', name: 'SMART [PVT] LTD', handle: '@smart.pvt.ltd',
    url: 'https://www.tiktok.com/@smart.pvt.ltd',
    line: 'Short videos and quick tips', color: '#25f4ee', color2: '#fe2c55',
  },
  {
    key: 'youtube', platform: 'YouTube', name: 'SMART PVT LTD', handle: '@SMARTPVTLTD',
    url: 'https://www.youtube.com/@SMARTPVTLTD',
    line: 'Videos, demos and guides', color: '#ff0033', color2: '#ff6a6a',
  },
  {
    key: 'threads', platform: 'Threads', name: 'SMART [PVT] LTD', handle: '@smartoffice1111',
    url: 'https://www.threads.com/@smartoffice1111',
    line: 'Conversations and quick updates', color: '#c9d3e6', color2: '#7f8aa3',
  },
];

/** 24×24 brand glyphs (single colour, currentColor). */
export const glyph: Record<SocialKey, string> = {
  facebook: '<path fill="currentColor" d="M13.6 21.5v-7.8h2.6l.4-3.1h-3V8.7c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H7.9v3.1h2.6v7.8z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.25" fill="currentColor"/>',
  linkedin: '<path fill="currentColor" d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96zM3 9.75h3.96V21H3zM9.5 9.75h3.8v1.54h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-3.96v-5.03c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V21H9.5z"/>',
  tiktok: '<path fill="currentColor" d="M16.7 3h-3.2v12.3a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.4a5.9 5.9 0 1 0 5.1 5.9V9.1a7.5 7.5 0 0 0 4.3 1.4V7.3A4.3 4.3 0 0 1 16.7 3z"/>',
  youtube: '<rect x="2.2" y="5.6" width="19.6" height="12.8" rx="4" fill="currentColor"/><path d="M10 9.1v5.8l5-2.9z" fill="#ff0033"/>',
  threads: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M17 8.4C16.1 5.8 14.2 4.5 12 4.5c-3.9 0-6.4 2.9-6.4 7.5s2.5 7.5 6.4 7.5c3 0 5.1-1.6 5.6-4.1.5-2.6-1.2-4.4-4.2-4.4-2.1 0-3.5 1-3.5 2.4 0 1.4 1.1 2.2 2.6 2.2 2.4 0 3.7-1.9 3.7-5.3"/>',
};

/** Real milestones only (from src/data/site.ts). No invented dates or numbers. */
export const journey = [
  { when: '6 June 2023', title: 'SMART [PVT] LTD is registered', text: 'Incorporated in Sri Lanka under the Companies Act No. 7 of 2007 (PV 00277791), with our office in Trincomalee.' },
  { when: '2025 – 2026', title: 'Client websites go live', text: 'Websites for an academy, a cake house, business consultants and professionals, each built around how that business really works.' },
  { when: 'Now', title: 'Our own products', text: 'RDOS restaurant ordering, the KadaBook shop app, and Smart ERP (SMART ORIX HUB) for restaurants and hardware shops.' },
];

export const innovations = [
  { title: 'WhatsApp AI', text: 'An assistant that answers customers and takes orders on WhatsApp, day and night.', tone: 'wa' },
  { title: 'Three languages', text: 'Apps and websites that work in English, Tamil and Sinhala.', tone: 'violet' },
  { title: 'QR menus and ordering', text: 'Restaurants get a digital menu, QR codes and WhatsApp ordering in one package.', tone: 'amber' },
  { title: 'Mobile first', text: 'Everything we build is designed for the phone in your customer’s hand.', tone: 'cyan' },
];
