import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '../..')
const outDir = path.join(root, 'preview/手机网页版')
const assetsSrc = path.join(root, 'web/assets')
const assetsDest = path.join(outDir, 'assets')

fs.mkdirSync(assetsDest, { recursive: true })
for (const file of fs.readdirSync(assetsSrc)) {
  fs.copyFileSync(path.join(assetsSrc, file), path.join(assetsDest, file))
}

const headers = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; media-src 'self' blob:; object-src 'none'; base-uri 'self'; frame-ancestors 'self'"
}
const rules = {
  '/*': headers,
  '/assets/*': { 'Cache-Control': 'public, max-age=31536000, immutable' }
}

const headersText = Object.entries(rules)
  .map(([url, h]) => url + '\n' + Object.entries(h).map(([k, v]) => `  ${k}: ${v}`).join('\n'))
  .join('\n') + '\n'
fs.writeFileSync(path.join(outDir, '_headers'), headersText)

const netlifyText = '[build]\npublish = "preview/手机网页版"\n' + Object.entries(rules)
  .map(([url, h]) => `\n[[headers]]\nfor = ${JSON.stringify(url)}\n[headers.values]\n` +
    Object.entries(h).map(([k, v]) => `${k} = ${JSON.stringify(v)}`).join('\n') + '\n')
  .join('')
fs.writeFileSync(path.join(root, 'netlify.toml'), netlifyText)

console.log('Postbuild completed: copied assets, wrote _headers and netlify.toml')
