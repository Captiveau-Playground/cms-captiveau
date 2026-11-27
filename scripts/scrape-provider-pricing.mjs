#!/usr/bin/env node
/**
 * Scrape official list prices for Google Workspace and Microsoft 365.
 *
 *   pnpm add -D playwright && npx playwright install chromium
 *   node scripts/scrape-provider-pricing.mjs           # prints JSON + markdown
 *   node scripts/scrape-provider-pricing.mjs --write    # also rewrites the JSON cache
 *
 * Vendor pages are region-aware and client-rendered, so a headless browser is
 * used instead of plain fetch. Output is *list price in USD per user/month*,
 * excluding tax — exactly what `src/lib/provider-pricing.ts` stores.
 */
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const ID_VIEWPORT = { width: 1440, height: 2400 }
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'

const SOURCES = [
  {
    provider: 'Google Workspace',
    url: 'https://workspace.google.com/pricing?hl=id&gl=ID',
    // PNG-free text extraction: plan name → USD price, taken from the
    // "Tahunan (1-year commitment)" column.
    plans: [
      { name: 'Business Starter', pattern: /Starter[\s\S]{0,400}?\$([\d.,]+)/ },
      { name: 'Business Standard', pattern: /Standard[\s\S]{0,400}?\$([\d.,]+)/ },
      { name: 'Business Plus', pattern: /Plus[\s\S]{0,400}?\$([\d.,]+)/ },
    ],
  },
  {
    provider: 'Microsoft 365',
    url: 'https://www.microsoft.com/id-id/microsoft-365/business/microsoft-365-plans-and-pricing',
    plans: [],
  },
]

const MS_PRODUCT_PAGES = [
  { name: 'Business Basic', slug: 'microsoft-365-business-basic' },
  { name: 'Business Standard', slug: 'microsoft-365-business-standard' },
  { name: 'Business Premium', slug: 'microsoft-365-business-premium' },
]

const toNumber = (raw) => Number(String(raw).replace(/\./g, '').replace(',', '.'))

async function withPage(browser, url, fn) {
  const ctx = await browser.newContext({ locale: 'id-ID', viewport: ID_VIEWPORT, userAgent: UA })
  const page = await ctx.newPage()
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60_000 })
  await page.waitForTimeout(5_000)
  try {
    return await fn(page)
  } finally {
    await ctx.close()
  }
}

const browser = await chromium.launch()
const capturedAt = new Date().toISOString().slice(0, 10)
const result = { capturedAt, providers: {} }

// ── Google Workspace ──
await withPage(browser, SOURCES[0].url, async (page) => {
  const text = await page.evaluate(() => document.body.innerText)
  const plans = {}
  for (const { name, pattern } of SOURCES[0].plans) {
    const match = text.match(pattern)
    if (match) plans[name] = { usdAnnual: toNumber(match[1]) }
  }
  result.providers['Google Workspace'] = { url: SOURCES[0].url, plans }
})

// ── Microsoft 365 (one product page per plan: annual + monthly price) ──
const msPlans = {}
for (const product of MS_PRODUCT_PAGES) {
  const url = `https://www.microsoft.com/id-id/microsoft-365/business/${product.slug}`
  await withPage(browser, url, async (page) => {
    const text = await page.evaluate(() => document.body.innerText)
    const annual = text.match(/USD\$([\d.]+)\s*pengguna\/bulan, dibayar tahunan/)
    const monthly = text.match(/USD\$([\d.]+)\s*per pengguna\/bulan dengan langganan bulanan/)
    msPlans[product.name] = {
      usdAnnual: annual ? toNumber(annual[1]) : null,
      usdMonthly: monthly ? toNumber(monthly[1]) : null,
      url,
    }
  })
}
result.providers['Microsoft 365'] = { url: SOURCES[1].url, plans: msPlans }

// ── FX reference rate (IDR) ──
try {
  const res = await fetch('https://open.er-api.com/v6/latest/USD')
  const json = await res.json()
  result.usdIdrRate = json?.rates?.IDR ?? null
  result.usdIdrRateSource = 'open.er-api.com/v6/latest/USD'
} catch {
  result.usdIdrRate = null
}

await browser.close()

const json = JSON.stringify(result, null, 2)
console.log(json)

const md = Object.entries(result.providers)
  .map(([provider, data]) => {
    const rows = Object.entries(data.plans)
      .map(([name, p]) => `| ${name} | ${p.usdAnnual ?? '—'} | ${p.usdMonthly ?? '—'} |`)
      .join('\n')
    return `### ${provider}\n${data.url}\n\n| Plan | USD/user/mo (annual) | USD/user/mo (monthly) |\n| --- | --- | --- |\n${rows}`
  })
  .join('\n\n')
console.log(`\n# Captured ${capturedAt}\n\n${md}\n\nUSD/IDR: ${result.usdIdrRate ?? 'n/a'}`)

if (process.argv.includes('--write')) {
  const out = path.join(process.cwd(), 'scripts', 'provider-pricing.latest.json')
  fs.writeFileSync(out, json)
  console.log(`\n✓ wrote ${path.relative(process.cwd(), out)}`)
}
