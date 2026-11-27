/**
 * Article body blocks — a tiny, renderer-safe subset of what Payload's Lexical
 * editor supports.
 *
 * Why a block format instead of writing Lexical JSON by hand: the JSON shape is
 * versioned and easy to get subtly wrong (link nodes especially), and a broken
 * node shows up as a blank article in production. Blocks are readable in review
 * and `blocksToLexical()` owns the translation.
 */
export type ArticleBlock =
  | { t: 'h2'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'p'; text: string }
  | { t: 'quote'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }

export type ArticleDraft = {
  slug: string
  /** Reading time in minutes, shown in the byline. */
  readingTime: number
  blocks: ArticleBlock[]
}

export function wordCount(blocks: ArticleBlock[]): number {
  return blocks.reduce((total, block) => {
    const text = 'items' in block ? block.items.join(' ') : block.text
    return total + text.split(/\s+/).filter(Boolean).length
  }, 0)
}
