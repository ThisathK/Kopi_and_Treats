/**
 * Site-wide content. Values in [BRACKETS] are placeholders from the design,
 * still waiting on real content.
 */
export const site = {
  name: 'Kopi & Treats',
  /** Other spelling people search for (structured data only) */
  alternateName: 'Kopi and Treats',
  tagline: 'Sip. Savour. Smile',
  /** Canonical origin (no trailing slash). www redirects here (Cloudflare redirect rule). */
  url: 'https://kopiandtreats.com',
  website: 'kopiandtreats.com',
  /** WhatsApp Business. `number` is digits only (country code, no +), as wa.me links need it. */
  whatsapp: { number: '94767654165', display: '+94 76 765 4165' },
  gatheringsPrice: '5000 LKR Onwards',
  socials: {
    /** handle without the @ (components add it) */
    instagram: { handle: 'kopiandtreats', href: 'https://www.instagram.com/kopiandtreats/' },
    facebook: { href: 'https://www.facebook.com/profile.php?id=61572177495026' },
  },
} as const
