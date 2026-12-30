/**
 * Search and share metadata for each page. Titles stay under ~60 characters and
 * descriptions under ~160, so search results show them in full.
 */
export const pageSeo = {
  home: {
    path: '/',
    title: 'Kopi & Treats | Café in Galle & Unawatuna, Sri Lanka',
    description:
      'Family-run cafés in Galle and Unawatuna, Sri Lanka. Coffee, bubble tea, waffles and chocolate brownies baked in-house, fresh every day.',
  },
  menu: {
    path: '/menu',
    title: 'Menu: coffee, brownies & bubble tea | Kopi & Treats Galle',
    description:
      'The Kopi & Treats menu in Galle and Unawatuna: coffee, iced tea, bubble tea, milkshakes, waffles, cakes and fresh chocolate brownies, with prices in LKR.',
  },
  about: {
    path: '/about',
    title: 'Our story: a family café in Galle | Kopi & Treats',
    description:
      'The family story behind Kopi & Treats: a small idea in Galle that grew into two cozy cafés serving kopi and homemade treats.',
  },
  gallery: {
    path: '/gallery',
    title: 'Photos from our Galle & Unawatuna cafés | Kopi & Treats',
    description: 'Friends, families and travellers enjoying coffee and treats at Kopi & Treats in Galle and Unawatuna.',
  },
  review: {
    path: '/review',
    title: 'Leave a review | Kopi & Treats',
    description: 'Enjoyed your visit? Leave Kopi & Treats a quick review on Google or Tripadvisor for our Galle or Unawatuna branch.',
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
