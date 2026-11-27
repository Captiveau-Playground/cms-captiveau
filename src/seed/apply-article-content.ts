/**
 * Rewrite article bodies in the CMS from the drafts in `src/content/articles/`.
 *
 *   npx payload run src/seed/apply-article-content.ts            # apply
 *   npx payload run src/seed/apply-article-content.ts --dry-run  # just report
 *
 * Only `content` and `readingTime` are written. Titles, slugs, cover images,
 * tags and publish dates are preserved — this is a content refresh, not a
 * re-seed, and it must be safe to run twice.
 */
import { getPayload } from 'payload'
import config from '@payload-config'
import { articleDrafts } from '../content/articles'
import { wordCount } from '../content/article-blocks'
import { blocksToLexical } from '../content/blocks-to-lexical'

const dryRun = process.argv.includes('--dry-run')

async function main() {
  const payload = await getPayload({ config })

  let updated = 0
  let skipped = 0

  for (const draft of articleDrafts) {
    const existing = await payload.find({
      collection: 'articles',
      where: { slug: { equals: draft.slug } },
      limit: 1,
      depth: 0,
    })

    const words = wordCount(draft.blocks)
    const wordLabel = `(${words} kata, ~${draft.readingTime} menit)`

    if (existing.docs.length === 0) {
      console.log(`– ${draft.slug}: tidak ditemukan di CMS, dilewati`)
      skipped++
      continue
    }

    const id = existing.docs[0].id

    if (dryRun) {
      console.log(`✓ ${draft.slug}: ${wordLabel} [dry-run]`)
      updated++
      continue
    }

    await payload.update({
      collection: 'articles',
      id,
      data: {
        content: blocksToLexical(draft.blocks),
        readingTime: draft.readingTime,
      },
    })

    console.log(`✓ ${draft.slug}: ${wordLabel}`)
    updated++
  }

  console.log(
    `\n${dryRun ? '[dry-run] ' : ''}${updated} artikel diperbarui, ${skipped} dilewati`,
  )
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
