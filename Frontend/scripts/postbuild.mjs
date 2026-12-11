// Runs after `react-router build`, then moves the site to ./dist (what wrangler.jsonc deploys).
//
// 1. Prerendering writes build/client/<page>/index.html. Cloudflare Pages would redirect /menu
//    to /menu/ for those, which doesn't match the canonical URLs, so each page becomes a flat
//    <page>.html, which Pages serves at /menu directly.
// 2. The catch-all page (prerendered at /404) becomes 404.html, which Pages serves, with a
//    404 status, for any path without a file.
// 3. build/client → dist. build/server is only used while prerendering, so build/ is removed.
import { existsSync, renameSync, rmSync } from 'node:fs'

const out = 'build/client'
for (const page of ['menu', 'about', 'gallery', 'review', '404']) {
  const from = `${out}/${page}/index.html`
  if (!existsSync(from)) throw new Error(`${from} is missing: is '/${page}' in the prerender list (react-router.config.ts)?`)
  renameSync(from, `${out}/${page}.html`)
  rmSync(`${out}/${page}`, { recursive: true })
}

rmSync('dist', { recursive: true, force: true })
renameSync(out, 'dist')
rmSync('build', { recursive: true, force: true })
console.log('postbuild: wrote dist/ (menu.html, about.html, gallery.html, review.html, 404.html, …)')
