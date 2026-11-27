import type { ArticleDraft } from '@/content/article-blocks'

/**
 * Rewritten for 2026: the original was ~690 words and competed directly with
 * agency pricing pages that run 2.000+ words. Added the buckets people actually
 * search for (per jenis website), the recurring cost that is usually omitted,
 * and a negotiation section that only makes sense if you know the numbers.
 */
export const biayaBudget2026: ArticleDraft = {
  slug: 'biaya-pembuatan-website-indonesia-panduan-budget-2026',
  readingTime: 9,
  blocks: [
    {
      t: 'p',
      text: 'Biaya pembuatan website di Indonesia tahun 2026 berkisar **Rp 1,8 juta sampai Rp 50 juta**, tergantung jenis website dan siapa yang mengerjakan. Landing page satu halaman mulai Rp 1,9 juta, website company profile Rp 3,4 juta–9,5 juta, e-commerce Rp 27 juta–50 juta. Angka ini adalah harga jadi, bukan estimasi kasar.',
    },
    {
      t: 'p',
      text: 'Yang membuat anggaran membengkak biasanya bukan harga pembuatan, melainkan biaya yang tidak masuk hitungan awal: domain, hosting, email korporat, dan perawatan bulanan. Artikel ini memecah ketiganya supaya Anda bisa menyusun budget sekali jadi — bukan menambah-nambah setiap kali ada kejutan.',
    },
    { t: 'h2', text: 'Berapa biaya pembuatan website di Indonesia?' },
    {
      t: 'p',
      text: 'Untuk memudahkan, website dibagi menjadi empat jenis. Harga di bawah adalah rentang pasar untuk pekerjaan profesional oleh tim studio, bukan freelance pemula dan bukan agensi multinasional.',
    },
    {
      t: 'ul',
      items: [
        '**Landing page (1 halaman)** — Rp 1,9 juta sampai Rp 3,9 juta. Satu halaman panjang dengan fokus konversi: hero, penawaran, bukti, formulir.',
        '**Company profile (5–8 halaman)** — Rp 3,5 juta sampai Rp 9,5 juta. Profil perusahaan, layanan, portofolio, kontak, plus struktur SEO dasar.',
        '**E-commerce** — Rp 27 juta sampai Rp 50 juta. Katalog, keranjang, pembayaran, ongkir, manajemen pesanan, dan integrasi stok.',
        '**Aplikasi web / dashboard** — Rp 6 juta ke atas, sangat tergantung jumlah alur dan integrasi. Angka ini naik cepat kalau ada login, hak akses berjenjang, dan laporan.',
      ],
    },
    {
      t: 'p',
      text: 'Perlu dicatat: rentang harga yang jauh (misalnya Rp 3,5 juta vs Rp 9,5 juta untuk company profile) bukan karena vendornya berbeda jauh kualitasnya. Bedanya ada di jumlah halaman, kualitas copywriting, kedalaman riset, dan apakah desainnya dibuat khusus atau memakai template.',
    },
    { t: 'h2', text: 'Apa saja yang menentukan biaya?' },
    {
      t: 'p',
      text: 'Lima faktor berikut menjelaskan hampir semua variasi harga yang Anda temui saat membandingkan penawaran.',
    },
    {
      t: 'ol',
      items: [
        '**Jumlah halaman dan variasi layout.** Sepuluh halaman dengan lima pola tata letak tidak sama dengan sepuluh halaman dengan sepuluh pola berbeda. Yang kedua butuh waktu desain berkali lipat.',
        '**Desain khusus vs template.** Template memotong 40–60% waktu desain, tapi membawa batasan: struktur yang tidak selalu cocok dengan isi, dan tampilan yang mirip dengan bisnis lain.',
        '**Copywriting.** Ini yang paling sering dipangkas dan paling mahal akibatnya. Website dengan teks hasil salin-tempel dari brosur biasanya tidak menghasilkan prospek.',
        '**Integrasi pihak ketiga.** Payment gateway, sistem ERP, WhatsApp Business API, CRM. Setiap integrasi menambah pekerjaan pengujian yang tidak terlihat.',
        '**Siapa yang mengerjakan.** Freelance perorangan di bawah Rp 3 juta biasanya memakai template dan tanpa dukungan pasca-rilis. Studio dengan tim menanggung biaya tetap, sehingga harganya lebih tinggi — tapi ada yang bisa dihubungi enam bulan kemudian.',
      ],
    },
    { t: 'h2', text: 'Biaya yang sering tidak dihitung' },
    {
      t: 'p',
      text: 'Ini bagian yang membuat orang merasa "kok totalnya jadi dua kali lipat". Semua angka di bawah adalah biaya berjalan, terpisah dari biaya pembuatan.',
    },
    {
      t: 'ul',
      items: [
        '**Domain** — Rp 150 ribu sampai Rp 300 ribu per tahun untuk .id, sekitar Rp 150 ribu untuk .com.',
        '**Hosting / server** — Rp 300 ribu sampai Rp 1,5 juta per tahun untuk website profil. Naik signifikan kalau trafiknya besar atau ada aplikasi.',
        '**Email korporat** — Google Workspace sekitar Rp 128 ribu per user per bulan, Microsoft 365 sekitar Rp 64 ribu per user per bulan. Untuk tim lima orang, ini Rp 320 ribu–640 ribu per bulan.',
        '**Perawatan bulanan** — pembaruan keamanan, pemantauan uptime, backup, dan perbaikan kecil. Layanan seperti ini biasanya Rp 499 ribu per bulan ke atas.',
        '**Sertifikat SSL** — gratis kalau memakai Cloudflare atau Let\'s Encrypt. Jangan mau membayar mahal untuk ini.',
      ],
    },
    {
      t: 'quote',
      text: 'Aturan praktis: siapkan 15–25% dari biaya pembuatan sebagai anggaran tahun pertama untuk domain, hosting, email, dan perawatan. Website yang dibiarkan tanpa pembaruan akan rusak dalam 12–18 bulan.',
    },
    { t: 'h2', text: 'Template atau custom: selisih biayanya berapa?' },
    {
      t: 'p',
      text: 'Template berbayar (ThemeForest dan sejenisnya) berkisar Rp 500 ribu sampai Rp 1,5 juta. Menambah jasa pasang dan penyesuaian, totalnya bisa Rp 3 juta sampai Rp 8 juta. Untuk landing page sederhana, ini pilihan yang masuk akal.',
    },
    {
      t: 'p',
      text: 'Website custom di sisi lain mulai Rp 1,9 juta untuk satu halaman, karena yang dibayar adalah struktur yang dirancang untuk isi Anda, bukan template yang harus diakali. Untuk company profile dengan kebutuhan SEO dan konten yang akan terus bertambah, selisih biaya custom biasanya tertutup dalam 6–12 bulan dari sisi biaya perawatan yang lebih rendah dan performa yang lebih baik.',
    },
    {
      t: 'p',
      text: 'Yang justru mahal adalah kombinasi terburuk: template dengan kustomisasi berlebihan. Anda membayar harga mendekati custom, tapi tetap mewarisi batasan template — termasuk kode yang berat dan struktur heading yang sulit diperbaiki untuk SEO.',
    },
    { t: 'h2', text: 'Cara menyusun budget yang tidak bengkak' },
    {
      t: 'ol',
      items: [
        '**Tentukan tujuan tunggal dulu.** "Biar ada website" bukan tujuan. "Mendapat 20 permintaan penawaran per bulan" adalah tujuan — dan itu menentukan apakah Anda butuh 3 halaman atau 12.',
        '**Pisahkan fase 1 dan fase 2.** Bangun yang paling penting dulu, tambahkan fitur setelah ada data penggunaan. Memotong fase 2 di awal jauh lebih murah daripada membongkar yang sudah jadi.',
        '**Minta rincian per komponen, bukan harga paket.** Penawaran yang hanya menyebut satu angka tidak bisa dibandingkan. Minta rincian desain, pengembangan, konten, dan pengujian.',
        '**Hitung biaya tiga tahun, bukan satu.** Website adalah biaya berulang. Selisih Rp 2 juta di awal bisa tidak berarti apa-apa dibanding selisih Rp 500 ribu per bulan selama tiga tahun.',
        '**Sisakan 10% sebagai dana perubahan.** Hampir selalu ada permintaan tambahan di tengah jalan. Anggaran yang habis tepat di angka penawaran akan memaksa Anda menunda peluncuran.',
      ],
    },
    { t: 'h2', text: 'Kesalahan yang paling mahal saat negosiasi' },
    {
      t: 'ul',
      items: [
        '**Memilih penawaran termurah tanpa membaca lingkup kerja.** Harga setengah biasanya berarti setengah pekerjaan — dan sisanya ditagih sebagai "permintaan tambahan".',
        '**Tidak meminta hak akses.** Pastikan domain, hosting, dan akun analytics didaftarkan atas nama Anda sejak hari pertama. Ini bukan soal curiga, ini soal keberlangsungan bisnis.',
        '**Menunda konten.** Waktu pengerjaan paling sering molor karena teks dan foto belum siap, bukan karena pengembangnya lambat. Konten yang siap sebelum desain dimulai memotong 2–3 minggu.',
        '**Membayar penuh di muka.** Struktur yang wajar adalah 30% saat mulai, 40% saat desain disetujui, 30% saat peluncuran.',
      ],
    },
    { t: 'h2', text: 'Pertanyaan yang sering muncul' },
    { t: 'h3', text: 'Apakah harga pembuatan website sudah termasuk copywriting?' },
    {
      t: 'p',
      text: 'Tidak selalu. Banyak penawaran hanya menyediakan tata letak, sedangkan teks diisi sendiri oleh klien. Tanyakan eksplisit: apakah copywriting termasuk, dan berapa revisi yang ditanggung. Kalau tidak termasuk, siapkan waktu tambahan 1–2 minggu untuk menulis sendiri.',
    },
    { t: 'h3', text: 'Berapa lama pengerjaan website company profile?' },
    {
      t: 'p',
      text: 'Dua sampai empat minggu untuk 5–8 halaman dengan konten yang sudah siap. Kalau konten harus dibuat dari nol, tambahkan 1–2 minggu. Landing page satu halaman biasanya 1–2 minggu.',
    },
    { t: 'h3', text: 'Apakah bisa mencicil atau membayar bertahap?' },
    {
      t: 'p',
      text: 'Hampir semua studio memakai skema termin, umumnya tiga tahap. Yang perlu diwaspadai justru sebaliknya: vendor yang meminta pembayaran penuh di awal. Itu menghilangkan daya tawar Anda kalau hasilnya tidak sesuai.',
    },
    { t: 'h3', text: 'Kalau anggaran saya di bawah Rp 2 juta, apa pilihannya?' },
    {
      t: 'p',
      text: 'Realistis: bangun satu landing page dulu, ukur hasilnya, baru kembangkan. Satu halaman yang dikerjakan dengan benar hampir selalu menghasilkan lebih banyak prospek daripada lima halaman yang setengah jadi. Yang tidak disarankan adalah memaksakan company profile lengkap dengan anggaran di bawah Rp 2 juta — hasilnya akan template tanpa pembeda.',
    },
    { t: 'h2', text: 'Kesimpulan' },
    {
      t: 'p',
      text: 'Kalau Anda hanya butuh satu angka untuk dibawa ke rapat anggaran: **siapkan Rp 4 juta sampai Rp 8 juta untuk website company profile yang layak, plus sekitar Rp 1,5 juta per tahun untuk domain, hosting, email, dan perawatan.** Di bawah itu, yang Anda beli adalah template tanpa pembeda. Di atas Rp 10 juta, pastikan ada riset, copywriting, dan strategi konten yang jelas — kalau tidak, Anda membayar desain mahal untuk isi yang sama.',
    },
  ],
}
