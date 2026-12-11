import { guestPhotos } from '@/data/guests'
import { images } from '@/data/images'
import { site } from '@/data/site'
import type { GalleryTile } from '@/types/content'

export const galleryHeading = {
  eyebrow: 'Gallery',
  title: 'Life at the corner',
  tagline: 'little moments from our two homes',
}

export const galleryCta = { label: 'See more on Instagram', href: site.socials.instagram.href }
export const galleryPageCta = { label: 'See the full gallery →', href: '/gallery' }

/** A guest photo as a tile image (the large 1400px file, since tiles are up to ~490px wide) */
function guestTileImage(id: string) {
  const photo = guestPhotos.find((p) => p.id === id) ?? guestPhotos[0]
  return { ...photo.full, alt: photo.alt }
}

/**
 * Source order = grid placement order. On desktop (5 columns) it lays out as:
 *   [ guests guests ][ latte  ][ guest ][ treats  ]
 *   [ guests guests ][ store  ][ guest ][ barista ]
 * Tiles without an image show their label in a placeholder until photos are supplied.
 */
export const galleryTiles: GalleryTile[] = [
  {
    id: 'guests',
    label: 'Photo: our guests',
    image: guestTileImage('group'),
    shape: 'large',
    wellClassName: 'bg-latte-deep',
  },
  { id: 'latte-art', label: 'Photo: latte art close-up', image: images.latteArt, shape: 'regular', wellClassName: 'bg-latte' },
  {
    id: 'guest-portrait',
    label: 'Photo: a guest',
    image: { ...guestTileImage('iced-coffee-smile'), position: '50% 30%' },
    shape: 'tall',
    wellClassName: 'bg-latte-deep',
  },
  { id: 'treats', label: 'Photo: treats on the counter', image: images.treatsBox, shape: 'regular', wellClassName: 'bg-orange-soft' },
  { id: 'storefront', label: 'Photo: Dalawella storefront', image: images.dalawellaStorefront, shape: 'regular', wellClassName: 'bg-latte-deep' },
  { id: 'barista', label: 'Photo: barista at work', image: images.baristaServing, shape: 'regular', wellClassName: 'bg-espresso' },
]

export const reviewBanner = {
  title: 'Enjoyed your visit?',
  tagline: 'tell us how we did',
  body: 'A quick review on Google means the world to a small family café like ours, and helps new friends find their way to us.',
  note: 'Opens Google in a new tab',
}

/** The /review page: the QR code in the cafés links here */
export const reviewPage = {
  kicker: 'thank you for stopping by',
  title: 'Leave a review',
  intro: 'Pick the branch you visited and tell Google how we did. It only takes a minute.',
}

/** The /gallery page */
export const galleryPage = {
  hero: {
    kicker: 'faces at our tables',
    title: 'Gallery',
    intro: 'Friends, families, travellers and regulars: a few of the lovely people who have pulled up a chair at Kopi & Treats.',
  },
  gridLabel: 'Photos of our guests',
  /** Accessible name of each photo button; the lightbox opens a larger copy */
  viewLabel: (alt: string) => `View larger: ${alt}`,
  lightbox: { close: 'Close', previous: 'Previous photo', next: 'Next photo' },
  cta: {
    title: 'You could be next',
    tagline: 'tag us when you visit and we might share it',
    primary: { label: 'Follow on Instagram', href: site.socials.instagram.href },
    secondary: { label: 'Find a branch', href: '/#branches' },
  },
}
