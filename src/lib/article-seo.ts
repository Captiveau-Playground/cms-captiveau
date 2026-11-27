/**
 * SERP overrides for long article titles.
 *
 * The CMS `title` doubles as the on-page H1 (good — long, descriptive, keyword
 * rich) and the `<title>` tag (bad — the layout appends ` | Captiveau`, so
 * anything past ~49 characters gets truncated mid-phrase in the SERP).
 *
 * Rather than shorten the H1 and lose the descriptive heading, we override only
 * the `<title>`/meta description here. Keyed by slug, so it survives content
 * edits, and it is a no-op when an entry is missing.
 *
 * Long-term this belongs in the CMS as `seo.metaTitle` / `seo.metaDescription`
 * fields on the Articles collection — that needs a D1 migration, so until then
 * this file is the override table.
 */
export type ArticleSeoOverride = {
  /** Short `<title>` — keep it ≤ 49 chars so ` | Captiveau` still fits in 60. */
  title?: string
  /** 110–158 chars, no need to repeat the H1 verbatim. */
  description?: string
}

export const articleSeoOverrides: Record<string, ArticleSeoOverride> = {
  'website-company-profile-untuk-bisnis-panduan-lengkap': {
    title: 'Panduan Website Company Profile untuk Bisnis',
    description:
      'Panduan lengkap memilih dan membuat website company profile: struktur halaman, fitur wajib, kisaran biaya, dan tips memilih vendor yang tepat di 2026.',
  },
  'jasa-pembuatan-website-profesional-apa-yang-harus-didapatkan': {
    title: 'Jasa Pembuatan Website: Apa yang Anda Dapat?',
    description:
      'Jangan hanya melihat harga. Cek apa saja yang wajib Anda dapatkan dari jasa pembuatan website profesional: desain, SEO, kecepatan, garansi, dan support.',
  },
  'biaya-pembuatan-website-indonesia-panduan-budget-2026': {
    title: 'Biaya Pembuatan Website di Indonesia 2026',
    description:
      'Rincian biaya pembuatan website di Indonesia 2026 — landing page, company profile, sampai e-commerce — plus tips menyusun budget agar tidak membengkak.',
  },
  'cara-meningkatkan-kecepatan-website-untuk-bisnis': {
    title: '10 Cara Meningkatkan Kecepatan Website',
    description:
      'Website lambat membuat calon pelanggan kabur. 10 langkah praktis mempercepat website — dari kompresi gambar, caching, sampai Core Web Vitals.',
  },
  'website-custom-vs-template-mana-yang-lebih-baik': {
    title: 'Website Custom vs Template: Pilih Mana?',
    description:
      'Bandingkan website custom dan template dari sisi biaya, kecepatan, SEO, dan fleksibilitas — plus rekomendasi mana yang cocok untuk bisnis Anda.',
  },
}

export const getArticleSeo = (slug: string): ArticleSeoOverride => articleSeoOverrides[slug] || {}
