#!/usr/bin/env node
/**
 * Push every URL from the live sitemap to IndexNow (Bing, Yandex, Seznam, Naver).
 *
 * Usage:
 *   node scripts/submit-indexnow.mjs                      # uses https://captiveau.id
 *   node scripts/submit-indexnow.mjs https://staging...   # other host
 *   node scripts/submit-indexnow.mjs --dry-run            # print, don't submit
 *
 * Google has no equivalent endpoint — normal pages can't be "request indexed"
 * via API. For Google we rely on sitemap + lastmod + internal links, plus the
 * manual "Minta pengindeksan" button for high-priority URLs.
 */
import fs from 'node:fs'
import path from 'node:path'

const ENDPOINT = 'https://api.indexnow.org/indexnow'
const BATCH = 200

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const base = (args.find((a) => !a.startsWith('--')) || 'https://captiveau.id').replace(/\/$/, '')

/** The key file in public/ is named `<key>.txt` — that is the whole contract. */
function readKey() {
  const dir = path.join(process.cwd(), 'public')
  const match = fs
    .readdirSync(dir)
    .find((f) => /^[a-f0-9]{8,128}\.txt$/i.test(f))
  if (!match) throw new Error('No IndexNow key file found in public/ (<key>.txt)')
  return { key: match.replace(/\.txt$/, ''), keyLocation: `${base}/${match}` }
}

async function main() {
  const { key, keyLocation } = readKey()

  const res = await fetch(`${base}/sitemap.xml`)
  if (!res.ok) throw new Error(`sitemap fetch failed: ${res.status}`)
  const xml = await res.text()

  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  console.log(`sitemap: ${urls.length} URL dari ${base}`)

  if (dryRun) {
    console.log('dry-run, tidak ada yang dikirim:')
    urls.forEach((u) => console.log('  ' + u))
    return
  }

  let submitted = 0
  for (let i = 0; i < urls.length; i += BATCH) {
    const urlList = urls.slice(i, i + BATCH)
    const r = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(base).host, key, keyLocation, urlList }),
    })
    submitted += urlList.length
    // IndexNow returns 200 for accepted, 202 for "received, pending", 4xx on
    // a bad key/payload. 422 = URLs rejected (usually not on this host).
    console.log(`  batch ${i / BATCH + 1}: HTTP ${r.status}`)
    if (!r.ok && r.status !== 202) {
      throw new Error(`IndexNow rejected the batch (HTTP ${r.status})`)
    }
  }
  console.log(`✓ ${submitted} URL dikirim ke IndexNow`)
}

main().catch((err) => {
  console.error('✗', err.message)
  process.exit(1)
})
