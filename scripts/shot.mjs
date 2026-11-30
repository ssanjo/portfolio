// npm run shot → capturas de index.html en screenshots/ (escritorio y móvil)
import { mkdir } from 'node:fs/promises'
import { withPreview } from './preview.mjs'

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]

await mkdir('screenshots', { recursive: true })

await withPreview(async (browser, baseUrl) => {
  for (const { name, width, height } of viewports) {
    const page = await browser.newPage({ viewport: { width, height } })
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    const path = `screenshots/${name}.png`
    await page.screenshot({ path, fullPage: true })
    console.log(`✓ ${path}`)
    await page.close()
  }
})
