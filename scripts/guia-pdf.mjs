// node scripts/guia-pdf.mjs → docs/guia-diseno.pdf a partir de docs/guia-diseno.html
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  await page.goto(pathToFileURL(resolve('docs/guia-diseno.html')).href, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({ path: 'docs/guia-diseno.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true })
  console.log('✓ docs/guia-diseno.pdf')
} finally {
  await browser.close()
}
