import type { DeliveryPlatform } from '@/types/content'

/** Delivery apps, in button order. Per-branch store links live on each branch (data/branches.ts). */
export const deliveryPlatforms: DeliveryPlatform[] = [
  { id: 'pickme', name: 'PickMe Food', cta: 'Order on PickMe Food' },
  { id: 'uberEats', name: 'Uber Eats', cta: 'Order on Uber Eats' },
]

export const orderBanner = {
  title: 'Order online',
  tagline: 'your favourites, delivered from our kitchen to your door',
}

export const orderDialog = {
  title: 'Choose your branch',
  /** Subtitle when a specific app was picked */
  viaPlatform: (platform: string) => `We'll open ${platform} for the branch you choose.`,
  /** Subtitle when opened from a menu card (no app picked yet) */
  anyPlatform: 'Pick the branch nearest you, then your delivery app.',
  note: 'Opens in a new tab',
}

export const fullMenuCta = { label: 'See the full menu', href: '/menu' }
