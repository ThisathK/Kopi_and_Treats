import { images } from '@/data/images'
import { site } from '@/data/site'
import type { GalleryTile } from '@/types/content'

export const galleryHeading = {
  eyebrow: 'Gallery',
  title: 'Life at the corner',
  tagline: 'little moments from our two homes',
}

export const galleryCta = { label: 'See more on Instagram', href: site.socials.instagram.href }

/**
 * Source order = grid placement order. On desktop (5 columns) it lays out as:
 *   [ large  large ][ latte  ][ mural ][ treats  ]
 *   [ large  large ][ store  ][ mural ][ barista ]
 * Tiles without an image show their label in a placeholder until photos are supplied.
 */
export const galleryTiles: GalleryTile[] = [
  { id: 'seating', label: 'Photo: cozy seating corner', shape: 'large', wellClassName: 'bg-latte-deep' },
  { id: 'latte-art', label: 'Photo: latte art close-up', image: images.latteArt, shape: 'regular', wellClassName: 'bg-latte' },
  {
    id: 'mural',
    label: 'Photo: the family mural',
    image: images.familyMuralPortrait,
    shape: 'tall',
    wellClassName: 'bg-roast',
  },
  { id: 'treats', label: 'Photo: treats on the counter', image: images.treatsBox, shape: 'regular', wellClassName: 'bg-orange-soft' },
  { id: 'storefront', label: 'Photo: Dalawella storefront', image: images.dalawellaStorefront, shape: 'regular', wellClassName: 'bg-latte-deep' },
  { id: 'barista', label: 'Photo: barista at work', shape: 'regular', wellClassName: 'bg-latte' },
]

export const reviewBanner = {
  title: 'Enjoyed your visit?',
  tagline: 'tell us how we did',
  body: 'A quick review on Google means the world to a small family café like ours, and helps new friends find their way to us.',
  note: 'Opens Google in a new tab',
}
