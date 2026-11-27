import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  DatabaseBackup,
  Gauge,
  Headphones,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { AnimatedHeading } from '@/components/frontend/animated-heading'
import { ConsultCta, type CalSettings } from '@/components/frontend/consult-cta'
import { PricingSection } from '@/components/pricing-section'
import { JsonLd } from '@/components/frontend/jsonld'
import { CtaButton } from '@/components/frontend/cta-button'
import type { CmsPageCta } from '@/lib/cms-data'
import { resolveIcon } from '@/lib/icons'
import { getSiteUrl } from '@/lib/seo'
import { PRICING_META } from '@/lib/provider-pricing'
import type { ServiceItem } from '@/lib/content'

const infraGuarantees = [
  { icon: Gauge, title: 'Uptime 99.9%', desc: 'Monitoring 24/7 dengan notifikasi dini dan respons cepat.' },
  { icon: DatabaseBackup, title: 'Backup Rutin', desc: 'Backup terjadwal + restore cepat jika ada kendala.' },
  { icon: ShieldCheck, title: 'Keamanan', desc: 'Patch, sertifikat TLS, dan proteksi aktif.' },
  { icon: Headphones, title: 'Support Prioritas', desc: 'Tim teknis siap membantu kapan pun dibutuhkan.' },
]

const fallbackSteps = [
  { n: '01', title: 'Konsultasi gratis', desc: 'Ceritakan kebutuhan — kami sesuaikan paket & biaya.' },
  { n: '02', title: 'Setup & migrasi', desc: 'Kami pasang, setel, dan pindahkan data tanpa downtime.' },
  { n: '03', title: 'Kelola & pantau', desc: 'Bulanan aktif: pantau, update, dan support berkelanjutan.' },
]

/** Workspace/email services are provisioned on a vendor tenant (Google/Microsoft). */
function workspaceProvider(service: ServiceItem) {
  const tech = service.technologies.find((t) => /google|microsoft/i.test(t))
  if (tech) return { label: tech, short: /google/i.test(tech) ? 'Google' : 'Microsoft' }
  const bySlug = /google/i.test(service.slug) ? 'Google' : /microsoft|365/i.test(service.slug) ? 'Microsoft' : null
  return bySlug ? { label: bySlug === 'Google' ? 'Google Workspace' : 'Microsoft 365', short: bySlug } : null
}

/** Pull the first numeric amount out of a CMS price string ("Rp 141.000"). */
function numericPrice(price: string) {
  const digits = price.replace(/[^\d]/g, '')
  return digits ? Number(digits) : undefined
}

/**
 * Managed / subscription service detail — SaaS-style layout, intentionally
 * different from project services (no portfolio, cover, build process).
 *
 * Two flavours: `infra` (website & server operations) and vendor-provisioned
 * `workspace` accounts (Google Workspace / Microsoft 365).
 */
