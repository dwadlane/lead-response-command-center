// Takes screenshots of the built site with Playwright. Run `pnpm build` first.
import { chromium } from 'playwright'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'

const root = new URL('../dist/', import.meta.url).pathname
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
const server = createServer(async (req, res) => {
  const p = req.url.split('?')[0]
  try {
    const body = await readFile(join(root, p === '/' ? 'index.html' : p))
    res.writeHead(200, { 'content-type': types[extname(p)] ?? 'text/html' })
    res.end(body)
  } catch { res.writeHead(404); res.end() }
}).listen(4789)

const launch = { headless: true }
let browser
try { browser = await chromium.launch(launch) } catch { browser = await chromium.launch({ ...launch, channel: 'chrome' }) }
const out = new URL('../docs/screenshots/', import.meta.url).pathname
const sizes = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } }
const pages = { dashboard: '#/', 'leak-calculator': '#/leak-calculator' }
let failed = false
for (const [sn, viewport] of Object.entries(sizes)) {
  for (const scheme of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport, colorScheme: scheme, deviceScaleFactor: 1 })
    for (const [pn, hash] of Object.entries(pages)) {
      const page = await ctx.newPage()
      const errors = []
      page.on('pageerror', (e) => errors.push(e.message))
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
      await page.goto(`http://localhost:4789/${hash}`)
      await page.waitForSelector('main')
      await page.evaluate(() => document.fonts.ready)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
      if (overflow) { console.log(`HORIZONTAL SCROLL on ${pn} ${sn} ${scheme}`); failed = true }
      if (errors.length) { console.log('console errors', pn, sn, errors); failed = true }
      if (scheme === 'light' || pn === 'leak-calculator') {
        await page.screenshot({ path: `${out}${pn}-${sn}${scheme === 'dark' ? '-dark' : ''}.png`, fullPage: true })
      }
      await page.close()
    }
    await ctx.close()
  }
}
await browser.close(); server.close()
console.log(failed ? 'CHECKS FAILED' : 'screenshots ok, no horizontal scroll, no console errors')
process.exit(failed ? 1 : 0)
