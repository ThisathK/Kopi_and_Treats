/**
 * Search and share metadata for each page. Titles stay under ~60 characters and
 * descriptions under ~160, so search results show them in full.
 */
export const pageSeo = {
  home: {
    path: '/',
    title: 'Kopi & Treats | Coffee & treats in Galle and Dalawella',
    description:
      'Slow-brewed kopi, iced coffee, waffles and cakes at our two family cafés in Galle and Dalawella, Sri Lanka. Order on PickMe Food or Uber Eats.',
  },
  menu: {
    path: '/menu',
    title: 'Menu | Kopi & Treats, Galle and Dalawella',
    description:
      'Hot and iced coffee, tea, milkshakes, frappés, fizzy drinks, waffles and cakes, with prices in LKR. The full Kopi & Treats menu.',
  },
  about: {
    path: '/about',
    title: 'About us | Kopi & Treats',
    description:
      'The family story behind Kopi & Treats: a small idea in Galle that grew into two cozy cafés serving kopi and homemade treats.',
  },
  gallery: {
    path: '/gallery',
    title: 'Gallery | Kopi & Treats',
    description: 'Friends, families and travellers enjoying coffee and treats at Kopi & Treats in Galle and Dalawella.',
  },
  review: {
    path: '/review',
    title: 'Leave a review | Kopi & Treats',
    description: 'Enjoyed your visit? Leave Kopi & Treats a quick review on Google for our Galle or Dalawella branch.',
    // Reached from the QR code in the cafés; the same buttons are on the home page, so keep it out of search
    noindex: true,
  },
  notFound: {
    path: '/404',
    title: 'Page not found | Kopi & Treats',
    description: 'We couldn’t find that page.',
    noindex: true,
  },
} as const

export type PageKey = keyof typeof pageSeo

/** Share image (public/og-image.jpg). JPEG on purpose: every link-preview crawler reads it. */
export const shareImage = {
  path: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Kopi & Treats logo beside an iced coffee, on dark espresso brown',
}
