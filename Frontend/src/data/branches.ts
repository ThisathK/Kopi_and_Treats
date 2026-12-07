import type { Branch } from '@/types/content'

/**
 * Two branches: Galle (the first) and Dalawella. Badges and taglines come from the About page design.
 * Street addresses, hours, phones, photos and links are still placeholders.
 */
export const branches: Branch[] = [
  {
    id: 'galle',
    name: 'Galle',
    address: '[STREET ADDRESS]',
    city: 'Galle',
    hours: '[DAYS] · [HOURS]',
    phone: '[PHONE NUMBER]',
    theme: 'latte',
    photoLabel: 'Photo: Galle branch',
    directionsHref: '/#branches',
    phoneHref: '/#branches',
    badge: 'Where it all began',
    tagline: 'home of the family mural',
  },
  {
    id: 'dalawella',
    name: 'Dalawella',
    address: '[STREET ADDRESS]',
    city: 'Dalawella, Galle',
    hours: '[DAYS] · [HOURS]',
    phone: '[PHONE NUMBER]',
    theme: 'espresso',
    photoLabel: 'Photo: Dalawella branch',
    directionsHref: '/#branches',
    phoneHref: '/#branches',
    badge: 'Our second home',
    tagline: 'the same warm welcome, by the coast',
  },
]
