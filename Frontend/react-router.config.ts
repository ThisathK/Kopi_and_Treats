import type { Config } from '@react-router/dev/config'

/**
 * Static site: no server. Every page is prerendered to HTML at build time so crawlers and
 * link previews see full content, then React takes over in the browser.
 * Output: build/client (deploy this folder to Cloudflare Pages).
 */
export default {
  appDirectory: 'src',
  ssr: false,
  // '/404' renders the catch-all route; scripts/postbuild.mjs copies it to 404.html
  prerender: ['/', '/menu', '/about', '/gallery', '/404'],
} satisfies Config
