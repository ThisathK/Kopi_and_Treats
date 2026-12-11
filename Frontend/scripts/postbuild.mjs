// Prerendering writes build/client/<page>/index.html. Cloudflare Pages would redirect /menu to
// /menu/ for those, which doesn't match the canonical URLs, so each page becomes a flat
// <page>.html, which Pages serves at /menu directly.
// The catch-all page (prerendered at /404) becomes 404.html, which Pages serves, with a
// 404 status, for any path without a file.
import { existsSync, renameSync, rmSync } from 'node:fs'

const out = 'build/client'
for (const page of ['menu', 'about', 'gallery', '404']) {
  const from = `${out}/${page}/index.html`
  if (!existsSync(from)) throw new Error(`${from} is missing: is '/${page}' in the prerender list (react-router.config.ts)?`)
  renameSync(from, `${out}/${page}.html`)
  rmSync(`${out}/${page}`, { recursive: true })
}
console.log('postbuild: wrote menu.html, about.html, gallery.html and 404.html')
