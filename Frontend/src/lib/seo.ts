import type { MetaDescriptor } from 'react-router'
import { branches } from '@/data/branches'
import { images } from '@/data/images'
import { pageSeo, shareImage, type PageKey } from '@/data/seo'
import { site } from '@/data/site'
import { mapSearchUrl } from '@/lib/maps'

const absolute = (path: string) => `${site.url}${path}`

/**
 * <head> tags for a page: title, description, canonical URL, Open Graph and Twitter card.
 * Returned from each route module's `meta` export, so they are in the prerendered HTML.
 */
export function pageMeta(page: PageKey, extra: MetaDescriptor[] = []): MetaDescriptor[] {
  const entry = pageSeo[page]
  const { path, title, description } = entry
  const url = absolute(path)
  const image = absolute(shareImage.path)
  return [
    { title },
    { name: 'description', content: description },
    ...('noindex' in entry ? [{ name: 'robots', content: 'noindex' }] : [{ tagName: 'link', rel: 'canonical', href: url }]),
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: site.name },
    { property: 'og:locale', content: 'en_GB' },
    { property: 'og:url', content: url },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:image', content: image },
    { property: 'og:image:width', content: String(shareImage.width) },
    { property: 'og:image:height', content: String(shareImage.height) },
    { property: 'og:image:alt', content: shareImage.alt },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: image },
    ...extra,
  ]
}

/**
 * schema.org structured data: the WebSite (Google's source for the site name in results),
 * the brand (Organization) and each branch as a CafeOrCoffeeShop.
 * No ratings on purpose: Google ignores, and may penalise, reviews a business publishes about itself.
 */
export function businessJsonLd(): MetaDescriptor {
  const orgId = absolute('/#organization')
  return {
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': absolute('/#website'),
          name: site.name,
          alternateName: site.alternateName,
          url: absolute('/'),
          publisher: { '@id': orgId },
        },
        {
          '@type': 'Organization',
          '@id': orgId,
          name: site.name,
          alternateName: site.alternateName,
          url: absolute('/'),
          logo: absolute('/logo.png'),
          sameAs: [site.socials.instagram.href, site.socials.facebook.href],
        },
        ...branches.map((branch) => ({
          '@type': 'CafeOrCoffeeShop',
          '@id': absolute(`/#branch-${branch.id}`),
          // Same name as the Google listing; the site's own branch name is the alternate when it differs
          name: branch.listingName,
          ...(branch.listingName !== `${site.name} ${branch.name}` && { alternateName: `${site.name} ${branch.name}` }),
          url: absolute('/'),
          image: branch.id === 'dalawella' ? [absolute(images.dalawellaStorefront.src), absolute(shareImage.path)] : absolute(shareImage.path),
          telephone: branch.phoneHref.replace(/^tel:/, ''),
          menu: absolute('/menu'),
          servesCuisine: ['Coffee', 'Tea', 'Bubble tea', 'Desserts'],
          parentOrganization: { '@id': orgId },
          address: {
            '@type': 'PostalAddress',
            streetAddress: branch.postal.street,
            addressLocality: branch.postal.locality,
            ...(branch.postal.postalCode && { postalCode: branch.postal.postalCode }),
            addressRegion: 'Southern Province',
            addressCountry: 'LK',
          },
          ...(branch.coordinates && {
            geo: { '@type': 'GeoCoordinates', latitude: branch.coordinates.lat, longitude: branch.coordinates.lng },
          }),
          // The branch's own Google Maps listing when known, so search engines tie the two together
          hasMap: branch.reviewLink ?? mapSearchUrl(branch),
          openingHoursSpecification: branch.openingHours.map((slot) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: slot.days,
            opens: slot.opens,
            closes: slot.closes,
          })),
        })),
      ],
    },
  }
}
