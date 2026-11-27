/**
 * Official provider pricing — Google Workspace & Microsoft 365.
 *
 * Values below were scraped from the vendors' own pricing pages
 * (`node scripts/scrape-provider-pricing.mjs` reproduces the capture).
 * Prices are list prices per user / month in USD, excluding tax.
 *
 * Snapshot 2026-11-15
 * ---------------+---------------------------+
 * Google Workspace | annual (1 yr) | monthly   |   source: workspace.google.com/pricing
 *   Business Starter |  $7.00      |  $8.40    |
 *   Business Standard|  $14.00     |  $16.80   |
 *   Business Plus    |  $22.00     |  $26.40   |
 *   Enterprise       |  contact sales        |
 *   (new-customer promo, not used here: Starter $4.20 / Standard $9.80 for 12 mo.)
 *
 * Microsoft 365    | annual (1 yr) | monthly   |   source: microsoft.com/id-id/microsoft-365/business
 *   Business Basic    |  $3.50      |  $4.20    |
 *   Business Standard |  $11.20     |  $13.44   |
 *   Business Premium  |  $22.00     |  $26.40   |
 *   (also on the official page: no-Teams Basic $2.70; Copilot bundles $23.50 / $32.00;
 *    Copilot Business add-on $18.00 — not used, we quote the core plans above.)
 *
 * Update flow: re-run the scraper, paste the new USD list prices here, bump
 * `scrapedAt` + `usdIdrRate`, then run
 * `npx payload run src/seed/apply-managed-services.ts` to push to the CMS.
 * Long-form notes: docs/provider-pricing.md (git-ignored folder, local reference).
 */

export const PRICING_META = {
  /** ISO date of the last official capture */
  scrapedAt: '2026-11-15',
  /** Reference FX rate used to display IDR (source: open.er-api.com) */
  usdIdrRate: 18_229.36,
  usdIdrRateSource: 'open.er-api.com/v6/latest/USD',
  /**
   * Markup on top of the vendor list price. Kept at 0: we charge the official
   * vendor price (pass-through) — activation, domain/DNS setup, migration and
   * admin console management are included in the service, not billed on top.
   */
  handlingRate: 0,
} as const

export type ProviderPlanKey = 'basic' | 'bestDeal' | 'enterprise'

export type ProviderPlan = {
  key: ProviderPlanKey
  name: string
  /** USD per user / month — annual (1-year) commitment */
  usdAnnual: number
  /** USD per user / month — monthly / flexible billing */
  usdMonthly?: number
  features: string[]
  ctaText: string
}

export type ProviderCatalog = {
  provider: 'Google' | 'Microsoft'
  /** Human label for the vendor list price source */
  officialPriceLabel: string
  sourceUrl: string
  plans: ProviderPlan[]
}

/** Round a Rupiah amount up to the nearest thousand — no odd cents on cards. */
const roundIdr = (value: number) => Math.ceil(value / 1_000) * 1_000

const idr = (value: number) => `Rp ${roundIdr(value).toLocaleString('id-ID')}`

/** Vendor list price converted to IDR (no handling fee). */
export function officialIdr(usd: number) {
  return idr(usd * PRICING_META.usdIdrRate)
}

/** What we charge: vendor list price (+ optional handling), in IDR per user / month. */
export function sellIdr(usd: number) {
  return idr(usd * PRICING_META.usdIdrRate * (1 + PRICING_META.handlingRate))
}

export function usdLabel(usd: number) {
  return `USD $${usd.toFixed(2)}`
}

export const googleWorkspace: ProviderCatalog = {
  provider: 'Google',
  officialPriceLabel: 'Google Workspace',
  sourceUrl: 'https://workspace.google.com/pricing',
  plans: [
    {
      key: 'basic',
      name: 'Business Starter',
      usdAnnual: 7,
      usdMonthly: 8.4,
      features: [
        'Email bisnis @domain-anda (Gmail)',
        'Penyimpanan gabungan 30 GB / pengguna',
        'Gemini AI di Gmail + Google Vids',
        'Meet hingga 100 peserta',
        'Hingga 300 pengguna',
        'Setup DNS + migrasi email lama',
        'Dikelola penuh oleh tim Captiveau',
      ],
      ctaText: 'Pilih Business Starter',
    },
    {
      key: 'bestDeal',
      name: 'Business Standard',
      usdAnnual: 14,
      usdMonthly: 16.8,
      features: [
        'Semua fitur Business Starter',
        'Penyimpanan gabungan 2 TB / pengguna',
        'Gemini AI di Gmail, Docs, Meet & Chat',
        'Meet hingga 150 peserta + rekaman',
        'Tanda tangan elektronik & appointment page',
        'Google Workspace Migrate',
        'Dikelola penuh oleh tim Captiveau',
      ],
      ctaText: 'Pilih Business Standard',
    },
    {
      key: 'enterprise',
      name: 'Business Plus',
      usdAnnual: 22,
      usdMonthly: 26.4,
      features: [
        'Semua fitur Business Standard',
        'Penyimpanan gabungan 5 TB / pengguna',
        'Meet hingga 500 peserta + attendance tracking',
        'Google Vault (arsip & eDiscovery)',
        'LDAP aman + endpoint management',
        'Kontrol keamanan lanjutan',
        'Dikelola penuh oleh tim Captiveau',
      ],
      ctaText: 'Pilih Business Plus',
    },
  ],
}

export const microsoft365: ProviderCatalog = {
  provider: 'Microsoft',
  officialPriceLabel: 'Microsoft 365',
  sourceUrl: 'https://www.microsoft.com/id-id/microsoft-365/business/microsoft-365-plans-and-pricing',
  plans: [
    {
      key: 'basic',
      name: 'Business Basic',
      usdAnnual: 3.5,
      usdMonthly: 4.2,
      features: [
        'Email bisnis @domain-anda (Outlook)',
        'Mailbox 100 GB + arsip 50 GB / pengguna',
        'Word, Excel, PowerPoint versi web & mobile',
        'Microsoft Teams (chat, rapat, panggilan)',
        'Penyimpanan cloud 1 TB / pengguna',
        'Setup DNS + migrasi email lama',
        'Dikelola penuh oleh tim Captiveau',
      ],
      ctaText: 'Pilih Business Basic',
    },
    {
      key: 'bestDeal',
      name: 'Business Standard',
      usdAnnual: 11.2,
      usdMonthly: 13.44,
      features: [
        'Semua fitur Business Basic',
        'Word, Excel, PowerPoint, Outlook versi desktop',
        'Hingga 5 PC/Mac + 5 tablet + 5 ponsel per pengguna',
        'Webinar & rapat Teams hingga 1.000 peserta',
        '10+ aplikasi bisnis (Loop, Clipchamp, Bookings, Planner, Forms)',
        'Microsoft 365 Copilot tersedia sebagai add-on',
        'Dikelola penuh oleh tim Captiveau',
      ],
      ctaText: 'Pilih Business Standard',
    },
    {
      key: 'enterprise',
      name: 'Business Premium',
      usdAnnual: 22,
      usdMonthly: 26.4,
      features: [
        'Semua fitur Business Standard',
        'Microsoft Defender for Business (anti-phishing & ransomware)',
        'Manajemen perangkat & kebijakan akses (Intune)',
        'Perlindungan informasi & klasifikasi data sensitif',
        'Penghapusan data jarak jauh (remote wipe)',
        'Dukungan prioritas 24/7',
        'Dikelola penuh oleh tim Captiveau',
      ],
      ctaText: 'Pilih Business Premium',
    },
  ],
}
