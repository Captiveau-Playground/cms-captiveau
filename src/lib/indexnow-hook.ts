import type { CollectionAfterChangeHook } from 'payload'
import { submitToIndexNow } from './indexnow'
import { getSiteUrl } from './seo'

/**
 * Builds a Payload `afterChange` hook that pings IndexNow with the public URL
 * of the document that just changed.
 *
 * Return `null` from `pathFor` to skip the ping — used for drafts, unpublished
 * promos and archived events so we never ask crawlers to fetch a page that
 * currently 404s or shows stale content.
 *
 * Multiple paths can be returned when one document affects several URLs.
 */
export const indexNowAfterChange =
  (pathFor: (doc: any, previousDoc: any) => string | string[] | null): CollectionAfterChangeHook =>
  async ({ doc, previousDoc }) => {
    try {
      const paths = pathFor(doc, previousDoc)
      if (!paths) return doc

      const siteUrl = (await getSiteUrl()).replace(/\/$/, '')
      const list = (Array.isArray(paths) ? paths : [paths]).map((p) => `${siteUrl}${p}`)

      // Logged so a failed submission is visible in `wrangler tail` rather than
      // silently swallowed.
      const result = await submitToIndexNow(list)
      if (!result.ok) {
        console.warn(
          `[indexnow] submit failed (status=${result.status ?? 'n/a'}) for ${list.join(', ')}`,
        )
      }
    } catch (err) {
      console.warn('[indexnow] hook error', err)
    }
    return doc
  }
