/**
 * Site-wide content. Values in [BRACKETS] are placeholders from the design,
 * still waiting on real content.
 */
export const site = {
  name: 'Kopi & Treats',
  tagline: 'Sip. Savour. Smile',
  website: 'www.kopiandtreats.com',
  /** Where every "Order ahead" / "Order now" CTA points. Placeholder until an ordering destination exists. */
  orderHref: '/#order',
  /** "Plan a gathering" CTA. Placeholder until an enquiry form / contact exists. */
  gatheringsHref: '/#events',
  gatheringsPrice: '5000 LKR Onwards',
  socials: {
    /** handle without the @ (components add it) */
    instagram: { handle: 'kopiandtreats', href: 'https://www.instagram.com/kopiandtreats/' },
    facebook: { href: 'https://www.facebook.com/profile.php?id=61572177495026&locale=en_GB#' },
  },
} as const
