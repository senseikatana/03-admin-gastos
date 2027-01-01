import { chromium } from '@playwright/test'

const URL_TARGET = process.argv[2] ?? 'http://localhost:4173/'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })

const requests = []
page.on('response', async (res) => {
  const req = res.request()
  const headers = res.headers()
  const body = await res.body().catch(() => null)
  requests.push({
    type: req.resourceType(),
    url: res.url(),
    status: res.status(),
    bytes: body ? body.length : 0,
    encoding: headers['content-encoding'] ?? 'none',
    cache: headers['cache-control'] ?? 'none',
  })
})

await page.goto(URL_TARGET, { waitUntil: 'load' })

const metrics = await page.evaluate(async () => {
  const nav = performance.getEntriesByType('navigation')[0]
  const paint = Object.fromEntries(performance.getEntriesByType('paint').map((e) => [e.name, e.startTime]))

  let lcp = 0
  let cls = 0
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.entryType === 'largest-contentful-paint') lcp = entry.startTime
      if (entry.entryType === 'layout-shift' && !entry.hadRecentInput) cls += entry.value
    }
  })
  observer.observe({ type: 'largest-contentful-paint', buffered: true })
  observer.observe({ type: 'layout-shift', buffered: true })

  await new Promise((resolve) => setTimeout(resolve, 1500))

  const resources = performance.getEntriesByType('resource').map((r) => ({
    name: r.name,
    type: r.initiatorType,
    start: Math.round(r.startTime),
    duration: Math.round(r.duration),
    transfer: r.transferSize,
    decoded: r.decodedBodySize,
  }))

  return {
    ttfb: Math.round(nav.responseStart),
    domContentLoaded: Math.round(nav.domContentLoadedEventEnd),
    load: Math.round(nav.loadEventEnd),
    domInteractive: Math.round(nav.domInteractive),
    fcp: Math.round(paint['first-contentful-paint'] ?? 0),
    lcp: Math.round(lcp),
    cls: Number(cls.toFixed(4)),
    transferSize: nav.transferSize,
    decodedSize: nav.decodedBodySize,
    resources,
  }
})

await browser.close()

const kb = (n) => `${(n / 1024).toFixed(1)} kB`

console.log('=== CORE METRICS ===')
console.log(`TTFB:  ${metrics.ttfb} ms`)
console.log(`FCP:   ${metrics.fcp} ms`)
console.log(`LCP:   ${metrics.lcp} ms`)
console.log(`CLS:   ${metrics.cls}`)
console.log(`DOMContentLoaded: ${metrics.domContentLoaded} ms`)
console.log(`Load: ${metrics.load} ms`)
console.log(`Document transfer: ${kb(metrics.transferSize)} (decoded ${kb(metrics.decodedSize)})`)

console.log('\n=== REQUESTS ===')
for (const r of requests) {
  console.log(`${r.type.padEnd(10)} ${String(r.status).padEnd(4)} ${kb(r.bytes).padStart(9)}  enc=${r.encoding.padEnd(6)} cache=${r.cache.padEnd(12)} ${r.url}`)
}

console.log('\n=== TOTAL ===')
const total = requests.reduce((acc, r) => acc + r.bytes, 0)
console.log(`Requests: ${requests.length} | Total transferred: ${kb(total)}`)
