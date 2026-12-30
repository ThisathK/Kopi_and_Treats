import { branches } from '@/data/branches'
import type { DeliveryPlatform } from '@/types/content'

/** Delivery apps, in button order. Per-branch store links live on each branch (data/branches.ts). */
export const deliveryPlatforms: DeliveryPlatform[] = [
  { id: 'pickme', name: 'PickMe Food', cta: 'Order on PickMe Food' },
  { id: 'uberEats', name: 'Uber Eats', cta: 'Order on Uber Eats' },
]

/**
 * Every way to order food: one entry per branch and app it's on, in branch order.
 * Built from each branch's `orderLinks`, so customers are never offered an app a branch isn't on.
 */
export const deliveryOptions = branches.flatMap((branch) =>
  deliveryPlatforms.flatMap((platform) => {
    const href = branch.orderLinks[platform.id]
    return href ? [{ branch, platform, href }] : []
  }),
)

export const orderBanner = {
  title: 'Order online',
  tagline: 'your favourites, delivered from our kitchen to your door',
}

export const orderDialog = {
  title: 'Choose your branch',
  tagline: 'pick the one nearest you',
  note: 'Each branch delivers through one app. Opens in a new tab.',
}

/** "Order ahead" chooser: food goes to the delivery apps, everything else to WhatsApp. */
export const orderAhead = {
  title: 'Order ahead',
  tagline: 'what can we get ready for you?',
  options: {
    food: { title: 'Food & drinks', body: 'Galle on PickMe Food, Unawatuna on Uber Eats.' },
    gathering: { title: 'An event or gathering', body: 'Birthdays, office mornings, platters for the crew.' },
    other: { title: 'Something else', body: 'Special requests or questions.' },
  },
  note: '“Something else” opens WhatsApp with a message ready for you to fill in and send.',
  back: 'Back',
}

export const fullMenuCta = { label: 'See the full menu', href: '/menu' }
