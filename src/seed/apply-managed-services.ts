/**
 * Apply managed-services changes to the CMS without re-seeding everything.
 *
 *   npx payload run src/seed/apply-managed-services.ts
 *
 * Local (default) → wrangler local D1 (`.wrangler/state`).
 * Remote          → `CLOUDFLARE_ENV=production NODE_ENV=production …`, but the
 *                   D1 binding must be marked `"remote": true` in wrangler.jsonc
 *                   first — otherwise wrangler silently uses the local D1 file.
 *                   See docs/provider-pricing.md for the exact steps.
 *
 * What it does:
 *   • removes the retired "Mail Server" service (+ 301 to Google Workspace)
 *   • upserts Web & Infra Management / Google Workspace / Microsoft 365
 *     with prices scraped from the official vendor pages
 */
import { getPayload } from 'payload'
import config from '@payload-config'
import { syncManagedServices } from './sync-managed-services'
import { PRICING_META } from '../lib/provider-pricing'

async function main() {
  const payload = await getPayload({ config })
  console.log(`Pricing captured: ${PRICING_META.scrapedAt} · kurs Rp ${PRICING_META.usdIdrRate}/USD`)

  const result = await syncManagedServices(payload)

  if (result.removed.length) console.log(`✓ removed: ${result.removed.join(', ')}`)
  if (result.redirects.length) console.log(`✓ redirects: ${result.redirects.join(', ')}`)
  if (result.created.length) console.log(`✓ created: ${result.created.join(', ')}`)
  if (result.updated.length) console.log(`✓ updated: ${result.updated.join(', ')}`)
  if (!result.created.length && !result.updated.length && !result.removed.length) {
    console.log('Nothing to do — managed services already in sync.')
  }
}

await main().catch((err) => {
  console.error('Sync failed:', err)
  process.exit(1)
})
