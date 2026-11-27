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

const ENDPOINTS = [
  { name: 'api.indexnow.org (Bing/Yandex/Seznam/Naver)', url: 'https://api.indexnow.org/indexnow' },
  { name: 'bing.com', url: 'https://www.bing.com/indexnow' },
  { name: 'yandex.com', url: 'https://yandex.com/indexnow' },
]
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
  const summary = []

  for (const { name, url } of ENDPOINTS) {
    let ok = 0
    let lastStatus = 0
    let note = ''

    for (let i = 0; i < urls.length; i += BATCH) {
      const urlList = urls.slice(i, i + BATCH)
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host: new URL(base).host, key, keyLocation, urlList }),
      })
      lastStatus = r.status
      // 200 = accepted, 202 = accepted pending key validation.
      if (r.ok || r.status === 202) {
        ok += urlList.length
      } else {
        const text = await r.text().catch(() => '')
        if (r.status === 403) {
          note = 'site belum terverifikasi di Bing Webmaster Tools'
        } else if (r.status === 422) {
          note = 'URL tidak cocok dengan host'
        } else {
          note = text.slice(0, 120) || 'ditolak'
        }
        break
      }
    }

    submitted += ok
    summary.push({ name, ok, lastStatus, note })

    if (ok > 0) {
      console.log(`✓ ${name}: ${ok} URL diterima (HTTP ${lastStatus})`)
    } else {
      console.log(`✗ ${name}: HTTP ${lastStatus} — ${note}`)
    }
  }

  if (submitted === 0) {
    throw new Error(
      'Semua endpoint menolak. Kalau key file sudah live (cek /<key>.txt), daftarkan situs di Bing Webmaster Tools lalu ulangi.',
    )
  }
  console.log(`\n✓ ${submitted} pengiriman diterima`)
}

main().catch((err) => {
  console.error('✗', err.message)
  process.exit(1)
})
