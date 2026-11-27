/**
 * Managed (per-month) services — single source of truth for seeding and for
 * `apply-managed-services.ts` (the script that syncs the live CMS).
 *
 * `type` drives the layout/copy of the managed service page:
 *   - `infra`     → website & server operations (uptime, backup, patching)
 *   - `workspace` → vendor-provisioned email/workspace accounts (Google, Microsoft)
 */
import {
  googleWorkspace,
  microsoft365,
  sellIdr,
  usdLabel,
  officialIdr,
  PRICING_META,
  type ProviderCatalog,
  type ProviderPlan,
  type ProviderPlanKey,
} from './provider-pricing'

export type ManagedServiceType = 'infra' | 'workspace'

type Benefit = { title: string; description: string; icon: string }
type Step = { title: string; description: string; icon: string }
export type PlanData = { name: string; price: string; description: string; features: string[]; ctaText: string }

/** Normalise a plan before handing it to Payload (defensive shallow copy). */
export const providerPlanToCmsPlan = (plan: PlanData): PlanData => ({
  ...plan,
  features: [...plan.features],
})

export type ManagedServiceSeed = {
  title: string
  slug: string
  subtitle: string
  description: string
  icon: string
  type: ManagedServiceType
  benefits: Benefit[]
  steps: Step[]
  highlights: string[]
  technologies: string[]
  /** Vendor pricing provenance — rendered as a note on the detail page */
  officialPricing?: {
    provider: string
    sourceUrl: string
    scrapedAt: string
    usdIdrRate: number
    rateSource: string
  }
  pricing: { basic: PlanData; bestDeal: PlanData; enterprise: PlanData }
}

/** Map a scraped vendor plan onto the CMS pricing-plan shape. */
function fromProvider(plan: ProviderPlan): PlanData {
  const hasMarkup = PRICING_META.handlingRate > 0
  return {
    name: plan.name,
    price: sellIdr(plan.usdAnnual),
    // No markup → the IDR price *is* the vendor price, so don't repeat it.
    description: `per user/bln · resmi ${usdLabel(plan.usdAnnual)}${
      hasMarkup ? ` (${officialIdr(plan.usdAnnual)})` : ''
    }`,
    features: plan.features,
    ctaText: plan.ctaText,
  }
}

function providerPricing(catalog: ProviderCatalog, plans: ProviderPlan[]) {
  const plan = (key: ProviderPlanKey) => {
    const found = plans.find((p) => p.key === key)
    if (!found) throw new Error(`${catalog.officialPriceLabel}: missing plan "${key}"`)
    return fromProvider(found)
  }
  return {
    basic: plan('basic'),
    bestDeal: plan('bestDeal'),
    enterprise: plan('enterprise'),
  }
}

const officialProvenance = (catalog: ProviderCatalog) => ({
  provider: catalog.officialPriceLabel,
  sourceUrl: catalog.sourceUrl,
  scrapedAt: PRICING_META.scrapedAt,
  usdIdrRate: PRICING_META.usdIdrRate,
  rateSource: PRICING_META.usdIdrRateSource,
})

