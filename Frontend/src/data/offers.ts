import { images } from '@/data/images'
import { site } from '@/data/site'
import type { ContentImage } from '@/types/content'

/** Copy shown inside the two phone mockups in the Offers section. */
export const offerPost = {
  handle: site.socials.instagram.handle,
  kicker: 'This weekend only',
  title: ['Weekend', 'treat deal'],
  details: 'Enjoy a free treat with any coffee purchase this weekend! Show this post at either branch to redeem.',
}

export const storyPost: { title: string[]; itemName: string; badge: string; image?: ContentImage } = {
  title: ['New on', 'the menu'],
  itemName: 'Blue Curacao',
  badge: 'Available at both branches',
  image: images.blueCuracaoSquare,
}
