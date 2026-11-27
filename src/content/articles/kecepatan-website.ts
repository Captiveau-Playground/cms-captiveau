import type { ArticleDraft } from '@/content/article-blocks'

/**
 * Rewritten: the original listicle named the tips but never gave a target
 * number, never said in what order to do them, and never mentioned how to
 * measure. Each step is now an H3 so it can be lifted as a featured snippet.
 */
export const kecepatanWebsite: ArticleDraft = {
  slug: 'cara-meningkatkan-kecepatan-website-untuk-bisnis',
  readingTime: 10,
  blocks: [
    {
      t: 'p',
      text: 'Cara paling efektif mempercepat website, berurutan: kurangi ukuran gambar, aktifkan caching, hapus font dan script yang tidak dipakai, pakai CDN, dan tunda pemuatan elemen yang tidak terlihat. Lima langkah itu menyelesaikan sekitar 80% masalah kecepatan. Sisanya baru menyentuh server dan kode.',
    },
    {
      t: 'p',
      text: 'Yang membuat banyak perbaikan gagal adalah urutannya. Mengoptimasi database sebelum gambar dikompresi adalah pekerjaan sia-sia — dampaknya di angka tidak terlihat, padahal gambar biasanya penyumbang terbesar. Artikel ini membahas penyebabnya dulu, baru urutan pengerjaan yang masuk akal.',
    },
    { t: 'h2', text: 'Kenapa kecepatan website berpengaruh ke penjualan' },
    { t: 'p', text: 'Ada tiga alasan yang bisa diukur, bukan sekadar "kata orang".' },
    {
      t: 'ol',
      items: [
        '**Pengunjung pergi sebelum melihat apa pun.** Halaman yang butuh lebih dari tiga detik untuk menampilkan konten utama kehilangan sebagian besar pengunjung seluler. Yang pergi tidak mengeluh — mereka hanya tidak kembali.',
        '**Google memakai kecepatan sebagai sinyal peringkat.** Sejak Core Web Vitals masuk ke sistem peringkat, halaman yang lambat kalah bersaing untuk kata kunci yang kompetitifnya seimbang.',
        '**Biaya iklan naik.** Kalau Anda beriklan, halaman lambat membuang sebagian anggaran: bayar per klik tetap sama, tapi klik yang tidak pernah melihat penawaran Anda tetap ditagih.',
      ],
    },
    { t: 'h2', text: 'Cara mengukur sebelum memperbaiki' },
    {
      t: 'p',
      text: 'Jangan mulai dari opini. Ukur dua hal: data lapangan dari pengunjung nyata, dan uji laboratorium untuk reproduksi. Data lapangan yang gratis dan paling relevan adalah laporan Core Web Vitals di Google Search Console — itu angka pengunjung asli Anda, bukan simulasi.',
    },
    {
      t: 'ul',
      items: [
        '**LCP (Largest Contentful Paint)** — elemen terbesar terlihat. Target: di bawah 2,5 detik.',
        '**INP (Interaction to Next Paint)** — respons terhadap ketukan atau klik. Target: di bawah 200 milidetik.',
        '**CLS (Cumulative Layout Shift)** — seberapa banyak tata letak bergeser. Target: di bawah 0,1.',
      ],
    },
    {
      t: 'p',
      text: 'Kalau LCP Anda di atas 4 detik di ponsel, hampir pasti masalahnya ada di gambar hero atau font. Mulai dari sana, bukan dari yang lain.',
    },
    { t: 'h2', text: 'Sepuluh langkah mempercepat website' },
    { t: 'h3', text: '1. Kompres gambar dan sajikan dalam format modern' },
    {
      t: 'p',
      text: 'Foto hero yang diunggah langsung dari kamera bisa 4–8 MB. Setelah dikonversi ke WebP atau AVIF dengan kualitas wajar, ukurannya turun ke 150–300 KB tanpa perbedaan yang terlihat mata. Ini satu-satunya langkah dengan rasio usaha-terhadap-hasil terbaik. Selalu tentukan lebar dan tinggi gambar supaya tata letak tidak bergeser (CLS).',
    },
    { t: 'h3', text: '2. Pakai pemuatan lambat untuk gambar di bawah layar' },
    {
      t: 'p',
      text: 'Gambar pertama harus dimuat segera karena memengaruhi LCP. Gambar lain cukup dimuat saat mendekati area terlihat. Atribut `loading="lazy"` di browser modern hampir selalu cukup — jangan pasang pada gambar hero, karena justru menunda LCP.',
    },
    { t: 'h3', text: '3. Batasi font, dan hosting sendiri' },
    {
      t: 'p',
      text: 'Setiap ketebalan font adalah satu file yang harus diunduh sebelum teks bisa tampil. Dua ketebalan sudah cukup untuk hampir semua website bisnis. Menyajikan font dari domain sendiri menghilangkan satu koneksi tambahan ke pihak ketiga, dan itu terasa di jaringan seluler.',
    },
    { t: 'h3', text: '4. Hapus script pihak ketiga yang tidak dipakai' },
    {
      t: 'p',
      text: 'Chat widget, pixel iklan, heatmap, A/B testing, dan popup biasanya dipasang saat dicoba lalu ditinggalkan. Buka sumber halaman dan hitung berapa domain eksternal yang dimuat. Setiap domain berarti handshake baru. Yang tersisa sebaiknya di bawah lima.',
    },
    { t: 'h3', text: '5. Aktifkan caching di sisi browser dan server' },
    {
      t: 'p',
      text: 'Aset statis seperti gambar, font, dan stylesheet tidak berubah setiap kali halaman dibuka. Beri header cache berumur panjang untuk aset yang punya nama ber-hash, dan cache pendek untuk HTML. Tanpa ini, pengunjung berulang mengunduh hal yang sama berulang kali.',
    },
    { t: 'h3', text: '6. Pakai CDN, terutama untuk pasar Indonesia' },
    {
      t: 'p',
      text: 'Kalau server Anda di Singapura dan pengunjung tersebar di Indonesia, sebagian besar waktu habis di perjalanan jaringan, bukan di pemrosesan. CDN yang punya titik kehadiran di Jakarta memotong latensi ini secara signifikan, dan ini murni konfigurasi — tidak ada perubahan kode.',
    },
    { t: 'h3', text: '7. Tunda JavaScript yang tidak diperlukan saat halaman pertama tampil' },
    {
      t: 'p',
      text: 'Analytics, chat, dan pelacak iklan tidak perlu dieksekusi sebelum pengunjung melihat apa pun. Memuatnya setelah halaman interaktif menjaga LCP dan INP tetap baik. Hati-hati: menunda script yang dipakai untuk render justru merusak halaman.',
    },
    { t: 'h3', text: '8. Hindari penggeseran tata letak' },
    {
      t: 'p',
      text: 'Banner yang muncul setelah halaman tampil, tombol yang bergeser karena font terlambat dimuat, dan gambar tanpa dimensi — semuanya membuat pengunjung salah klik. Sediakan ruang untuk elemen yang akan muncul, dan gunakan `font-display: swap` dengan fallback font yang metriknya mirip.',
    },
    { t: 'h3', text: '9. Rampingkan HTML dan CSS' },
    {
      t: 'p',
      text: 'Halaman yang mengirim 200 KB HTML untuk konten 3.000 kata biasanya membawa CSS framework yang hanya terpakai sepersepuluh. Ini bukan pekerjaan cepat, dan dampaknya lebih kecil dari nomor 1–2. Kerjakan setelah yang lain beres.',
    },
    { t: 'h3', text: '10. Pilih server yang tepat sejak awal' },
    {
      t: 'p',
      text: 'Hosting murah berbagi sumber daya dengan ratusan situs lain. Kalau waktu respons server sudah di atas 500 milidetik sebelum satu byte pun dikirim, tidak ada optimasi frontend yang bisa menutupi. Ini satu-satunya langkah yang butuh biaya tambahan, jadi simpan untuk terakhir dan hanya kalau sembilan langkah sebelumnya belum cukup.',
    },
    { t: 'h2', text: 'Urutan pengerjaan yang masuk akal' },
    {
      t: 'ol',
      items: [
        'Ukur dulu (1 jam). Catat LCP, INP, CLS di ponsel sebelum menyentuh apa pun.',
        'Gambar (2–4 jam). Konversi, kompres, tentukan dimensi. Biasanya ini saja sudah memangkas LCP setengahnya.',
        'Font dan script (2–3 jam). Dua ketebalan font, buang domain eksternal yang mati.',
        'Caching dan CDN (1–2 jam). Konfigurasi, tanpa mengubah kode.',
        'Rampingkan HTML/CSS (opsional, 1–2 hari).',
        'Server atau arsitektur (terakhir).',
      ],
    },
    {
      t: 'quote',
      text: 'Ukur lagi setelah tiap langkah. Kalau satu langkah tidak menggerakkan angkanya, kembalikan dan lanjut ke langkah berikutnya. Optimasi tanpa pengukuran hanya menambah kompleksitas.',
    },
    { t: 'h2', text: 'Kapan memperbaiki tidak lagi masuk akal' },
    {
      t: 'p',
      text: 'Kalau website Anda dibangun di atas page builder yang memuat 30 script, 400 KB CSS, dan tidak bisa menyajikan gambar modern, biaya memperbaikinya bisa melebihi biaya membangun ulang. Aturan praktisnya: kalau skor seluler Anda di bawah 40 setelah semua langkah di atas, bangun ulang halaman utamanya saja — tidak perlu seluruh situs. Landing page baru yang ringan biasanya cukup, dan sisanya bisa menyusul.',
    },
    { t: 'h2', text: 'Kesimpulan' },
    {
      t: 'p',
      text: 'Kecepatan website bukan proyek sekali jalan, tapi kebiasaan. Kompres gambar sebelum mengunggah, jangan pasang script tanpa alasan, dan periksa Core Web Vitals sebulan sekali. Tiga kebiasaan itu menjaga Anda tetap cepat tanpa perlu proyek optimasi besar.',
    },
  ],
}
