// Types new numbers into the Leak Calculator and checks the result changes. Run `pnpm build` first.
import { chromium } from 'playwright'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
const root = new URL('../dist/', import.meta.url).pathname
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' }
const server = createServer(async (req, res) => {
  const p = req.url.split('?')[0]
  try { const b = await readFile(join(root, p === '/' ? 'index.html' : p)); res.writeHead(200, { 'content-type': types[extname(p === '/' ? 'x.html' : p)] ?? 'application/octet-stream' }); res.end(b) } catch { res.writeHead(404); res.end() }
}).listen(4790)
const browser = await chromium.launch({ headless: true })
const page = await browser.newPage()
await page.goto('http://localhost:4790/#/leak-calculator')
await page.fill('#inq', '100'); await page.fill('#unans', '10'); await page.fill('#close', '50'); await page.fill('#job', '1000')
const text = await page.locator('main').innerText()
const ok = text.includes('$5,000') && text.includes('$60,000')
console.log(ok ? 'interaction ok: 100 x 10% x 50% x $1,000 = $5,000 a month, $60,000 a year' : 'INTERACTION FAILED')
await browser.close(); server.close(); process.exit(ok ? 0 : 1)
