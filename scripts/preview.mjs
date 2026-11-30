// Arranca `vite preview` sobre dist/ y abre Chromium. Lo usan shot.mjs y cv.mjs.
import { chromium } from 'playwright'
import { preview } from 'vite'

export async function withPreview(fn) {
  const server = await preview({ preview: { port: 4173, strictPort: false, open: false } })
  const baseUrl = server.resolvedUrls.local[0]
  const browser = await chromium.launch()
  try {
    await fn(browser, baseUrl)
  } finally {
    await browser.close()
    await server.close()
  }
}
