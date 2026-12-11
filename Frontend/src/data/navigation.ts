import type { NavLink } from '@/types/content'

/** Header nav on the home page */
export const homeNav: NavLink[] = [
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Branches', href: '/#branches' },
  { label: 'Events', href: '/#events' },
]

/** Header nav on the menu page */
export const menuPageNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu', current: true },
  { label: 'About', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Branches', href: '/#branches' },
]

/** Header nav on the about page (per the about design) */
export const aboutPageNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/about', current: true },
  { label: 'Gallery', href: '/gallery' },
]

/** Header nav on the gallery page */
export const galleryPageNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/about' },
  { label: 'Gallery', href: '/gallery', current: true },
]

/** Header nav on the /review page (QR code landing page): no current page */
export const reviewPageNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
]

export const footerNav: NavLink[] = [
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Offers', href: '/#offers' },
  { label: 'Gatherings', href: '/#events' },
  { label: 'Branches', href: '/#branches' },
  { label: 'Contact', href: '/#contact' },
]
