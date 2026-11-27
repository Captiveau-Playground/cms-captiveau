import type { ArticleDraft } from '@/content/article-blocks'

/**
 * Rewritten: the original ended on "tergantung kebutuhan" — a non-answer. This
 * version gives a decision rule at the top and per-scenario recommendations at
 * the bottom, so it can actually be extracted as an answer.
 */
export const customVsTemplate: ArticleDraft = {
  slug: 'website-custom-vs-template-mana-yang-lebih-baik',
  readingTime: 9,
  blocks: [
    {
      t: 'p',
      text: 'Template lebih baik kalau Anda butuh website dalam dua minggu, anggarannya di bawah Rp 3 juta, dan isinya tidak akan banyak berubah. Custom lebih baik kalau website menjadi saluran penjualan utama, Anda butuh struktur halaman dan kata kunci spesifik, atau akan menambah fitur dalam 12 bulan ke depan. Di antara keduanya, custom mulai Rp 1,9 juta.',
    },
    {
      t: 'p',
      text: 'Perdebatan ini sering berakhir tanpa keputusan karena pertanyaannya salah. Yang menentukan bukan mana yang lebih bagus, tapi seberapa cepat website akan menua. Template menua dalam hitungan bulan; custom menua dalam hitungan tahun.',
    },
    { t: 'h2', text: 'Perbedaan mendasar' },
    {
      t: 'p',
      text: 'Template adalah desain yang sudah jadi, dipakai bersama oleh ribuan pembeli. Custom adalah desain yang dibuat untuk isi Anda. Perbedaan ini punya konsekuensi berantai: template memaksa isi Anda menyesuaikan struktur yang ada, sedangkan custom menyesuaikan struktur dengan isi.',
    },
    {
      t: 'p',
      text: 'Contoh konkret: template umumnya menyediakan satu blok "layanan" berisi empat kotak. Kalau bisnis Anda punya enam layanan yang masing-masing butuh penjelasan panjang dan halaman sendiri, Anda akan menumpuk semuanya di satu halaman — dan itu keputusan buruk untuk SEO, bukan keputusan desain.',
    },
    { t: 'h2', text: 'Kapan template sudah cukup' },
    {
      t: 'ul',
      items: [
        '**Landing page kampanye** yang umurnya 1–3 bulan.',
        '**Validasi ide bisnis** sebelum mengeluarkan anggaran besar.',
        '**Portofolio pribadi** dengan 5–10 karya.',
        '**Website acara** atau undangan digital.',
        '**Bisnis yang seluruh penjualannya dari media sosial**, dan website hanya penunjang kredibilitas.',
      ],
    },
    {
      t: 'p',
      text: 'Pada semua kasus di atas, template yang dipasang dengan baik sudah lebih dari cukup. Yang perlu dihindari bukan templatenya, melainkan menumpuk plugin dan penyesuaian sampai website menjadi berat dan sulit dirawat.',
    },
    { t: 'h2', text: 'Kapan harus custom' },
    {
      t: 'ul',
      items: [
        '**Website adalah saluran prospek utama**, bukan pelengkap.',
        '**Setiap layanan butuh halaman sendiri** karena target kata kuncinya berbeda.',
        '**Ada alur yang tidak standar** — kalkulator harga, pemesanan bertahap, integrasi sistem internal.',
        '**Kebutuhan aksesibilitas atau kecepatan ketat**, misalnya untuk tender atau korporasi.',
        '**Akan ada penambahan fitur** dalam 6–12 bulan: akun pengguna, pembayaran, dasbor.',
      ],
    },
    { t: 'h2', text: 'Perbandingan biaya dan waktu' },
    {
      t: 'ul',
      items: [
        '**Template** — tema Rp 500 ribu–1,5 juta, jasa pasang Rp 1,5 juta–3 juta. Total Rp 2 juta–4,5 juta, selesai 1–2 minggu.',
        '**Custom landing page** — mulai Rp 1,9 juta sampai Rp 3,9 juta, selesai 1–2 minggu.',
        '**Custom company profile** — Rp 3,5 juta–9,5 juta, selesai 2–4 minggu.',
        '**Custom dengan fitur khusus** — Rp 6 juta ke atas, 1–3 bulan, tergantung jumlah alur.',
      ],
    },
    {
      t: 'p',
      text: 'Perhatikan bahwa selisih custom landing page dengan template terpasang tidak sebesar yang biasanya dibayangkan — sekitar Rp 1 juta sampai Rp 2 juta. Yang mahal bukan custom, tapi kustomisasi template secara berlebihan: Anda membayar hampir setara custom, namun tetap mewarisi batasan template.',
    },
    { t: 'h2', text: 'Perbandingan dari sisi SEO dan kecepatan' },
    {
      t: 'p',
      text: 'Di sini selisihnya paling terasa, dan paling jarang dipertimbangkan saat memilih.',
    },
    {
      t: 'ul',
      items: [
        '**Struktur heading.** Template sering memakai heading untuk hiasan — H1 muncul tiga kali, H3 dipakai agar teks terlihat besar. Custom memakai heading sesuai hierarki isi. Ini tidak bisa diperbaiki dari editor.',
        '**Berat halaman.** Template membawa semua fitur untuk semua pembeli: slider, galeri, animasi, ikon. Yang tidak Anda pakai tetap dimuat. Custom hanya memuat yang ada.',
        '**Duplikasi konten.** Tema yang sama bisa dipakai ratusan situs dengan teks contoh yang identik, dan sebagian tidak pernah dibersihkan. Custom tidak punya masalah ini.',
        '**Kemampuan menambah halaman.** Di custom, menambah halaman layanan baru berarti membuat satu halaman baru. Di template, sering berarti mengubah pengaturan tema secara global.',
      ],
    },
    { t: 'h2', text: 'Biaya tersembunyi template' },
    {
      t: 'ol',
      items: [
        '**Lisensi tahunan.** Banyak tema menjual lisensi dukungan per tahun, bukan sekali beli.',
        '**Plugin berbayar.** Fitur yang terlihat "sudah ada" sering ternyata butuh add-on.',
        '**Biaya memperbaiki kecepatan.** Kalau skor seluler di bawah 40, memperbaikinya bisa memakan biaya lebih besar daripada membangun ulang halaman utama.',
        '**Biaya pindah.** Setelah dua tahun, memindahkan isi dari template ke custom biasanya dikerjakan ulang dari nol — tidak ada yang bisa dipakai.',
        '**Waktu yang hilang.** Ini yang paling mahal dan paling jarang dihitung.',
      ],
    },
    { t: 'h2', text: 'Rekomendasi per skenario' },
    {
      t: 'ul',
      items: [
        '**UMKM yang baru mulai, anggaran di bawah Rp 3 juta** → template terpasang rapi. Fokuskan sisa anggaran ke foto produk dan copywriting.',
        '**Perusahaan jasa yang ingin ditemukan lewat Google** → custom. Setiap layanan butuh halaman sendiri, dan itu tidak bisa ditampung template dengan baik.',
        '**Bisnis yang akan menambah fitur dalam setahun** → custom sejak awal. Membangun ulang nanti hampir selalu lebih mahal.',
        '**Kampanye atau promo berbatas waktu** → template. Tidak masuk akal membangun custom untuk halaman yang dipakai enam minggu.',
        '**Korporasi dengan kebutuhan keamanan dan aksesibilitas** → custom, tanpa banyak pertimbangan lain.',
      ],
    },
    { t: 'h2', text: 'Jalan tengah yang sering dilupakan' },
    {
      t: 'p',
      text: 'Anda tidak harus memilih satu untuk seluruh situs. Pola yang sering berhasil: bangun **satu landing page custom** untuk penawaran utama, lalu pakai halaman sederhana untuk sisanya. Landing page itu yang diberi trafik iklan dan dioptimasi untuk pencarian, sementara halaman lain berfungsi sebagai pelengkap. Biayanya jauh di bawah custom penuh, tapi hasilnya mendekati.',
    },
    { t: 'h2', text: 'Berapa lama sebelum website perlu dibangun ulang?' },
    {
      t: 'p',
      text: 'Ini pertanyaan yang jarang diajukan padahal menentukan nilai jangka panjang. Website template dengan penyesuaian ringan umumnya perlu ditinjau setelah 18–24 bulan, karena versi tema dan plugin berhenti diperbarui dan celah keamanan mulai menumpuk. Website custom dengan perawatan rutin bisa bertahan 4–5 tahun sebelum butuh desain ulang — isinya diperbarui terus, strukturnya tidak perlu disentuh.',
    },
    {
      t: 'p',
      text: 'Tanda-tanda website sudah waktunya dibangun ulang: skor seluler turun terus meski tidak ada perubahan, penambahan satu halaman butuh berhari-hari, dan setiap pembaruan plugin memunculkan masalah baru. Kalau ketiganya sudah terjadi, biaya memperbaiki biasanya melebihi biaya membangun ulang.',
    },
    { t: 'h2', text: 'Cara menguji apakah template cukup untuk Anda' },
    {
      t: 'p',
      text: 'Sebelum memutuskan, lakukan uji 30 menit ini. Ambil daftar semua halaman yang Anda butuhkan, lalu coba petakan ke dalam struktur tema yang sedang Anda pertimbangkan. Kalau lebih dari dua halaman tidak menemukan tempat yang wajar, template itu tidak cocok — bukan karena kualitasnya, tapi karena strukturnya dirancang untuk kebutuhan lain.',
    },
    {
      t: 'ol',
      items: [
        'Tulis semua halaman yang akan ada, termasuk yang baru akan dibuat tahun depan.',
        'Petakan setiap halaman ke satu jenis template yang tersedia di tema tersebut.',
        'Hitung berapa yang harus "dipaksa" masuk ke template yang tidak sesuai.',
        'Kalau lebih dari dua, tambahkan biaya kustomisasi ke harga tema sebelum membandingkan.',
      ],
    },
    {
      t: 'p',
      text: 'Uji yang sama juga berlaku untuk custom: kalau semua halaman Anda ternyata cocok dengan satu pola yang sederhana, Anda mungkin membayar lebih untuk struktur yang tidak akan terpakai. Kejujuran di tahap ini menghemat anggaran di kedua arah.',
    },
    { t: 'h2', text: 'Kesimpulan' },
    {
      t: 'p',
      text: 'Pilih template kalau website Anda akan berumur pendek atau bukan saluran utama. Pilih custom kalau website akan menjadi tempat calon pelanggan memutuskan membeli — karena di situlah struktur, kecepatan, dan kemampuan bertambah benar-benar berpengaruh. Kesalahan termahal bukan memilih template, tapi memaksakan template untuk pekerjaan yang seharusnya custom.',
    },
  ],
}
