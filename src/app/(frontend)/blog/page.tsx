import { BlogGrid } from '@/components/frontend/blog-grid'
import { getCmsArticles } from '@/lib/cms-data'
import { formatDateLong } from '@/lib/date'
import type { Metadata } from 'next'
import { buildMetadata, getSiteUrl } from '@/lib/seo'
import { JsonLd } from '@/components/frontend/jsonld'

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: 'Blog — Insights & Artikel Teknologi',
    description:
      'Artikel, panduan, dan wawasan tentang teknologi, desain, dan strategi digital untuk membantu bisnis Anda berkembang.',
    path: '/blog',
    keywords: ['blog teknologi', 'tips web development', 'insight digital', 'artikel teknologi indonesia'],
  })
}

export default async function BlogPage() {
  const articles = await getCmsArticles()
  const blogs = (articles as any[]).map((a: any) => ({
    title: a.title,
    slug: a.slug || '',
    description: a.excerpt || '',
    author: a.author,
    date: a.date ? formatDateLong(a.date) : '',
    readTime: a.readTime,
    image: a.image,
  }))

  const siteUrl = await getSiteUrl()
  const blogUrl = `${siteUrl}/blog`
  const posts = blogs.filter((b) => b.slug)

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          '@id': blogUrl,
          url: blogUrl,
          name: 'Blog Captiveau — Insights & Artikel Teknologi',
          description:
            'Artikel, panduan, dan wawasan seputar teknologi, desain, dan strategi digital dari tim Captiveau.',
          inLanguage: 'id-ID',
          publisher: {
            '@type': 'Organization',
            name: 'Captiveau',
            url: siteUrl,
            logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.webp` },
          },
          blogPost: posts.map((b) => ({
            '@type': 'BlogPosting',
            headline: b.title,
            description: b.description || undefined,
            url: `${blogUrl}/${b.slug}`,
            author: { '@type': 'Person', name: b.author || 'Captiveau' },
          })),
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: siteUrl },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: blogUrl },
          ],
        }}
      />
      <BlogGrid
        blogs={blogs}
        title="Insights & Digital Inspiration"
        description="Artikel, panduan, dan wawasan seputar teknologi, desain, dan strategi digital — ditulis oleh tim yang mengerjakan langsung."
      />
    </>
  )
}