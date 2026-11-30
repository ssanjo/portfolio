// npm run cv → exporta cv.html a cv.pdf (A4)
import { withPreview } from './preview.mjs'

await withPreview(async (browser, baseUrl) => {
  const page = await browser.newPage()
  await page.goto(new URL('cv.html', baseUrl).href, { waitUntil: 'networkidle' })
  await page.pdf({
    path: 'cv.pdf',
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: false,
    preferCSSPageSize: true,
  })
  console.log('✓ cv.pdf')
})
