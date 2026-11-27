import { lexicalWordCount, wordCount, type ArticleBlock, type ArticleDraft } from '../article-blocks'
import { blocksToLexical } from '../blocks-to-lexical'
import { biayaBudget2026 } from './biaya-budget-2026'
import { customVsTemplate } from './custom-vs-template'
import { companyProfilePanduan } from './company-profile-panduan'
import { jasaProfesional } from './jasa-profesional'
import { kecepatanWebsite } from './kecepatan-website'

/**
 * Long-form rewrites of the five published articles.
 *
 * Two ways this content reaches production:
 *
 *  1. **Preferred** — `src/seed/apply-article-content.ts` writes it into the CMS
 *     (run via the "Apply content (production D1)" GitHub workflow). After that
 *     the CMS is the source of truth and nothing below overrides it.
 *  2. **Until then** — `resolveArticleContent()` serves this draft whenever the
 *     CMS body is still the old, shorter version. So the improvement ships with
 *     a normal deploy and disappears on its own once the CMS catches up.
 *
 * That means editing these articles in the CMS admin always wins, and this file
 * is safe to delete when the content migration is done.
 */
export const articleDrafts = [
  biayaBudget2026,
  kecepatanWebsite,
  jasaProfesional,
  companyProfilePanduan,
  customVsTemplate,
]

const bySlug = new Map<string, { draft: ArticleDraft; words: number }>(
  articleDrafts.map((draft) => [draft.slug, { draft, words: wordCount(draft.blocks) }]),
)

export function getArticleDraft(slug: string): ArticleDraft | undefined {
  return bySlug.get(slug)?.draft
}

export type ArticleContent = {
  content: unknown
  readTime: number | null
}

/**
 * Decides which body to render for an article.
 *
 * The draft only wins while it is strictly longer than what the CMS holds —
 * i.e. while the CMS still has the pre-rewrite version. A CMS body that has
 * been expanded (by the migration script or by an editor) is always kept, so
 * this can never overwrite someone's work.
 */
export function resolveArticleContent(
  slug: string,
  cms: { content: unknown; readingTime?: number | null },
  opts: { draft?: boolean } = {},
): ArticleContent {
  const fallback: ArticleContent = {
    content: cms.content,
    readTime: cms.readingTime ?? null,
  }

  // Preview mode must show exactly what the editor sees.
  if (opts.draft) return fallback

  const entry = bySlug.get(slug)
  if (!entry) return fallback

  const cmsWords = lexicalWordCount(cms.content)
  if (cmsWords >= entry.words) return fallback

  return {
    content: blocksToLexical(entry.draft.blocks),
    readTime: entry.draft.readingTime,
  }
}

export type { ArticleBlock }
