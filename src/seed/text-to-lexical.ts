/**
 * Minimal Lexical document builder — wraps plain text into a Payload rich-text
 * value so seed/sync scripts can write `richText` fields.
 */
export function textToLexical(text: string) {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children: [
        {
          type: 'paragraph',
          format: '',
          indent: 0,
          version: 1,
          direction: null,
          children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text, version: 1 }],
          textFormat: 0,
        },
      ],
      textFormat: 0,
    },
  } as any
}
