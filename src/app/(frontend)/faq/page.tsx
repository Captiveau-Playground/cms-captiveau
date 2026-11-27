import { PageHero } from '@/components/frontend/page-hero'
import { Section } from '@/components/frontend/section'
import { CtaButton } from '@/components/frontend/cta-button'
import { RevealHeading } from '@/components/frontend/section'
import { Accordion } from '@/components/sora-ui/disclosure/accordion'
import { getCmsFaqs, getCmsPageCta } from '@/lib/cms-data'
import type { Metadata } from 'next'
import { buildMetadata, getSiteUrl } from '@/lib/seo'
import { AnimatedHeading } from '@/components/frontend/animated-heading'
import { JsonLd } from '@/components/frontend/jsonld'

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
  title: 'Pertanyaan Umum (FAQ)',
  description:
    'Temukan jawaban tentang layanan, proses, dan harga di Captiveau. Tidak menemukan jawaban? Hubungi tim kami secara langsung.',
  path: '/faq',
  keywords: ['faq software house', 'pertanyaan umum', 'harga pembuatan website'],
})
}

export default async function FaqPage() {
  const [{ faqs }, cta, siteUrl] = await Promise.all([
    getCmsFaqs(),
    getCmsPageCta('faq'),
    getSiteUrl(),
  ])

  // FAQPage + BreadcrumbList: the two structures answer engines (featured
  // snippets, People Also Ask, voice) and AI engines actually consume.
  const answered = faqs.filter((f) => f.title && f.content)

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${siteUrl}/faq#faq`,
          url: `${siteUrl}/faq`,
          inLanguage: 'id-ID',
          mainEntity: answered.map((f) => ({
            '@type': 'Question',
            name: f.title,
            acceptedAnswer: { '@type': 'Answer', text: f.content },
          })),
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: siteUrl },
            { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${siteUrl}/faq` },
          ],
        }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Temukan jawaban tentang Captiveau dan layanan kami. Jika belum menemukannya, hubungi kami langsung."
      />

      <Section className="py-16 sm:py-24">
        <div className="mx-auto mb-10 flex items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              FAQ
            </p>
            <AnimatedHeading
              className="mt-3 text-balance font-medium text-2xl tracking-tight md:text-3xl"
              highlightWords={['questions']}
              text="Frequently asked questions"
            />
          </div>
        </div>
        <div className="mx-auto max-w-7xl">
          <Accordion
            className="flex flex-col divide-y divide-border/70 rounded-none border border-border bg-card"
            items={faqs.map((f) => ({
              title: f.title,
              content: f.content,
            }))}
            iconMode="rotate"
            iconRotation={135}
          />
        </div>

        {cta.enabled && (
          <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center gap-5 rounded-none border border-border bg-card px-6 py-12 text-center">
            <RevealHeading className="text-2xl font-medium tracking-[-0.04em] text-foreground">
              {cta.title}
            </RevealHeading>
            {cta.subtitle && (
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                {cta.subtitle}
              </p>
            )}
            <CtaButton href={cta.primary.href} size="lg">
              {cta.primary.label}
            </CtaButton>
          </div>
        )}
      </Section>
    </>
  )
}
