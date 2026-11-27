import { PageHero } from '@/components/frontend/page-hero'
import { Section } from '@/components/frontend/section'
import { CtaButton } from '@/components/frontend/cta-button'
import { TextRevealBlock } from '@/components/sora-ui/texts/text-reveal-block'
import CountUp from '@/components/frontend/count-up'
import PortfolioIndex from '@/components/frontend/portfolio-index'
import { getCmsProjects, getCmsPageCta } from '@/lib/cms-data'
import type { Metadata } from 'next'
import { buildMetadata, getSiteUrl } from '@/lib/seo'
import { JsonLd } from '@/components/frontend/jsonld'

const stats = [
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 30, suffix: '+', label: 'Trusted Clients' },
  { value: 4.9, suffix: '', decimals: 1, label: 'Client Rating' },
  { value: 35, suffix: '%', label: 'Avg. Improvement' },
]

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
  title: 'Portofolio — Karya & Studi Kasus',
  description:
    'Lihat karya dan studi kasus proyek digital yang telah kami kerjakan — dari company profile, e-commerce, hingga aplikasi mobile.',
  path: '/portfolio',
  keywords: ['portofolio software house','jasa pembuatan website portofolio','studi kasus website company profile','hasil karya web development indonesia'],
})
}

export default async function PortfolioPage() {
  const [projects, cta, siteUrl] = await Promise.all([
    getCmsProjects(),
    getCmsPageCta('portfolio'),
    getSiteUrl(),
  ])
  const portfolioUrl = `${siteUrl}/portfolio`

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': portfolioUrl,
          url: portfolioUrl,
          name: 'Portofolio Captiveau — Karya & Studi Kasus',
          inLanguage: 'id-ID',
          isPartOf: { '@type': 'WebSite', name: 'Captiveau', url: siteUrl },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: projects.length,
            itemListElement: projects.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'CreativeWork',
                name: p.title,
                description: p.description,
                url: `${portfolioUrl}/${p.slug}`,
              },
            })),
          },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: siteUrl },
            { '@type': 'ListItem', position: 2, name: 'Portofolio', item: portfolioUrl },
          ],
        }}
      />
      <PageHero
        eyebrow="Portfolio"
        title="Work that ships, stories that stay"
        description="Setiap proyek adalah bukti komitmen kami pada kualitas. Jelajahi studi kasus — dari riset, desain, hingga peluncuran."
      />

      {/* Featured + editorial rows */}
      <Section className="py-12 sm:py-16">
        <PortfolioIndex projects={projects} />
      </Section>

      {/* Stats */}
      <Section muted className="py-16 sm:py-24">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col gap-1 rounded-none border border-border bg-card p-6 text-center"
            >
              <p className="text-2xl font-medium tracking-[-0.04em] text-primary sm:text-3xl">
                <CountUp value={s.value} suffix={s.suffix} decimals={s.decimals} />
              </p>
              <p className="text-xs text-muted-foreground sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA — managed dynamically via the `page-ctas` CMS global */}
      {cta.enabled && (
        <Section className="py-16 sm:py-24">
          <div className="relative overflow-hidden rounded-none bg-primary px-6 py-16 text-center sm:px-12">
            <div className="relative z-10 flex flex-col items-center gap-5">
              <TextRevealBlock blockColor="hsl(var(--primary))" animateOnScroll direction="left">
                <h2 className="max-w-2xl text-3xl font-medium tracking-[-0.04em] text-white sm:text-4xl">
                  {cta.title}
                </h2>
              </TextRevealBlock>
              {cta.subtitle && (
                <p className="max-w-md text-base leading-relaxed text-white/85">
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