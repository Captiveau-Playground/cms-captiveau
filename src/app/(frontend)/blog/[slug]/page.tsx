import type { Metadata } from 'next'
import Link from 'next/link'
import { draftMode } from 'next/headers'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'
import RichText from '@/components/frontend/rich-text'
import { Section } from '@/components/frontend/section'
import { CtaButton } from '@/components/frontend/cta-button'
import { getCmsArticleBySlug, getCmsArticles, getCmsPageCta } from '@/lib/cms-data'
import { handleRedirectOrNotFound } from '@/lib/redirects'
import { buildMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo'
import { getArticleSeo } from '@/lib/article-seo'
import { JsonLd } from '@/components/frontend/jsonld'
import { formatDateLong, formatRelativeTime } from '@/lib/date'
import { AnimatedHeading } from '@/components/frontend/animated-heading'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const { isEnabled } = await draftMode()
  const article = await getCmsArticleBySlug(slug, { draft: isEnabled })

  if (!article) return {}

  const seo = getArticleSeo(slug)

  return buildMetadata({
    title: seo.title || article.title,
    description: seo.description || article.description || undefined,
    image: article.image,
    path: `/blog/${slug}`,
    type: 'article',
    publishedTime: article.date ? `${article.date}T00:00:00Z` : undefined,
    authors: article.author ? [article.author] : undefined,
    keywords: [article.category],
  })
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const { isEnabled: draft } = await draftMode()
  const article = await getCmsArticleBySlug(slug, { draft })

  if (!article) {
    await handleRedirectOrNotFound(`/blog/${slug}`)
    return null // unreachable — satisfies the type checker
  }

  const authorInitial = (article.author || 'C').trim().charAt(0).toUpperCase()
  const siteUrl = await getSiteUrl()
  const canonicalUrl = `${siteUrl}/blog/${slug}`
  const cta = await getCmsPageCta('blogPost')

  // Related articles: same category first, then the rest. Keeps every post at
  // 5+ internal inbound links instead of the 1–2 it got from the blog index —
  // the single biggest lever for getting deep pages crawled and indexed.
  const allArticles = (await getCmsArticles().catch(() => [])) as {
    title: string
    slug?: string
    category?: string
    excerpt?: string
    readTime?: string
  }[]
  const others = allArticles.filter((a) => a.slug && a.slug !== slug)
  const related = [
    ...others.filter((a) => a.category === article.category),
    ...others.filter((a) => a.category !== article.category),
  ].slice(0, 3)

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: siteUrl },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
            { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.description || undefined,
          image: article.image || undefined,
          datePublished: article.date ? `${article.date}T00:00:00Z` : undefined,
          dateModified: article.date ? `${article.date}T00:00:00Z` : undefined,
          author: { '@type': 'Person', name: article.author || SITE_NAME },
          publisher: { '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.webp` } },
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
        }}
      />

      {/* Article header */}
      <article>
        <header className="border-b border-border bg-background pb-12 pt-12 sm:pb-14 sm:pt-14">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-5 px-4 sm:px-6 lg:px-8">
            <Link
              href="/blog"
              className="group inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
              Semua artikel
            </Link>

            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-secondary">
              {article.category}
            </p>

            <AnimatedHeading
              as="h1"
              className="text-balance font-medium text-3xl tracking-[-0.04em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
              text={article.title}
            />

            {article.description && (
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {article.description}
              </p>
            )}

            {/* Byline */}
            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border/70 pt-5">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center border border-border bg-muted/50 text-sm font-bold uppercase text-primary">
                  {authorInitial}
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">
                    {article.author || 'Tim Captiveau'}
                  </span>
                  <span className="text-xs text-muted-foreground">Penulis</span>
                </div>
              </div>
              <span className="hidden h-8 w-px bg-border/70 sm:block" />
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">Diterbitkan</span>
                <time dateTime={article.date} className="text-sm font-medium text-foreground">
                  {article.date
                    ? `${formatDateLong(article.date)} · ${formatRelativeTime(article.date)}`
                    : ''}
                </time>
              </div>
              {article.readTime && (
                <>
                  <span className="hidden h-8 w-px bg-border/70 sm:block" />
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="size-4" />
                    {article.readTime} menit baca
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Featured image — full-width band */}
        {article.image && (
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-none border border-border shadow-xl shadow-black/10">
              <img loading="lazy" decoding="async"
                src={article.image}
                alt={article.title}
                className="aspect-[21/9] w-full object-cover"
              />
            </div>
          </div>
        )}

        {/* Body */}
        <Section className="py-12 sm:py-16">
          <div className="mx-auto w-full max-w-3xl">
            {article.content ? (
              <RichText data={article.content} />
            ) : (
              <p className="text-muted-foreground">Konten artikel belum tersedia.</p>
            )}

            {/* Meta footer */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="size-4" />
                Diperbarui {article.date ? formatDateLong(article.date) : ''}
              </span>
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                Kategori: <span className="font-medium text-foreground">{article.category}</span>
              </span>
            </div>
          </div>
        </Section>

        {/* Related articles — internal links that give older posts crawl priority */}
        {related.length > 0 && (
          <Section muted className="border-t border-border py-16 sm:py-20">
            <div className="mx-auto w-full max-w-7xl">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    Baca juga
                  </p>
                  <h2 className="mt-3 text-balance font-medium text-2xl tracking-tight text-foreground md:text-3xl">
                    Artikel terkait
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-primary"
                >
                  Semua artikel
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="group flex flex-col gap-3 border border-border bg-background p-6 transition-colors hover:bg-muted/40"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">
                      {r.category}
                    </span>
                    <span className="font-medium leading-snug tracking-[-0.02em] text-foreground group-hover:text-primary">
                      {r.title}
                    </span>
                    {r.excerpt && (
                      <span className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {r.excerpt}
                      </span>
                    )}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {r.readTime || '5 menit baca'}
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Section>
        )}

        {/* CTA — managed dynamically via the `page-ctas` CMS global */}
        {cta.enabled && (
          <Section muted className="py-16 sm:py-24">
            <div className="flex flex-col items-center gap-4 text-center">
              <h2 className="text-2xl font-medium tracking-[-0.04em] text-foreground">
                {cta.title}
              </h2>
              {cta.subtitle && (
                <p className="max-w-md text-muted-foreground">
                  {cta.subtitle}
                </p>
              )}
              <CtaButton href={cta.primary.href} variant="accent">
                {cta.primary.label}
              </CtaButton>
            </div>
          </Section>
        )}
      </article>
    </>
  )
}