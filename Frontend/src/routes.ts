import { index, layout, route, type RouteConfig } from '@react-router/dev/routes'

/**
 * / is a long scrolling page reached with hash links (/#branches…); /menu (/menu#hot-coffee…),
 * /about (/about#branches) and /gallery are inner pages. useScrollToHash handles hash scrolling.
 * Each file in routes/ exports the page as default plus its `meta`. Prerendered paths are listed
 * in react-router.config.ts: add new pages there and in public/sitemap.xml too.
 */
export default [
  layout('routes/site-layout.tsx', [
    index('routes/home.tsx'),
    route('menu', 'routes/menu.tsx'),
    route('about', 'routes/about.tsx'),
    route('gallery', 'routes/gallery.tsx'),
    route('review', 'routes/review.tsx'),
    route('*', 'routes/not-found.tsx'),
  ]),
] satisfies RouteConfig
