import type { Metadata } from 'next'

const SITE_NAME = 'Captiveau'
const DEFAULT_HOST = 'https://captiveau.id'

export const DEFAULT_OG_IMAGE = '/og-default.jpg'

/**
 * Meta-description hygiene.
 *
 * CMS copy is often written for humans on the page, not for a SERP snippet:
 * some fields are 48 characters, others 248. Both get rewritten by Google,
 * which loses the CTA and the entity signal. We normalise to the 110–158
 * character band:
 *   - too long  → cut at a word boundary + ellipsis
 *   - too short → append the brand tail so the SERP entry still carries the
 *                 entity name and the positioning (also a GEO signal: AI
 *                 engines quote the description when summarising the page)
 */
const MIN_DESCRIPTION = 110
const MAX_DESCRIPTION = 158
const BRAND_TAIL = 'Captiveau, software house Jakarta Selatan'

export function composeDescription(raw?: string | null): string | undefined {
  const base = (raw || '').replace(/\s+/g, ' ').trim()
  if (!base) return undefined

  if (base.length > MAX_DESCRIPTION) {
    const cut = base.slice(0, MAX_DESCRIPTION - 1)
    const lastSpace = cut.lastIndexOf(' ')
    const trimmed = (lastSpace > 60 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:—\-]+$/, '')
    return `${trimmed}…`
  }

  if (base.length < MIN_DESCRIPTION) {
    const tail = ` — ${BRAND_TAIL}.`
    const head = base.replace(/[.\s]+$/, '')
    if (head.length + tail.length <= MAX_DESCRIPTION) return `${head}${tail}`
  }

  return base
}

/**
 * Stable site origin. Kept constant (not request-header based) so metadata
 * generation is safe during build-time static generation — which lets us use
 * ISR edge caching. Set NEXT_PUBLIC_SERVER_URL at build to override the host.
 */
export const getSiteUrl = () =>
  Promise.resolve(process.env.NEXT_PUBLIC_SERVER_URL || DEFAULT_HOST)

type SeoInput = {
  title: string
  description?: string
  image?: string | null
  path?: string
  type?: 'website' | 'article'
  publishedTime?: string
  authors?: string[]
  keywords?: string[]
  noindex?: boolean
}

/** Builds complete, production-grade Next.js metadata (OG, Twitter, canonical, robots). */
export async function buildMetadata(input: SeoInput): Promise<Metadata> {
  const {
    title,
    description,
    image = DEFAULT_OG_IMAGE,
    path = '/',
    type = 'website',
    publishedTime,
    authors,
    keywords,
    noindex,
  } = input

  const siteUrl = await getSiteUrl()
  const canonical = path === '/' ? siteUrl : `${siteUrl}${path}`
  const absolute = (u: string) => (u.startsWith('http') ? u : `${siteUrl}${u}`)
  const images = image
    ? [{ url: absolute(image), width: 1200, height: 630, alt: title }]
    : undefined
  const summary = composeDescription(description)

  return {
    title,
    description: summary,
    alternates: { canonical },
    keywords: keywords?.length ? keywords : undefined,
    robots: {
      index: !noindex,
      follow: true,
      googleBot: { index: !noindex, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    openGraph: {
      type,
      locale: 'id_ID',
      url: canonical,
      siteName: SITE_NAME,
      title,
      description: summary || undefined,
      images,
      ...(type === 'article' && publishedTime ? { article: { publishedTime } } : {}),
      ...(authors?.length ? { authors } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: summary || undefined,
      images: image ? [absolute(image)] : undefined,
    },
  }
}

export { SITE_NAME }