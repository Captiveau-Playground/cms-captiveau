import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '@/components/frontend/page-hero'
import { Section, SectionHeader } from '@/components/frontend/section'
import { CtaButton } from '@/components/frontend/cta-button'
import { TextRevealBlock } from '@/components/sora-ui/texts/text-reveal-block'
import { TiltCard } from '@/components/sora-ui/effects/tilt-card'
import { Reveal } from '@/components/frontend/reveal'
import { resolveIcon } from '@/lib/icons'
import { AppWindowMac, ClipboardList } from 'lucide-react'
import { getCmsServices, getCmsSiteSettings, getCmsPageCta } from '@/lib/cms-data'
import { process } from '@/lib/content'
import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import IntegrationScatter from '@/components/frontend/integration-scatter'
import HowItWorks from '@/components/frontend/how-it-works'
import { AnimatedHeading } from '@/components/frontend/animated-heading'

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
  title: 'Layanan — Jasa Pembuatan Website & Aplikasi',
  description:
    'Dari landing page hingga platform kompleks — kami memberikan solusi teknologi yang tepat untuk setiap tahap pertumbuhan bisnis Anda.',
  path: '/services',
  keywords: [
    'jasa pembuatan website',
    'jasa pembuatan aplikasi',
    'jasa pembuatan company profile',
    'jasa pembuatan landing page',
    'jasa pembuatan toko online',
    'web development indonesia',
  ],
})
}

export default async function ServicesPage() {
  const [services, settings, cta] = await Promise.all([getCmsServices(), getCmsSiteSettings(), getCmsPageCta('services')])
  const project = services.filter((svc) => svc.category !== 'managed')
  const managed = services.filter((svc) => svc.category === 'managed')
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="End-to-End Digital Solutions"
        description="Dari landing page hingga platform kompleks — kami menghadirkan solusi teknologi yang tepat untuk setiap tahap pertumbuhan bisnis Anda."
      />

      {/* Services grid */}
      <Section className="py-16 sm:py-24">
        <div className="mb-12 flex items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Services
            </p>
            <AnimatedHeading
              className="mt-3 text-balance font-medium text-2xl tracking-tight md:text-4xl"
              text="End-to-End Digital Solutions"
            />
          </div>
          <p className="hidden max-w-xs text-sm text-muted-foreground md:block">
            Dari landing page hingga platform kompleks — teknologi yang tepat
            untuk setiap tahap bisnis.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {project.map((service, i) => {
            const Icon = resolveIcon(service.icon, AppWindowMac)
            return (
              <Reveal key={service.slug} delay={(i % 3) * 0.08} className="h-full">
                <TiltCard
                  rotationFactor={2.5}
                  className="group h-full overflow-hidden rounded-none border border-border bg-card transition-all duration-300 hover:shadow-lg hover:shadow-black/5 hover:border-primary/30"
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className="flex h-full flex-col"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img loading="lazy" decoding="async"
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                      <span className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-none bg-background/90 backdrop-blur-sm">
                        <Icon className="size-5 text-primary" strokeWidth={1.8} />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-medium tracking-[-0.04em] text-foreground">
                        {service.title}
                      </h2>
                      <span className="font-mono text-xs text-muted-foreground/60">
                        {service.index}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {service.tagline}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Selengkapnya
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </Section>

      {/* Managed Services */}
      {managed.length > 0 && (
        <Section className="py-16 sm:py-24">
          <div className="mb-12 flex items-end justify-between gap-4 border-b border-border pb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Managed · Per Bulan
              </p>
              <AnimatedHeading
                className="mt-3 text-balance font-medium text-2xl tracking-tight md:text-4xl"
                highlightWords={['kelola']}
                text="Layanan kelola & ongoing"
              />
            </div>
            <p className="hidden max-w-xs text-sm text-muted-foreground md:block">
              Website, server, dan akun email korporat (Google Workspace atau
              Microsoft 365) — kami urus berkelanjutan dengan SLA jelas.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {managed.map((service) => {
              const price = service.pricing.basic.price
              const perUser = /google|microsoft/i.test(service.technologies.join(' '))
              const priceLabel = price
                ? `${/mulai/i.test(price) ? '' : 'Mulai '}${price}${perUser ? ' /user' : ''}`
                : 'Hubungi Kami'
              return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col border border-border bg-background transition-colors hover:bg-muted/40"
              >
                <div className="flex flex-col gap-3 p-6">
                  <span className="flex size-10 items-center justify-center border border-border bg-muted/50 text-foreground/80">
                    {(() => { const I = resolveIcon(service.icon); return I ? <I className="size-5" /> : null })()}
                  </span>
                  <h3 className="text-lg font-medium tracking-[-0.02em] text-foreground group-hover:text-primary">
                    {service.title}
                  </h3>
                  <p className="text-sm font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {service.tagline}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-border px-6 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  <span className="truncate">{priceLabel}</span>
                  <ArrowUpRight className="size-4 text-muted-foreground/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
              )
            })}
          </div>
        </Section>
      )}

      {/* How it works — @blockus/how-it-works-01 */}
      <HowItWorks
        cal={settings.cal}
        steps={process.map((p) => ({
          n: p.step,
          icon: p.icon,
          title: p.title,
          body: p.desc,
        }))}
        title={
          <>
            How We <span className="text-primary">Work</span>
          </>
        }
        description="Metode yang terbukti dari 50+ proyek. Transparan di setiap tahap."
      />

      {/* Technology & integrations */}
      <Section className="py-16 sm:py-24">
        <IntegrationScatter
          title="Teknologi & integrasi"
          description="Dari Next.js hingga Microsoft Clarity — setiap proyek dibangun dengan stack modern dan fondasi analitik yang terukur."
          items={[
            'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js',
            'PostgreSQL', 'Payload CMS', 'Vercel', 'Cloudflare', 'Figma',
            'ga4', 'gsc', 'clarity',
          ]}
        />
      </Section>

      {/* CTA — managed dynamically via the `page-ctas` CMS global */}
      {cta.enabled && (
        <Section className="py-16 sm:py-24">
          <div className="relative overflow-hidden rounded-none bg-primary px-6 py-16 text-center sm:px-12">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -left-20 -top-20 size-72 rounded-full bg-white/10 blur-3xl" />
            </div>
            <div className="relative z-10 flex flex-col items-center gap-5">
              <TextRevealBlock blockColor="hsl(var(--primary))" animateOnScroll direction="left">
                <h2 className="max-w-2xl text-3xl font-medium tracking-[-0.04em] text-white sm:text-4xl">
                  {cta.title}
                </h2>
              </TextRevealBlock>
              {cta.subtitle && (
                <p className="max-w-md text-base leading-relaxed text-white/80">
                  {cta.subtitle}
                </p>
              )}
              <CtaButton href={cta.primary.href} size="lg" variant="white">
                {cta.primary.label}
              </CtaButton>
            </div>
          </div>
        </Section>
      )}
    </>
  )
}
