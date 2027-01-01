import { chromium } from '@playwright/test'

const URL_TARGET = process.argv[2] ?? 'http://localhost:4173/'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })

await page.goto(URL_TARGET, { waitUntil: 'load' })

const info = await page.evaluate(async () => {
  const entries = performance.getEntriesByType('largest-contentful-paint')
  const lcp = entries[entries.length - 1]
  const fonts = [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`)
  const weightsUsed = new Set()
  for (const el of document.querySelectorAll('*')) {
    const w = getComputedStyle(el).fontWeight
    if (el.textContent?.trim()) weightsUsed.add(w)
  }
  return {
    lcpElement: lcp ? { tag: lcp.element?.tagName, cls: lcp.element?.className, size: lcp.size } : null,
    fonts,
    weightsUsed: [...weightsUsed],
    blocking: performance
      .getEntriesByType('resource')
      .filter((r) => r.renderBlockingStatus === 'blocking')
      .map((r) => `${r.initiatorType} ${r.name}`),
  }
})

console.log(JSON.stringify(info, null, 2))
await browser.close()
