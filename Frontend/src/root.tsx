import { Links, Meta, Outlet, Scripts, type LinksFunction } from 'react-router'
import type { ReactNode } from 'react'
import brotherFont from '@/assets/fonts/brother-bold.woff?url'
import interFont from '@/assets/fonts/inter-var.woff2?url'
import '@/styles/index.css'

/** Preload the two fonts visible on first paint (hero title and body copy). */
export const links: LinksFunction = () => [
  // Wordmark on a latte rounded square, so it stays visible on dark browser tabs
  { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/favicon.png' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  { rel: 'preload', href: brotherFont, as: 'font', type: 'font/woff', crossOrigin: 'anonymous' },
  { rel: 'preload', href: interFont, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
]

const revealScript =
  "if('IntersectionObserver'in window&&matchMedia('(prefers-reduced-motion: no-preference)').matches)document.documentElement.classList.add('reveal')"

/** The HTML document. Per-page <title>, description and social tags come from each route's `meta`. */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#341a0e" />
        {/* Before first paint: opt in to scroll-reveal animations (see hooks/useScrollReveal.ts) */}
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}