export const managedServices: ManagedServiceSeed[] = [
  {
    title: 'Web & Infra Management',
    slug: 'web-infra-management',
    subtitle: 'Maintenance & monitoring website + server',
    description:
      'Aman, cepat, dan selalu update — kami urus website & infrastruktur kamu secara berkelanjutan dengan SLA jelas.',
    icon: 'shield',
    type: 'infra',
    benefits: [
      { title: 'Uptime 99.9%', description: 'Monitoring 24/7, notifikasi dini.', icon: 'gauge' },
      { title: 'Update & Patch', description: 'Framework & keamanan selalu terbaru.', icon: 'shield' },
      { title: 'SEO & Performa', description: 'Core Web Vitals dipantau.', icon: 'line-chart' },
      { title: 'Support Prioritas', description: 'Tim teknis siap bantu.', icon: 'users' },
    ],
    steps: [
      { title: 'Audit & onboarding', description: 'Kami petakan stack, akses, dan risiko.', icon: 'search' },
      { title: 'Setup monitoring', description: 'Uptime, error, dan performa terpantau 24/7.', icon: 'gauge' },
      { title: 'Kelola & lapor', description: 'Update rutin + laporan bulanan yang jelas.', icon: 'clipboard-list' },
    ],
    highlights: ['SLA jelas', 'Monitoring 24/7', 'Laporan bulanan'],
    technologies: ['Cloudflare', 'Next.js', 'Uptime Monitoring'],
    pricing: {
      basic: {
        name: 'Starter',
        price: 'Mulai Rp 499rb/bulan',
        description: 'Website company profile & landing page',
        features: ['Monitoring uptime 24/7', 'Update core & plugin', 'Backup harian 7 hari', 'Patch keamanan', 'Support email'],
        ctaText: 'Pilih Starter',
      },
      bestDeal: {
        name: 'Standard',
        price: 'Mulai Rp 999rb/bulan',
        description: 'Website + server produksi',
        features: ['Semua fitur Starter', 'Backup harian 30 hari', 'Optimasi performa bulanan', 'Update konten ringan', 'Support WhatsApp prioritas'],
        ctaText: 'Pilih Standard',
      },
      enterprise: {
        name: 'Enterprise',
        price: 'Hubungi Kami',
        description: 'Multi-aplikasi & infrastruktur kustom',
        features: ['Semua fitur Standard', 'Server/cloud terkelola', 'SLA 99.9% tertulis', 'Incident response < 1 jam', 'Dedicated engineer'],
        ctaText: 'Hubungi Kami',
      },
    },
  },
  {
    title: 'Google Workspace',
    slug: 'google-workspace',
    subtitle: 'Email bisnis & kolaborasi Google',
    description:
      'Akun email profesional @domain-anda dengan Gmail, Drive, Meet, Docs, dan Gemini — aktivasi, migrasi, dan pengelolaan oleh Captiveau.',
    icon: 'mail',
    type: 'workspace',
    benefits: [
      { title: 'Email @Domain', description: 'Gmail bisnis di domain Anda, bebas iklan, anti-phishing.', icon: 'mail' },
      { title: 'Kolaborasi', description: 'Drive, Docs, Meet, Chat, dan Kalender dalam satu ekosistem.', icon: 'users' },
      { title: 'Gemini AI', description: 'Asisten AI di Gmail, Docs, dan Meet mulai paket Starter.', icon: 'sparkles' },
      { title: 'Admin & Keamanan', description: 'Admin console, 2FA, dan kebijakan perangkat — kami kelola.', icon: 'shield' },
    ],
    steps: [
      { title: 'Aktivasi & verifikasi domain', description: 'Kami siapkan tenant, DNS (SPF/DKIM/DMARC), dan akun pengguna.', icon: 'check-circle' },
      { title: 'Migrasi data', description: 'Email, kalender, dan Drive lama dipindah tanpa kehilangan data.', icon: 'layers' },
      { title: 'Pengelolaan bulanan', description: 'Tambah/kurangi user, audit keamanan, dan support admin.', icon: 'gauge' },
    ],
    highlights: ['Resmi Google', 'Migrasi gratis', 'Penyimpanan hingga 5 TB'],
    technologies: ['Google Workspace', 'Gmail', 'Google Drive', 'Google Meet'],
    officialPricing: officialProvenance(googleWorkspace),
    pricing: providerPricing(googleWorkspace, googleWorkspace.plans),
  },
  {
    title: 'Microsoft 365',
    slug: 'microsoft-365',
    subtitle: 'Email bisnis Outlook + Office & Teams',
    description:
      'Akun email profesional @domain-anda di Outlook plus Word, Excel, PowerPoint, OneDrive, dan Teams — aktivasi, migrasi, dan pengelolaan oleh Captiveau.',
    icon: 'mail',
    type: 'workspace',
    benefits: [
      { title: 'Email @Domain', description: 'Outlook bisnis di domain Anda, mailbox 100 GB + arsip 50 GB.', icon: 'mail' },
      { title: 'Aplikasi Office', description: 'Word, Excel, PowerPoint, Outlook desktop & mobile (Standard ke atas).', icon: 'layout' },
      { title: 'Teams & OneDrive', description: 'Rapat online dan 1 TB penyimpanan cloud per pengguna.', icon: 'users' },
      { title: 'Keamanan', description: '2FA, anti-phishing, dan manajemen perangkat di Business Premium.', icon: 'shield' },
    ],
    steps: [
      { title: 'Aktivasi tenant & domain', description: 'Kami siapkan Microsoft 365 tenant, DNS, dan akun pengguna.', icon: 'check-circle' },
      { title: 'Migrasi data', description: 'Email, kalender, OneDrive, dan SharePoint dipindah rapi.', icon: 'layers' },
      { title: 'Pengelolaan bulanan', description: 'Lisensi, keamanan, dan support admin dari satu tim.', icon: 'gauge' },
    ],
    highlights: ['Resmi Microsoft', 'Migrasi gratis', 'Mailbox 100 GB'],
    technologies: ['Microsoft 365', 'Outlook', 'Microsoft Teams', 'OneDrive'],
    officialPricing: officialProvenance(microsoft365),
    pricing: providerPricing(microsoft365, microsoft365.plans),
  },
]

/** Order used on /services — keeps managed cards stable across re-seeds. */
export const managedOrderBase = 20
