import type { Branch } from '@/types/content'

/**
 * Two branches: Galle (the first) and Dalawella. Badges and taglines come from the About page design.
 * Street addresses, hours, phones and the call links are still placeholders.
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
    hours: 'ALL DAYS EXCEPT WEDNESDAY · 10.30AM–8.30PM',
    phone: '+94767654165',
    theme: 'latte',
    phoneHref: '/#branches',
    badge: 'Where it all began',
    tagline: 'home of the family mural',
  },
  {
    id: 'dalawella',
    name: 'Dalawella',
    address: 'Matara Road, Dalawella',
    city: 'Dalawella, Galle',
    mapQuery: 'Kopi & Treats, Dalawella, Sri Lanka',
    //6.002339704222014, 80.259850909047
    coordinates: { lat: 6.002339704222014, lng: 80.259850909047 }, // ← uncomment and add the Dalawella branch's coordinates
    hours: 'ALL DAYS · 7.30AM–7PM',
    phone: '+94767654165',
    theme: 'espresso',
    phoneHref: '/#branches',
    badge: 'Our second home',
    tagline: 'the same warm welcome, by the coast',
  },
]
