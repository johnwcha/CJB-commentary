import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'

const directory = path.resolve(process.argv[2] || 'dist')
const html = readFileSync(path.join(directory, 'index.html'), 'utf8')
const manifestLink = html.match(/<link[^>]+rel="manifest"[^>]*>/)?.[0]
assert.ok(manifestLink, 'Missing manifest link')
assert.match(manifestLink, /crossorigin="use-credentials"/, 'Private hosting needs credentialed manifest requests')
const manifestHref = manifestLink.match(/href="([^"]+)"/)[1]
const base = new URL('.', new URL(manifestHref, 'https://pwa.test')).pathname
assert.equal(base, process.argv[3] || '/', 'Build must match its hosting base path')
const origin = 'https://pwa.test'
const manifestUrl = new URL(manifestHref, origin)
assert.match(manifestHref, /manifest-cjb-v2\.webmanifest$/, 'The icon refresh must use a new manifest URL')
const manifest = JSON.parse(readFileSync(path.join(directory, path.posix.basename(manifestUrl.pathname)), 'utf8'))
assert.ok(manifest.name && manifest.short_name)
assert.equal(manifest.display, 'standalone')
assert.equal(new URL(manifest.id, manifestUrl).pathname, base)
assert.equal(new URL(manifest.scope, manifestUrl).pathname, base)
assert.equal(new URL(manifest.start_url, manifestUrl).pathname, base)
for (const size of [192, 512]) {
  assert.ok(manifest.icons.some((icon) => icon.sizes === `${size}x${size}` && icon.purpose !== 'maskable'))
}
assert.ok(manifest.icons.some((icon) => icon.purpose?.includes('maskable')))
for (const icon of manifest.icons) assert.match(icon.src, /^cjb-icon-\d+-v2\.png$/, 'Installed app icons must use the refreshed URLs')
const appleLink = html.match(/<link[^>]+rel="apple-touch-icon"[^>]*>/)?.[0]
assert.match(appleLink || '', /sizes="180x180"/)
assert.match(appleLink || '', /apple-touch-icon-cjb-v2\.png/)
assert.match(html, /favicon-cjb-v2\.png/)
for (const icon of [...manifest.icons, { src: 'apple-touch-icon-cjb-v2.png', sizes: '180x180' }, { src: 'favicon-cjb-v2.png', sizes: '32x32' }]) {
  const png = readFileSync(path.join(directory, icon.src))
  const [width, height] = icon.sizes.split('x').map(Number)
  assert.equal(png.readUInt32BE(16), width, icon.src)
  assert.equal(png.readUInt32BE(20), height, icon.src)
}
const sw = readFileSync(path.join(directory, 'sw.js'), 'utf8')
const cached = new Set([...sw.matchAll(/\burl:\s*"([^"]+)"/g)].map((m) => m[1]))
const files = (folder, prefix = '') => readdirSync(folder).flatMap((name) => {
  const relative = prefix + name
  return statSync(path.join(folder, name)).isDirectory()
    ? files(path.join(folder, name), relative + '/') : [relative]
})
for (const file of files(directory).filter((f) => /\.(js|css|json|png|svg)$/.test(f) && !/^(sw|workbox-).*\.js$/.test(f))) {
  assert.ok(cached.has(file), `Missing offline asset: ${file}`)
}
assert.ok(cached.has('index.html'), 'App shell must be precached')
assert.equal([...cached].filter((f) => /^assets\/acts-/.test(f)).length, 1, 'Acts must be available offline')
assert.equal([...cached].filter((f) => /^assets\/search-/.test(f)).length, 1, 'Search must be available offline')
assert.match(sw, /SKIP_WAITING/, 'Updates must support user-confirmed activation')
assert.equal([...sw.matchAll(/self\.skipWaiting\(\)/g)].length, 1, 'Only the user-confirmed update handler may skip waiting')
assert.match(html, /apple-mobile-web-app-capable/)
console.log(`PWA verified: ${base} scope, icons, authenticated manifest, ${cached.size} offline assets, prompted updates`)
