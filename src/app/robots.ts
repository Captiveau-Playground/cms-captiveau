import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/lib/seo'

/**
 * Robots policy.
 *
 * `search` crawlers are always welcome. Training crawlers stay blocked (see
 * the `ai-train=no` content signal Cloudflare appends), but *answer engines*
 * — the crawlers that read a page in order to cite it in ChatGPT, Perplexity
 * and Claude — must be allowed, otherwise the site can never be surfaced in
 * AI answers no matter how good the content is. They fetch on demand, they do
 * not train on the content.
 *
 * NOTE: Cloudflare's "Managed robots.txt" concatenates its own blocks *before*
 * this file and also enforces an edge-level block (HTTP 403) on several of
 * these user agents. If AI crawlers still get 403 after deploying this, the
 * fix is in the Cloudflare dashboard (AI Crawl Control → allow answer engines),
 * not in this file.
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const SITE_URL = await getSiteUrl()
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api', '/next/'],
      },
      {
        // Answer engines — read-and-cite, no training.
        userAgent: [
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Perplexity-User',
          'Claude-SearchBot',
          'Claude-User',
          'DuckAssistBot',
          'YouBot',
          'MistralAI-User',
        ],
        allow: '/',
        disallow: ['/admin', '/api', '/next/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
