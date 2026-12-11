import type { Branch } from '@/types/content'

/**
 * Two branches: Galle (the first) and Dalawella. Badges and taglines come from the About page design.
 * orderLinks are placeholders (app home pages) until each branch's store URLs are known.
 * Street addresses are still placeholders. Both branches share the WhatsApp Business number (site.whatsapp).
 * Map + "Get directions" use, in priority order: placeId (Google Place ID) → coordinates → mapQuery.
 */
export const branches: Branch[] = [
  {
    id: 'galle',
    name: 'Galle',
    address: 'Wakwella Road, Galle',
    city: 'Galle',
    mapQuery: 'Kopi & Treats, Galle, Sri Lanka',
    coordinates: { lat: 6.051155467936555, lng:80.20907503788229 }, 
    postal: { street: 'Wakwella Road', locality: 'Galle' /* postalCode: '' */ },
    hours: 'ALL DAYS EXCEPT WEDNESDAY · 10.30AM–8.30PM',
    openingHours: [
      { days: ['Monday', 'Tuesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '10:30', closes: '20:30' },
    ],
    phone: '+94 76 7654165',
    theme: 'latte',
    phoneHref: 'tel:+94767654165',
    // Placeholders: replace with this branch's store pages on each app
    orderLinks: { pickme: 'https://food.pickme.lk/', uberEats: 'https://www.ubereats.com/lk' },
    badge: 'Where it all began',
    tagline: 'home of the family mural',
  },
  {
    id: 'dalawella',
    name: 'Dalawella',
    address: 'Matara Road',
    city: 'Dalawella, Galle',
    mapQuery: 'Kopi & Treats, Dalawella, Sri Lanka',
    //6.002339704222014, 80.259850909047
    coordinates: { lat: 6.002339704222014, lng: 80.259850909047 }, // ← uncomment and add the Dalawella branch's coordinates
    postal: { street: 'Matara Road', locality: 'Dalawella' /* postalCode: '' */ },
    hours: 'ALL DAYS · 7.30AM–7PM',
    openingHours: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '07:30', closes: '19:00' },
    ],
    phone: '+94 76 7654165',
    theme: 'espresso',
    phoneHref: 'tel:+94767654165',
    // Placeholders: replace with this branch's store pages on each app
    orderLinks: { pickme: 'https://food.pickme.lk/', uberEats: 'https://www.ubereats.com/lk/store/kopi-%26-treats/eeUPjR8DW2eapwqbvJfUvA?diningMode=DELIVERY&sc=SEARCH_SUGGESTION' },
    badge: 'Our second home',
    tagline: 'the same warm welcome, by the coast',
  },
]
