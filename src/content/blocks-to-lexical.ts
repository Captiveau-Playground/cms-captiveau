/**
 * Blocks → Payload Lexical.
 *
 * Deliberately limited to the node types the site's rich-text renderer already
 * styles: paragraph, heading h2/h3, bullet/numbered list, blockquote. Inline
 * `**bold**` is supported because it survives copy-paste into the CMS editor.
 *
 * No link nodes on purpose: their `fields` schema differs between
 * @payloadcms/richtext-lexical versions, and a malformed link node breaks the
 * whole document at render time. Internal linking is handled structurally —
 * navigation, related-article cards and service cards — not inside body copy.
 */
import type { ArticleBlock } from '@/content/article-blocks'

const VERSION = 1

const text = (value: string, bold = false) => ({
  type: 'text',
  detail: 0,
  format: bold ? 1 : 0,
  mode: 'normal',
  style: '',
  text: value,
  version: VERSION,
})

/** Splits `**bold**` runs into alternating text nodes. */
function inline(value: string) {
  const parts = value.split(/\*\*(.+?)\*\*/g)
  return parts
    .filter((part) => part !== '')
    .map((part, index) => text(part, index % 2 === 1))
}

const paragraph = (value: string) => ({
  type: 'paragraph',
  format: '',
  indent: 0,
  version: VERSION,
  direction: null,
  textFormat: 0,
  children: inline(value),
})

const heading = (value: string, tag: 'h2' | 'h3') => ({
  type: 'heading',
  tag,
  format: '',
  indent: 0,
  version: VERSION,
  direction: null,
  children: inline(value),
})

const quote = (value: string) => ({
  type: 'quote',
  format: '',
  indent: 0,
  version: VERSION,
  direction: null,
  children: inline(value),
})

const list = (items: string[], tag: 'ul' | 'ol') => ({
  type: 'list',
  listType: tag,
  tag,
  format: '',
  indent: 0,
  version: VERSION,
  direction: null,
  start: 1,
  children: items.map((item) => ({
    type: 'listitem',
    value: 1,
    checked: undefined,
    format: '',
    indent: 0,
    version: VERSION,
    direction: null,
    children: inline(item),
  })),
})

export function blocksToLexical(blocks: ArticleBlock[]) {
  const children = blocks.map((block) => {
    switch (block.t) {
      case 'h2':
        return heading(block.text, 'h2')
      case 'h3':
        return heading(block.text, 'h3')
      case 'quote':
        return quote(block.text)
      case 'ul':
      case 'ol':
        return list(block.items, block.t)
      default:
        return paragraph(block.text)
    }
  })

  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: VERSION,
      direction: 'ltr',
      children,
    },
  } as any
}
