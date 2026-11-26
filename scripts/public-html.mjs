// Rewrites the page title and description for the public calculator build,
// and ships the license with the bundled code.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'

const file = 'dist-public/index.html'
const url = 'https://g2-leak-calculator.pages.dev/'
const description =
  'Enter four numbers and see what unanswered inquiries are worth to your business each month.'
const html = readFileSync(file, 'utf8')
  .replace(/<title>.*?<\/title>/s, '<title>Leak Calculator | Gaps2Gains</title>')
  .replace(
    /(<meta\s+name="description"\s+content=")[^"]*(")/s,
    `$1${description}$2`,
  )
  .replace('href="./favicon.svg"', 'href="/favicon.svg"')
  .replace(
    '</head>',
    `    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="Leak Calculator | Gaps2Gains" />
    <meta property="og:description" content="${description}" />
    <meta name="twitter:card" content="summary" />
  </head>`,
  )

writeFileSync(file, html)
copyFileSync('LICENSE', 'dist-public/LICENSE.txt')
