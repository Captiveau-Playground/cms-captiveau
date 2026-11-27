/**
 * Legacy URL cleanup — 301 the old site's URLs to their closest live page.
 *
 *   npx payload run src/seed/apply-legacy-redirects.ts
 *
 * Context: Search Console lists ~23 legacy URLs under "Crawled – currently not
 * indexed" (`/articles/*`, `/about-us`, `/career`, `/privacy-policy`). They all
 * answer 404 today. A 404 is not an error per se, but the links and any ranking
 * signal pointing at them are simply dropped. A 301 hands that equity to the
 * page that replaced them.
 *
 * Aturan umum: redirect hanya kalau halaman baru benar-benar melayani intent yang
 * sama. Yang tidak punya padanan lebih baik dibiarkan 404 (atau jadi 410) daripada
 * diarahkan ke beranda — redirect massal ke homepage dibaca Google sebagai soft 404
 * dan hanya membuang crawl budget.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

type Redirect = { from: string; to: string; statusCode?: '301' | '302' }

const redirects: Redirect[] = [
  // Renamed section: the old blog lived at /articles, the new one at /blog.
  { from: '/articles', to: '/blog' },
  { from: '/articles/nextjs-app-router-guide', to: '/blog' },
  { from: '/articles/nodejs-express-backend-guide', to: '/blog' },
  { from: '/articles/vuejs-composition-api-guide', to: '/blog' },
  { from: '/articles/css-grid-flexbox-mastery', to: '/blog' },
  // This one has a direct successor — send it there, not to the index.
  {
    from: '/articles/web-performance-optimization',
    to: '/blog/cara-meningkatkan-kecepatan-website-untuk-bisnis',
  },
  // About page was renamed.
  { from: '/about-us', to: '/about' },
  // Careers now runs through the contact page (there is no /career any more).
  { from: '/career', to: '/contact' },
]

async function main() {
  const payload = await getPayload({ config })

  let created = 0
  let updated = 0

  for (const redirect of redirects) {
    const existing = await payload.find({
      collection: 'redirects',
      where: { from: { equals: redirect.from } },
      limit: 1,
    })

    const data = { ...redirect, statusCode: redirect.statusCode || ('301' as const) }

    if (existing.docs.length > 0) {
      await payload.update({ collection: 'redirects', id: existing.docs[0].id, data })
      updated++
    } else {
      await payload.create({ collection: 'redirects', data })
      created++
    }
  }

  console.log(`✓ redirects: ${created} dibuat, ${updated} diperbarui`)
  console.log(
    '  Catatan: /privacy-policy dan /privacy belum punya halaman — sengaja tidak',
  )
  console.log(
    '  di-redirect ke beranda. Buat halaman kebijakan privasi dulu, baru arahkan ke sana.',
  )
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
