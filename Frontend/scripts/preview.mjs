// Serves dist/ the way Cloudflare static assets do (wrangler.jsonc), for checking the production build locally:
// /menu → menu.html, / → index.html, files as-is, anything else → 404.html with a 404 status.
// Usage: npm run preview [-- --port 4173]
import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'

const root = 'dist'
const portFlag = process.argv.indexOf('--port')
const port = Number(portFlag > -1 ? process.argv[portFlag + 1] : 4173)
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json',
}
const isFile = (p) => existsSync(p) && statSync(p).isFile()

createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '')
  const candidates = path === '/' ? ['index.html'] : [path, `${path.replace(/\/$/, '')}.html`]
  const hit = candidates.map((c) => join(root, c)).find(isFile)
  const file = hit ?? join(root, '404.html')
  res.writeHead(hit ? 200 : 404, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' })
  res.end(readFileSync(file))
}).listen(port, () => console.log(`Preview (Cloudflare rules): http://localhost:${port}`))
