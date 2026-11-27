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
    return total + countWords(text)
  }, 0)
}

const countWords = (value: string) => value.split(/\s+/).filter(Boolean).length

/**
 * Word count of an already-built Lexical document. Used to decide whether a
 * CMS article body is still the old short version.
 */
export function lexicalWordCount(node: unknown): number {
  if (!node || typeof node !== 'object') return 0

  let total = 0
  for (const [key, value] of Object.entries(node as Record<string, unknown>)) {
    if (key === 'text' && typeof value === 'string') {
      total += countWords(value)
    } else if (Array.isArray(value)) {
      total += value.reduce<number>((sum, child) => sum + lexicalWordCount(child), 0)
    } else if (value && typeof value === 'object') {
      total += lexicalWordCount(value)
    }
  }
  return total
}
