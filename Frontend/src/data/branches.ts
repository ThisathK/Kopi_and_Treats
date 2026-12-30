import type { Branch } from '@/types/content'

/**
 * Two branches: Galle (the first) and Unawatuna (in Dalawella, on Matara Road). Badges and taglines come from the About page design.
 * The PickMe orderLinks are placeholders (app home page) until each branch's store URLs are known.
 * Street addresses are still placeholders. Both branches share the WhatsApp Business number (site.whatsapp).
 * Map + "Get directions" use, in priority order: placeId (Google Place ID) → coordinates → mapQuery.
 * "Review … branch" opens a dialog with this branch's `reviewLinks` (Google, Tripadvisor).
 */
export const branches: Branch[] = [
  {
    id: 'galle',
    name: 'Galle',
    address: 'Wakwella Road',
    city: 'Galle',
    mapQuery: 'Kopi & Treats, Galle, Sri Lanka',
    coordinates: { lat: 6.051155467936555, lng: 80.20907503788229 },
    // Google Maps listing (the link still carries its old name; the ID in it is what matters)
    mapsLink: 'https://www.google.com/maps/place/Kopi+%26+Treats+-+Wackwella+Road/@6.0509794,80.2065216,17z/data=!4m8!3m7!1s0x3ae1736ad0fb1891:0x57503ddf2e22afb3!8m2!3d6.0509741!4d80.2090965!9m1!1b1!16s%2Fg%2F11wy43x9p2',
    reviewLinks: {
      google: 'https://g.page/r/CbOvIi7fPVBXEBM/review',
      tripadvisor: 'https://www.tripadvisor.com/UserReviewEdit-g297896-d34804480-Kopi_Treats_Galle-Galle_Galle_District_Southern_Province.html',
    },
    postal: { street: 'Wakwella Road', locality: 'Galle' /* postalCode: '' */ },
    hours: 'MON–FRI 11AM–8.30PM (CLOSED WED) · SAT–SUN 10.30AM–8.30PM',
    openingHours: [
      { days: ['Monday', 'Tuesday', 'Thursday', 'Friday'], opens: '11:00', closes: '20:30' },
      { days: ['Saturday', 'Sunday'], opens: '10:30', closes: '20:30' },
    ],
    phone: '+94 76 7654165',
    theme: 'latte',
    phoneHref: 'tel:+94767654165',
    // PickMe is a placeholder (app home page): replace with this branch's store page
    orderLinks: { pickme: 'https://pickme-app-sl.onelink.me/Fore?af_xp=custom&pid=custom&deep_link_value=outletDetailScreen&af_dp=afpickmesl%3A%2F%2F&merchant_id=53501&service_code=FOOD_DELIVERY&route_type=food_and_market&route=outletDetailScreen', uberEats: 'https://www.ubereats.com/lk/store/kopi-%26-treats-galle/v3gz17d3XAeI5EEpHOe05g' },
    badge: 'Where it all began',
    tagline: 'home of the family mural',
  },
  {
    id: 'unawatuna',
    name: 'Unawatuna',
    address: 'Matara Road, Dalawella',
    city: 'Unawatuna',
    mapQuery: 'Kopi & Treats, Unawatuna, Sri Lanka',
    coordinates: { lat: 6.002339704222014, lng: 80.259850909047 },
    // Google Maps listing (the link still carries its old name; the ID in it is what matters)
    mapsLink: 'https://www.google.com/maps/place/Kopi+%26+Treats+-+Unawatuna/@6.0022063,80.2573082,17z/data=!4m8!3m7!1s0x3ae173c1e8867cef:0x1b46d5a4d2e0d5bd!8m2!3d6.002201!4d80.2598831!9m1!1b1!16s%2Fg%2F11n55b2q44',
    reviewLinks: {
      google: 'https://g.page/r/Cb3V4NKk1UYbEBM/review',
      tripadvisor: 'https://www.tripadvisor.com/UserReviewEdit-g12364193-d34877447-Kopi_Treats_Unawatuna-Galle_District_Southern_Province.html',
    },
    postal: { street: 'Matara Road, Dalawella', locality: 'Unawatuna' /* postalCode: '' */ },
    hours: 'ALL DAYS · 7.30AM–7PM',
    openingHours: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '07:30', closes: '19:00' },
    ],
    phone: '+94 76 7654165',
    theme: 'espresso',
    phoneHref: 'tel:+94767654165',
    // PickMe is a placeholder (app home page): replace with this branch's store page
    orderLinks: { pickme: 'https://food.pickme.lk/', uberEats: 'https://www.ubereats.com/lk/store/kopi-%26-treats/eeUPjR8DW2eapwqbvJfUvA?diningMode=DELIVERY&sc=SEARCH_SUGGESTION' },
    badge: 'Our second home',
    tagline: 'the same warm welcome, by the coast',
  },
]
