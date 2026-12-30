export type CardTheme = 'espresso' | 'latte' | 'sky' | 'orange'

export type ChipTone = 'brick' | 'espresso' | 'latte' | 'orange' | 'white' | 'sky'

export type NavLink = {
  label: string
  /** Internal links start with "/" (e.g. "/#menu"); anything else is treated as external. */
  href: string
  /** Marks the link for the page being viewed (orange + aria-current) */
  current?: boolean
}

export type ContentImage = {
  src: string
  alt: string
  width: number
  height: number
  /** "contain" for cut-out product shots on transparent backgrounds */
  fit?: 'cover' | 'contain'
  /** CSS object-position for cropping, e.g. '50% 40%' (default centre) */
  position?: string
  /**
   * "Top-anchored" sizing for transparent cut-outs: the whole image starts just inside the top of
   * the frame at this fraction of the frame's width (e.g. 0.8), and anything below the frame crops off.
   * Overrides fit/position.
   */
  topAnchoredWidth?: number
  /**
   * Like topAnchoredWidth, but sized by the frame's height (e.g. 1.12 = 112% of it), so the result
   * doesn't change with the frame's width. Anything below the frame crops off. Overrides fit/position.
   */
  topAnchoredHeight?: number
}

export type Feature = {
  label: string
  tone: ChipTone
}

export type MenuCategory = {
  id: string
  title: string
  subtitle: string
  theme: CardTheme
  image?: ContentImage
  href: string
}

/** Home page "Life at the corner" tile. `shape` sets its grid span. */
export type FaqItem = {
  id: string
  question: string
  answer: string
  /** Also list each branch's address and hours (from data/branches.ts) under the answer */
  showBranchHours?: boolean
  link?: { label: string; href: string }
}

type ImageFile = { src: string; width: number; height: number }

/** Gallery page photo: a small file for the grid and a large one for the lightbox */
export type GalleryPhoto = {
  id: string
  alt: string
  thumb: ImageFile
  full: ImageFile
}

export type GalleryTile = {
  id: string
  /** Placeholder label, shown until a photo is supplied */
  label: string
  image?: ContentImage
  shape: 'large' | 'tall' | 'regular'
  /** Well colour behind the photo / placeholder */
  wellClassName: string
}

/** Delivery apps the café is on */
export type DeliveryPlatformId = 'pickme' | 'uberEats'

export type DeliveryPlatform = {
  id: DeliveryPlatformId
  /** Short name ("PickMe Food") */
  name: string
  /** Button label on the home page banner */
  cta: string
}

/** Sites guests can review a branch on */
export type ReviewPlatformId = 'google' | 'tripadvisor'

export type ReviewPlatform = {
  id: ReviewPlatformId
  name: string
  /** One line under the name in the review dialog */
  body: string
}

export type Weekday = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'

export type Branch = {
  id: string
  name: string
  /** Display address (cards, dialogs) */
  address: string
  city: string
  /** Postal address for search engines (structured data). Keep in step with `address`. */
  postal: { street: string; locality: string; postalCode?: string }
  /** Display hours (cards) */
  hours: string
  /** Same hours, machine-readable for structured data. 24h "HH:MM". Keep in step with `hours`. */
  openingHours: { days: Weekday[]; opens: string; closes: string }[]
  phone: string
  theme: Extract<CardTheme, 'latte' | 'espresso'>
  /** What Google Maps searches for (map + directions). Use the street address once known. */
  mapQuery: string
  /** Optional exact pin location (decimal degrees). Overrides mapQuery for the map and directions. */
  coordinates?: { lat: number; lng: number }
  /** Optional Google Place ID: pins the exact listing (with its name). Takes priority over coordinates. */
  placeId?: string
  /** Optional link to the branch's Google Maps listing (structured data `hasMap`) */
  mapsLink?: string
  /** This branch's write-a-review page on each site */
  reviewLinks: Record<ReviewPlatformId, string>
  phoneHref: string
  /** This branch's store page on each delivery app it's on. Leave out an app the branch isn't on. */
  orderLinks: Partial<Record<DeliveryPlatformId, string>>
  /** About page extras */
  badge: string
  tagline: string
}

/* ---------- Menu page ---------- */

export type MenuPanelTheme = 'latte' | 'cream' | 'espresso' | 'orange' | 'sky'

export type MenuItem = {
  name: string
  /** Small qualifier after the name, e.g. "(chocolate / caramel)" */
  note?: string
  /** Price in LKR */
  price: number
}

export type MenuItemGroup = {
  /** Optional sub-heading inside a panel ("Savory", "Sweet") */
  heading?: string
  items: MenuItem[]
}

export type MenuPanel = {
  /** Anchor id, also used by the category nav (e.g. "hot-coffee") */
  id: string
  /** Short label for the category nav pill */
  navLabel: string
  kicker: string
  title: string
  tagline: string
  theme: MenuPanelTheme
  /** Photo-well background class (design varies it per panel) */
  wellClassName: string
  photoLabel: string
  image?: ContentImage
  /** Optional sentence or two between the tagline and the price list */
  body?: string
  groups: MenuItemGroup[]
  /** Orange pill under the list, e.g. "Add whipped cream for Rs. 200" */
  footnote?: string
}

/** A row on the menu page: one wide panel (photo beside the list) or a pair of stacked panels */
/** "Make it your way": plant-based milk swaps shown as round illustrations */
export type MilkOptionsBand = {
  id: string
  kicker: string
  title: string
  tagline: string
  body: string
  options: { name: string; image: ContentImage }[]
}

export type MenuRow =
  | { kind: 'wide'; panel: MenuPanel; photoSide: 'left' | 'right' }
  | { kind: 'pair'; panels: [MenuPanel, MenuPanel] }
  | { kind: 'milk'; band: MilkOptionsBand }

export type MenuSectionGroup = {
  id: string
  eyebrow: string
  title: string
  /** Full-width latte background band behind the group */
  band?: boolean
  rows: MenuRow[]
}

/* ---------- About page ---------- */

export type AboutValue = {
  title: string
  tagline: string
  body: string
  icon: 'home' | 'heart' | 'cup'
  theme: 'espresso' | 'latte' | 'sky'
}
