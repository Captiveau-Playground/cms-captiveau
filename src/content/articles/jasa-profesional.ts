import type { ArticleDraft } from '@/content/article-blocks'

/**
 * Rewritten: the original was a checklist of nice-to-haves. Now it is a
 * deliverable checklist you can literally use as a contract annex, plus a
 * payment-structure section — the two things people actually search this for.
 */
export const jasaProfesional: ArticleDraft = {
  slug: 'jasa-pembuatan-website-profesional-apa-yang-harus-didapatkan',
  readingTime: 9,
  blocks: [
    {
      t: 'p',
      text: 'Jasa pembuatan website profesional minimal harus memberi Anda lima hal: hak akses penuh atas domain dan hosting, kode sumber atau akun pemilik situs, struktur SEO dasar, versi seluler yang benar-benar diuji, dan masa dukungan pasca-rilis yang tertulis. Kalau salah satu tidak ada, itu bukan harga murah — itu risiko yang Anda tanggung belakangan.',
    },
    {
      t: 'p',
      text: 'Harga penawaran mudah dibandingkan. Yang sulit dibandingkan adalah apa yang sebenarnya Anda terima. Artikel ini menyusunnya menjadi daftar yang bisa Anda bawa ke rapat vendor, atau langsung ditempel sebagai lampiran penawaran.',
    },
    { t: 'h2', text: 'Apa bedanya jasa profesional dan jasa murah?' },
    {
      t: 'p',
      text: 'Bukan dari harga, dan bukan dari tampilan portofolio. Bedanya ada di tiga hal: siapa yang bisa dihubungi enam bulan kemudian, apakah ada dokumen tertulis tentang apa yang dikerjakan, dan apakah ada pengujian sebelum peluncuran. Vendor murah biasanya menghilang setelah pembayaran terakhir — dan Anda menemukan masalahnya justru saat itu.',
    },
    { t: 'h2', text: 'Hal yang wajib Anda dapatkan' },
    { t: 'h3', text: '1. Kepemilikan domain dan hosting atas nama Anda' },
    {
      t: 'p',
      text: 'Domain harus terdaftar dengan email Anda, dan Anda harus memegang kredensial registrar-nya. Ini masalah paling sering terjadi: bisnis berganti vendor lalu tidak bisa memindahkan websitenya karena domain terdaftar atas nama vendor. Minta akses di hari pertama, bukan di akhir proyek.',
    },
    { t: 'h3', text: '2. Akses ke akun pemilik, bukan hanya akun admin' },
    {
      t: 'p',
      text: 'Kalau website memakai CMS, Anda perlu undangan sebagai pemilik atau super admin — bukan akun editor. Hal yang sama berlaku untuk Google Analytics, Google Search Console, dan akun iklan. Tanpa ini, data historis dan properti bisa hilang saat kerja sama berakhir.',
    },
    { t: 'h3', text: '3. Struktur SEO teknis yang benar sejak awal' },
    {
      t: 'p',
      text: 'Ini bukan "jasa SEO" tambahan — ini bagian dasar dari membangun website. Yang harus ada: satu H1 per halaman, meta title dan description terisi, URL bersih tanpa angka acak, sitemap.xml, robots.txt, dan canonical yang benar. Memperbaiki ini setelah situs berjalan jauh lebih mahal daripada mengerjakannya sejak awal.',
    },
    { t: 'h3', text: '4. Performa yang diukur, bukan dijanjikan' },
    {
      t: 'p',
      text: 'Minta hasil Core Web Vitals untuk halaman utama, diukur di ponsel. Angka yang masuk akal: LCP di bawah 2,5 detik dan CLS di bawah 0,1. Vendor yang tidak bisa menunjukkan angka ini kemungkinan tidak pernah mengukurnya.',
    },
    { t: 'h3', text: '5. Pengujian di perangkat nyata' },
    {
      t: 'p',
      text: 'Sebagian besar trafik website bisnis di Indonesia datang dari ponsel kelas menengah, bukan desktop. Pastikan diuji di Android dengan koneksi 4G lambat, bukan hanya di Chrome desktop dengan Wi-Fi kantor. Tanyakan perangkat apa saja yang dipakai untuk pengujian.',
    },
    { t: 'h3', text: '6. Dukungan pasca-rilis dengan batas waktu yang jelas' },
    {
      t: 'p',
      text: 'Minimal 30 hari garansi untuk bug — yaitu hal yang seharusnya berfungsi tapi tidak. Bedakan dari perubahan permintaan, yang wajar ditagih terpisah. Pastikan keduanya tertulis, termasuk berapa lama waktu responsnya.',
    },
    { t: 'h3', text: '7. Dokumentasi serah terima' },
    {
      t: 'p',
      text: 'Dokumen satu-dua halaman yang menjelaskan cara mengubah teks, menambah halaman, mengganti gambar, dan siapa yang dihubungi kalau ada masalah. Kedengarannya sepele sampai Anda perlu memperbarui harga dan ternyata harus menunggu vendor.',
    },
    { t: 'h3', text: '8. Panduan konten dasar' },
    {
      t: 'p',
      text: 'Kalau website akan Anda kelola sendiri, minta setidaknya penjelasan singkat: gambar sebaiknya selebar apa, bagaimana format teks yang baik, dan halaman apa yang tidak boleh dihapus karena sudah terhubung ke menu atau sitemap.',
    },
    { t: 'h3', text: '9. Ketentuan yang jelas soal revisi' },
    {
      t: 'p',
      text: 'Berapa putaran revisi desain yang ditanggung? Apa yang dihitung sebagai revisi dan apa yang dihitung sebagai pekerjaan baru? Perbedaan tafsir di sini adalah sumber paling umum dari tagihan tambahan yang tidak terduga.',
    },
    { t: 'h2', text: 'Dokumen yang harus diminta sebelum membayar' },
    {
      t: 'ul',
      items: [
        '**Lingkup kerja tertulis** — daftar halaman, fitur, dan integrasi. Bukan satu paragraf narasi.',
        '**Jadwal dengan tonggak** — tanggal untuk desain disetujui, pengembangan selesai, dan peluncuran.',
        '**Termin pembayaran** — idealnya tiga tahap dengan porsi terakhir di peluncuran.',
        '**Ketentuan kepemilikan** — pernyataan bahwa kode dan aset menjadi milik Anda setelah pelunasan.',
        '**Ketentuan dukungan** — durasi garansi dan cakupannya.',
      ],
    },
    { t: 'h2', text: 'Cara menilai portofolio dengan benar' },
    {
      t: 'p',
      text: 'Jangan lihat tampilannya saja, karena itu yang paling mudah dipalsukan dengan template. Buka situs klien mereka dan periksa tiga hal: seberapa cepat halaman utamanya di ponsel, apakah ada halaman studi kasus yang menjelaskan masalah dan hasil, dan apakah klien tersebut masih aktif memakai situs itu.',
    },
    {
      t: 'p',
      text: 'Satu hal lagi yang jarang dilakukan orang: tanyakan siapa klien yang boleh dihubungi sebagai referensi. Vendor yang pekerjaannya baik biasanya tidak keberatan. Vendor yang menolak memberi satu nama pun patut dipertanyakan.',
    },
    { t: 'h2', text: 'Tanda peringatan yang sebaiknya membuat Anda mundur' },
    {
      t: 'ul',
      items: [
        'Meminta pembayaran penuh atau lebih dari 50% di muka.',
        'Tidak mau menyebutkan siapa pemilik domain dan hosting.',
        'Menjanjikan peringkat satu Google dalam waktu singkat.',
        'Portofolio berisi situs yang sudah mati atau tidak bisa dibuka.',
        'Tidak ada alamat atau badan usaha yang bisa diverifikasi.',
        'Menolak memasukkan lingkup kerja ke dalam kontrak.',
      ],
    },
    { t: 'h2', text: 'Struktur pembayaran yang wajar' },    {
      t: 'p',
      text: 'Tiga termin dengan porsi terakhir di peluncuran adalah pola yang sehat: sekitar 30% saat mulai, 40% saat desain disetujui, 30% saat situs live. Pola ini menguntungkan kedua pihak — vendor mendapat arus kas, Anda memegang kendali di akhir. Hindari membayar lunas sebelum situs bisa diakses di domain Anda sendiri.',
    },
    { t: 'h2', text: 'Cara membandingkan dua penawaran yang berbeda' },
    {
      t: 'p',
      text: 'Menghadapi dua penawaran dengan selisih harga 100%, jangan langsung melihat angka totalnya. Normalisasi dulu ke satuan yang sama, lalu bandingkan empat baris ini.',
    },
    {
      t: 'ol',
      items: [
        '**Jumlah halaman dan pola layout.** Penawaran yang menyebut "8 halaman" tapi memakai satu pola untuk semuanya bukan pekerjaan 8 halaman.',
        '**Siapa yang mengisi konten.** Kalau Anda yang mengisi, kurangi nilai penawaran itu setara waktu menulis 8 halaman — realistis 1–2 minggu kerja.',
        '**Jumlah putaran revisi desain.** Dua putaran dan lima putaran adalah dua proyek berbeda.',
        '**Isi dukungan pasca-rilis.** Garansi 30 hari dengan respons 2 hari kerja berbeda jauh dari garansi 90 hari dengan respons hari yang sama.',
      ],
    },
    {
      t: 'p',
      text: 'Setelah dinormalisasi, selisih harga yang tadinya terlihat besar biasanya menyusut ke 20–30%. Kalau masih jauh berbeda, tanyakan langsung apa yang tidak dikerjakan oleh penawaran yang lebih murah. Jawabannya hampir selalu ada di salah satu dari empat baris di atas.',
    },
    { t: 'h2', text: 'Yang seharusnya terjadi setelah website live' },
    {
      t: 'p',
      text: 'Peluncuran adalah titik mulai, bukan garis akhir. Tiga hal berikut menentukan apakah website benar-benar bekerja, dan semuanya dikerjakan dalam 30 hari pertama.',
    },
    {
      t: 'ul',
      items: [
        '**Verifikasi Search Console dan Analytics.** Tanpa keduanya, Anda tidak akan pernah tahu halaman mana yang menghasilkan kontak.',
        '**Pengujian formulir dari perangkat lain.** Formulir yang berhasil di laptop sering gagal diam-diam di ponsel, dan Anda baru tahu setelah beberapa minggu tanpa prospek.',
        '**Pemeriksaan setelah 30 hari.** Lihat halaman mana yang paling banyak masuk, lalu perbaiki halaman itu — bukan halaman yang paling Anda sukai.',
      ],
    },
    { t: 'h2', text: 'Kesimpulan' },
    {
      t: 'p',
      text: 'Kalau harus memilih satu hal yang paling menentukan, itu adalah **hak akses**. Website tanpa kepemilikan domain dan akun adalah aset yang bisa hilang kapan saja. Sebelum menandatangani apa pun, pastikan sembilan poin di atas tertulis — bukan dijanjikan secara lisan.',
    },
  ],
}
