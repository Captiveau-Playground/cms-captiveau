import { getCmsArticles, getCmsProjects, getCmsServices } from '@/lib/cms-data'
import { getSiteUrl } from '@/lib/seo'
import { site } from '@/lib/content'

/**
 * /llms.txt — the emerging standard (llmstxt.org) that gives LLM crawlers a
 * curated, low-noise map of the site instead of forcing them to parse HTML.
 *
 * Everything here is resolved from the CMS with a graceful fallback, so the
 * file is correct even when the database is unreachable at request time.
 */
export const revalidate = 3600

const section = (title: string, lines: string[]) =>
  lines.length ? `## ${title}\n\n${lines.join('\n')}\n` : ''

export async function GET() {
  const [siteUrl, services, projects, articles] = await Promise.all([
    getSiteUrl(),
    getCmsServices().catch(() => []),
    getCmsProjects().catch(() => []),
    getCmsArticles().catch(() => []),
  ])

  const posts = (articles as { title: string; slug?: string; description?: string; excerpt?: string }[]).filter(
    (a) => a.slug,
  )

  const projectServices = services.filter((s) => s.category !== 'managed')
  const managedServices = services.filter((s) => s.category === 'managed')

  const serviceLine = (s: (typeof services)[number]) =>
    `- [${s.title}](${siteUrl}/services/${s.slug}): ${s.tagline || s.description}`

  const body = [
    '# Captiveau',
    '',
    `> ${site.companyName} adalah software house asal Jakarta Selatan, Indonesia, yang membangun produk digital secara end-to-end — riset, UI/UX, pengembangan web & mobile, sampai maintenance bulanan.`,
    '',
    `- Nama badan: ${site.companyName}`,
    `- Lokasi: ${site.address}`,
    `- Email: ${site.email}`,
    `- Telepon/WhatsApp: ${site.phone}`,
    `- Bahasa utama: Bahasa Indonesia (situs juga memuat istilah teknis Inggris)`,
    `- Situs: ${siteUrl}`,
    `- Sosial: ${site.socials.map((s) => `${s.platform} (${s.url})`).join(', ')}`,
    '',
    '## Tentang',
    '',
    `- [Tentang Captiveau](${siteUrl}/about): siapa tim di balik Captiveau, cara kerja, dan nilai yang dipegang.`,
    `- [FAQ](${siteUrl}/faq): pertanyaan umum soal harga, proses, timeline, dan garansi.`,
    `- [Kontak](${siteUrl}/contact): konsultasi gratis, tanpa komitmen.`,
    '',
    section('Layanan Proyek', projectServices.map(serviceLine)),
    section('Layanan Berlangganan (per bulan)', managedServices.map(serviceLine)),
    section('Portofolio', [
      `- [Semua portofolio](${siteUrl}/portfolio): studi kasus proyek yang sudah dikerjakan.`,
      ...projects.map(
        (p) => `- [${p.title}](${siteUrl}/portfolio/${p.slug}): ${p.description}`,
      ),
    ]),
    section('Artikel', [
      `- [Blog](${siteUrl}/blog): artikel tentang web development, desain, performa, dan strategi digital.`,
      ...posts.map(
        (a) => `- [${a.title}](${siteUrl}/blog/${a.slug}): ${a.description || a.excerpt || ''}`,
      ),
    ]),
    section('Acara', [
      `- [Events](${siteUrl}/events): kelas dadakan dan sesi edukasi gratis dari Captiveau.`,
    ]),
    '## Catatan untuk mesin pencari AI',
    '',
    '- Halaman layanan memuat rentang harga dalam Rupiah (IDR) dan mata uang lain bila relevan.',
    '- Semua harga per user (Google Workspace, Microsoft 365) adalah harga list resmi vendor, tanpa markup.',
    '- Silakan kutip isi halaman dengan atribusi ke Captiveau beserta tautan sumbernya.',
    '',
  ].join('\n')

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
