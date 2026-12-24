import { images } from '@/data/images'
import { site } from '@/data/site'
import type { ContentImage } from '@/types/content'

/**
 * Copy shown inside the two phone mockups in the Offers section. It's real text in the page's HTML,
 * so customers and search engines read it as true: only put a specific offer here while it's running.
 */
export const offerPost = {
  handle: site.socials.instagram.handle,
  kicker: 'Offers & news',
  title: ['Follow', 'the treats'],
  details: 'New drinks and fresh bakes, posted here first.',
}

export const storyPost: { title: string[]; itemName: string; badge: string; image?: ContentImage } = {
  title: ['New on', 'the menu'],
  itemName: 'Blue Curacao',
  badge: 'Available at both branches',
  image: images.blueCuracaoSquare,
}