export default async function ManagedServiceDetail({
  service,
  cal,
  cta,
  otherServices = [],
}: {
  service: ServiceItem
  cal?: CalSettings | null
  cta?: CmsPageCta | null
  otherServices?: ServiceItem[]
}) {
  const provider = workspaceProvider(service)
  const isWorkspace = Boolean(provider)

  const guarantees = isWorkspace
    ? [
        { icon: ShieldCheck, title: `Lisensi resmi ${provider!.short}`, desc: 'Akun dibuat di tenant resmi atas nama bisnis Anda, bukan akun berbagi.' },
        { icon: DatabaseBackup, title: 'Migrasi aman', desc: 'Email, kalender, dan file lama dipindah tanpa kehilangan data.' },
        { icon: Headphones, title: 'Dikelola kami', desc: 'Tambah/kurangi user, reset akses, dan urusan admin kami tangani.' },
        { icon: Gauge, title: 'SLA 99,9%', desc: `Uptime mengikuti SLA resmi ${provider!.label}, plus support Captiveau.` },
      ]
    : infraGuarantees

  const steps = service.process.length
    ? service.process.map((p) => ({ n: p.step, title: p.title, desc: p.description, icon: p.icon }))
    : fallbackSteps.map((s) => ({ ...s, icon: undefined as string | undefined }))

  const pricingPlans = [
    { name: service.pricing.basic.name, info: service.pricing.basic.description, price: service.pricing.basic.price, features: service.pricing.basic.features, btn: { text: service.pricing.basic.ctaText || 'Pilih Paket', href: '/contact' } },
    { name: service.pricing.best.name, info: service.pricing.best.description, price: service.pricing.best.price, features: service.pricing.best.features, btn: { text: service.pricing.best.ctaText || 'Pilih Paket', href: '/contact' }, highlighted: true },
    { name: service.pricing.enterprise.name, info: service.pricing.enterprise.description, price: service.pricing.enterprise.price, features: service.pricing.enterprise.features, btn: { text: service.pricing.enterprise.ctaText || 'Hubungi Kami', href: '/contact' } },
  ]

  const offers = pricingPlans
    .map((plan) => ({ plan, price: numericPrice(plan.price) }))
    .filter((entry): entry is { plan: (typeof pricingPlans)[number]; price: number } => Boolean(entry.price))

  const priceCapturedAt = new Date(PRICING_META.scrapedAt).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.description,
          serviceType: isWorkspace ? 'Email & collaboration workspace' : 'Managed IT service',
          provider: { '@type': 'Organization', name: 'Captiveau', url: await getSiteUrl() },
          areaServed: { '@type': 'Country', name: 'Indonesia' },
          ...(offers.length
            ? {
                offers: {
                  '@type': 'AggregateOffer',
                  priceCurrency: 'IDR',
                  lowPrice: Math.min(...offers.map((o) => o.price)),
                  highPrice: Math.max(...offers.map((o) => o.price)),
                  offerCount: offers.length,
                  availability: 'https://schema.org/InStock',
                },
              }
            : {}),
        }}
      />

      {/* Hero */}
      <section className="border-b border-border bg-background pb-14 pt-12 sm:pb-16 sm:pt-14">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-5 px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="group inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowUpRight className="size-3.5 rotate-180 transition-transform group-hover:translate-x-1" />
            Back to services
          </Link>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-secondary">
            {isWorkspace ? 'Akun & Workspace · Per User / Bulan' : 'Managed Service · Per Bulan'}
          </p>
          <div className="flex items-center gap-4">
            <AnimatedHeading
              as="h1"
              className="max-w-3xl text-balance font-medium text-4xl tracking-[-0.04em] md:text-5xl"
              text={service.title}
            />
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            {service.description}
          </p>
          {service.highlights.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {service.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-full border border-border bg-muted/40 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
                >
                  {h}
                </span>
              ))}
            </div>
          )}
          <div className="mt-1 flex flex-wrap gap-3">
            <ConsultCta label="Konsultasi gratis" cal={cal} />
            <a
              href="#paket"
              className="inline-flex items-center gap-1.5 border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted/40 active:scale-[0.98]"
            >
              Lihat paket
            </a>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section id="paket" className="bg-background py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border-b border-border pb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Paket sudah termasuk
            </p>
            <AnimatedHeading
              className="mt-3 text-balance font-medium text-2xl tracking-tight md:text-3xl"
              highlightWords={['termasuk']}
              text={`Semua yang sudah termasuk`}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((b, i) => {
              const Icon = resolveIcon(b.icon, Sparkles)
              return (
                <div key={b.title} className="flex h-full flex-col gap-3 border border-border bg-background p-6">
                  <span className="flex size-9 items-center justify-center border border-border bg-muted/40 text-foreground/80">
                    <Icon className="size-4" strokeWidth={1.7} />
                  </span>
                  <h3 className="font-medium tracking-[-0.02em] text-foreground">{b.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{b.description}</p>
                  <span className="mt-auto pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
                    0{i + 1}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing (per month) */}
      <section className="border-y border-border bg-muted/30 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <PricingSection
            plans={pricingPlans}
            title={`Paket ${service.title}`}
            description={
              isWorkspace
                ? 'Harga per user/bulan dalam Rupiah — tanpa markup, sesuai harga resmi vendor. Aktivasi, migrasi, dan pengelolaan Captiveau sudah termasuk.'
                : 'Harga berlangganan bulanan — transparan, tanpa biaya tersembunyi.'
            }
          />
          {isWorkspace && (
            <p className="mx-auto mt-6 max-w-3xl text-center font-mono text-[11px] leading-relaxed text-muted-foreground">
              Harga resmi {provider!.label}: USD per user/bulan dengan komitmen tahunan, dikonversi
              memakai kurs Rp {PRICING_META.usdIdrRate.toLocaleString('id-ID')}/USD (dicek {priceCapturedAt}).{' '}
              {PRICING_META.handlingRate > 0
                ? `Harga di atas sudah termasuk biaya aktivasi, migrasi & pengelolaan Captiveau (${Math.round(PRICING_META.handlingRate * 100)}%) dan belum termasuk PPN.`
                : 'Kami tidak menambahkan markup — Anda membayar harga resmi vendor. Aktivasi, setup DNS, migrasi & pengelolaan admin sudah termasuk. Harga belum termasuk PPN.'}
              {' '}Harga dapat berubah mengikuti kurs &amp; kebijakan vendor.
            </p>
          )}
        </div>
      </section>

      {/* SLA guarantees */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border-b border-border pb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {isWorkspace ? 'Yang Anda dapatkan' : 'Jaminan layanan'}
            </p>
            <AnimatedHeading
              className="mt-3 text-balance font-medium text-2xl tracking-tight md:text-3xl"
              text={isWorkspace ? 'Resmi, aman, dan terkelola' : 'SLA yang kami pegang'}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {guarantees.map((g) => (
              <div key={g.title} className="flex h-full flex-col gap-3 border border-border bg-background p-6">
                <g.icon className="size-5 text-primary" />
                <h3 className="font-medium tracking-[-0.02em] text-foreground">{g.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to start */}
      <section className="border-t border-border bg-background py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border-b border-border pb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {isWorkspace ? 'Cara aktivasi' : 'Cara mulai'}
            </p>
            <AnimatedHeading
              className="mt-3 text-balance font-medium text-2xl tracking-tight md:text-3xl"
              text={isWorkspace ? 'Aktif dalam 3 langkah' : 'Mulai dalam 3 langkah'}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = resolveIcon(step.icon, ArrowRight)
              return (
                <div key={step.n + step.title} className="flex flex-col gap-3 border border-border bg-background p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-muted-foreground">{step.n}</span>
                    <Icon className="size-4 text-muted-foreground/70" strokeWidth={1.7} />
                  </div>
                  <h3 className="font-medium tracking-[-0.02em] text-foreground">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                  <Check className="mt-auto size-4 text-primary/70" />
                </div>
              )
            })}
          </div>
          <div className="mt-10 flex justify-center">
            <ConsultCta label="Coba konsultasi gratis" cal={cal} />
          </div>
        </div>
      </section>

      {/* Other managed services — keeps the catalogue linked, no dead ends */}
      {otherServices.length > 0 && (
        <section className="border-t border-border bg-muted/20 py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Layanan lain
                </p>
                <h2 className="mt-3 text-2xl font-medium tracking-[-0.04em] text-foreground">
                  Lengkapi dengan layanan lain
                </h2>
              </div>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                All services
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {otherServices.map((other) => {
                const OtherIcon = resolveIcon(other.icon, Sparkles)
                return (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    className="group flex items-start gap-4 border border-border bg-background p-6 transition-colors hover:bg-muted/40"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center border border-border bg-muted/50 text-foreground/80">
                      <OtherIcon className="size-5" strokeWidth={1.7} />
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        {other.tagline}
                      </span>
                      <span className="font-medium tracking-[-0.02em] text-foreground group-hover:text-primary">
                        {other.title}
                      </span>
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {other.description}
                      </span>
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA — managed via the `page-ctas` CMS global (serviceDetail) */}
      {cta?.enabled && (
        <section className="border-t border-border bg-primary px-4 py-16 md:px-6 sm:py-20">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-5 text-center">
            <AnimatedHeading
              as="h2"
              className="max-w-2xl text-balance font-medium text-3xl tracking-[-0.04em] text-white md:text-4xl"
              text={cta.title || `Mau mulai ${service.title}?`}
            />
            {cta.subtitle && <p className="max-w-xl text-pretty text-white/85">{cta.subtitle}</p>}
            <div className="mt-1">
              {cta.primary.useCal ? (
                <ConsultCta
                  label={cta.primary.label}
                  cal={cal}
                  className="bg-white text-foreground hover:bg-background"
                />
              ) : (
                <CtaButton href={cta.primary.href} size="lg" variant="white">
                  {cta.primary.label}
                </CtaButton>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
