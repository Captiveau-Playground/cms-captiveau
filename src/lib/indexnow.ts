/**
 * IndexNow — instant URL submission for Bing, Yandex, Seznam, Naver.
 *
 * Why this and not the "Google Indexing API":
 *   - Google has **no** API to request indexing of normal pages. The Indexing
 *     API only accepts `JobPosting` and `BroadcastEvent` structured data.
 *     Anything else that claims to "request indexing" for you is scraping the
 *     Search Console UI, which breaks constantly and violates the ToS.
 *   - IndexNow is an official, supported push protocol and it is the closest
 *     thing to an instant crawl request that exists. It covers Bing — which
 *     also backs **ChatGPT Search**, so this is a GEO lever too, not just SEO.
 *   - Google is handled the classic way: sitemap + accurate `lastmod` + strong
 *     internal links (both now in place).
 *
 * The key must be publicly fetchable at `https://<host>/<key>.txt` — that file
 * lives in `public/`.
 */
export const INDEXNOW_KEY = '84987b866b291736aaa10c17d34361a9'

const ENDPOINT = 'https://api.indexnow.org/indexnow'

/**
 * api.indexnow.org fans out to every participant, but it returns a single
 * status for the whole batch. Bing answers 403 (`UserForbiddedToAccessSite`)
 * until the site is verified in Bing Webmaster Tools, which would otherwise
 * mask a successful Yandex/Seznam submission. So we keep one fallback that
 * accepts the key on its own.
 */
const FALLBACK_ENDPOINT = 'https://yandex.com/indexnow'

/** IndexNow accepts up to 10.000 URLs per request; we cap far below that. */
const MAX_URLS = 200
const TIMEOUT_MS = 4000

export type IndexNowResult = {
  submitted: number
  ok: boolean
  status?: number
}

export async function submitToIndexNow(urls: (string | null | undefined)[]): Promise<IndexNowResult> {
  const list = [...new Set(urls.filter((u): u is string => Boolean(u)))].slice(0, MAX_URLS)
  if (!list.length) return { submitted: 0, ok: false }

  let host = 'captiveau.id'
  try {
    host = new URL(list[0]).host
  } catch {
    return { submitted: 0, ok: false }
  }

  try {
    const body = JSON.stringify({
      host,
      key: INDEXNOW_KEY,
      keyLocation: `https://${host}/${INDEXNOW_KEY}.txt`,
      urlList: list,
    })

    const post = (endpoint: string) =>
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })

    const res = await post(ENDPOINT)
    if (res.ok || res.status === 202) return { submitted: list.length, ok: true, status: res.status }

    const fallback = await post(FALLBACK_ENDPOINT)
    return {
      submitted: list.length,
      ok: fallback.ok || fallback.status === 202,
      status: fallback.status,
    }
  } catch {
    // Never let a crawler ping break a CMS save.
    return { submitted: list.length, ok: false }
  }
}
