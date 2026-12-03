import type { EventData } from "./event-data";
import mpasiPoster from "./mpasi-poster";

// MASTER PAGE: /kelas-mpasi-online is one permanent URL for this class, which runs every month.
// Each new run only changes the details below; the layout, copy and Meta Pixel name stay.
//
// PER RUN, UPDATE:
//   - heroFacts "Jadwal terdekat", `schedule` (one row per session) and `curriculum`. The homepage
//     card reads the dates and the price from here too, so nothing else needs touching.
//   - the order of the sessions and who teaches which one: it changes between runs (Nov: alergi was
//     Sesi 2; Des: alat makan is Sesi 2 and alergi is Sesi 5). Keep `curriculum` (Sesi 1-7) and
//     `schedule` (Sesi 1-7) in the same order, and the expert's name in each curriculum title.
//   - the FAQ answer about e-course vs kelas: it names the month of the run.
//   - priceNow / priceWas / priceBadge / priceNote, ctaPrimary.href when the form changes.
//   - `instructor` if the line-up changes, `testimonials` (real quotes, wording exactly as sent).
//   - the poster: public/og/mpasi-poster.jpg and mpasi-card.jpg carry the dates in the picture,
//     so replace both files for every run.
// KEEP `pixelName` as is, so Meta Ads reporting adds every run up under one event name.
//
// December 2026 run (14-18 & 22-23 Des) comes from "GAIA EVENT: BRIEF KONTEN LANDING PAGE (MPASI)"
// plus the December poster. The brief's "Kurikulum lengkap" was blank: the session order, titles
// and doctors come from the poster, the topics under each session are the ones already on the page.
// Wording that was already live (the casual copy pass) is kept; testimonials follow the brief.
export const MPASI_EVENT: EventData = {
  topbarTag: "Kelas Online",

  heroTag: "Khusus Ayah Bunda Persiapan MPASI",
  heroTitle:
    'Siap memulai MPASI <em class="font-serif-em text-primary">tanpa bingung?</em>',
  // The headline as it was when the page went live, so Meta Ads reporting keeps one event name.
  pixelName: "Siap memulai MPASI tanpa bingung?",
  heroLead:
    "Di kelas ini, Ayah Bunda akan belajar langkah demi langkah agar proses makan Si Kecil lebih tenang, terarah, dan menyenangkan.",

  heroFacts: [
    { k: "Format", v: "Online · Praktik" },
    { k: "Durasi", v: "7 Sesi (±7 jam)" },
    { k: "Lokasi", v: "Via Zoom Meeting" },
    { k: "Jadwal terdekat", v: "14–18 & 22–23 Desember 2026" },
  ],
  heroImage: mpasiPoster.url,

  priceNow: "Rp 175.000",
  priceWas: "Rp 350.000",
  priceBadge: "Hemat 50%",
  priceNote:
    'Harga untuk 7x sesi online. Pakai kode <code>DISKON50GAIA</code> saat checkout.',

  ctaPrimary: {
    label: "Daftar & Amankan Kursi",
    href: "https://gaia.orderonline.id/mpasi-fundamental?form=6655b041376307684204a207",
  },
  ctaSecondary: {
    label: "Tanya dulu via WhatsApp",
    href: "https://wa.me/6281219596828?text=Halo%20Gaia%2C%20saya%20mau%20tanya%20tentang%20Kelas%20MPASI",
  },
  heroTrust: "Kuota tiap sesi terbatas · Dilengkapi materi & rekaman Zoom setiap sesi",
  heroReassure: "Baca dulu aja, nggak perlu langsung daftar.",
  heroScrollHint: "Lihat dulu apa yang kamu pelajari",

  bridge:
    'Fase MPASI sering jadi momen yang membingungkan, mulai dari menu pertama, mengenali alergi, sampai memahami tekstur yang sesuai usia. Lewat kelas ini, Ayah Bunda belajar bertahap tentang nutrisi bayi, menyusun menu seimbang, dan <em class="font-serif-em text-accent">membangun pengalaman makan yang menyenangkan</em> bagi Si Kecil.',

  learn: [
    {
      ico: "📘",
      h: "Panduan MPASI dasar sesuai WHO, IDAI & UNICEF",
      p: "Manfaat MPASI, kapan mulai, strategi pemberian, komposisi MPASI & ASI, serta feeding rules.",
    },
    {
      ico: "🥄",
      h: "Alat makan & stimulasi skill makan",
      p: "Mengenal alat makan anak serta perkembangan motorik halus dan oromotor.",
    },
    {
      ico: "📝",
      h: "Menyusun menu & jadwal MPASI",
      p: "Cara menyusun menu dan jadwal MPASI yang efektif untuk usia 6–24 bulan.",
    },
    {
      ico: "😋",
      h: "Happy Eating: pemberian makan minim trauma",
      p: "Cara kreatif dan seru mengenalkan makanan supaya pengalaman makan menyenangkan.",
    },
    {
      ico: "🥜",
      h: "Deteksi dini & atasi alergi makanan",
      p: "Alergi makanan pada anak yang wajib diketahui orang tua, dan cara penanganannya.",
    },
    {
      ico: "🍲",
      h: "Menu snack & menu BB Booster",
      p: "Inspirasi bahan dan resep menu booster berat badan untuk Si Kecil.",
    },
    {
      ico: "✅",
      h: "Koreksi tekstur MPASI dari peserta",
      p: "Ayah Bunda bisa kirim foto tekstur MPASI buatan sendiri dan dikoreksi langsung oleh dokter.",
    },
  ],

  curriculum: [
    {
      ses: "Sesi 1",
      title: "Panduan Dasar MPASI sesuai WHO, IDAI, UNICEF (dr. Diadra Annisa, Sp.A)",
      items: [
        "Manfaat pemberian MPASI",
        "Kapan waktu yang tepat memulai MPASI",
        "Strategi pemberian MPASI",
        "Komposisi MPASI & peran ASI",
        "Feeding rules sesuai WHO, IDAI, UNICEF",
      ],
    },
    {
      ses: "Sesi 2",
      title: "Alat Makan & Stimulasi Skill Makan (dr. Fatimah Hidayati, Sp.A)",
      items: [
        "Mengenal alat makan anak",
        "Perkembangan motorik halus & oromotor",
        "Stimulasi makan mandiri",
      ],
    },
    {
      ses: "Sesi 3",
      title: "Menyusun Menu & Jadwal MPASI 6–24 Bulan (dr. Tiara Nurlita Sari, M.Sc., Sp.A)",
      items: [
        "Contoh menu MPASI per kelompok usia",
        "Variasi karbohidrat, protein, sayur & lemak tambahan",
        "Tips meal prep mingguan",
      ],
    },
    {
      ses: "Sesi 4",
      title: "Happy Eating: Pemberian Makan Minim Trauma (dr. Kisyana Fiesa Katurangganin, M.K.M., CBC)",
      items: [
        "Pemberian makan minim trauma",
        "Cara kreatif mengenalkan makanan baru",
        "Membangun rutinitas makan yang menyenangkan",
      ],
    },
    {
      ses: "Sesi 5",
      title: "Deteksi Dini & Atasi Alergi Makanan saat MPASI (dr. Dicky Adrian Tedja, Sp.A)",
      items: [
        "Mengenali tanda alergi makanan",
        "Jenis alergen umum pada bayi",
        "Cara penanganan reaksi alergi",
        "Kapan harus ke dokter",
      ],
    },
    {
      ses: "Sesi 6",
      title: "Menu Snack & BB Booster MPASI (dr. Fatimah Hidayati, Sp.A)",
      items: [
        "Prinsip menu BB booster",
        "Contoh bahan & resep snack",
        "Tips konsistensi pemberian",
      ],
    },
    {
      ses: "Sesi 7",
      title: "Koreksi Tekstur MPASI dari Peserta (dr. Tiara Nurlita Sari, M.Sc., Sp.A)",
      items: [
        "Cara mengirim foto tekstur MPASI",
        "Koreksi langsung dari dokter",
        "Tips memperbaiki tekstur sesuai usia",
      ],
    },
  ],

  diff: [
    {
      h: "Dibimbing pakar berpengalaman",
      p: "Materi disampaikan oleh para pakar dengan pengalaman lebih dari 5 tahun di bidangnya.",
    },
    {
      h: "Q&A langsung bersama pakar",
      p: "Tanyakan langsung masalah MPASI yang Ayah Bunda alami selama sesi kelas.",
    },
    {
      h: "Akses rekaman 6 bulan",
      p: "Putar ulang seluruh materi kelas kapan saja sesuai kebutuhan belajar Ayah Bunda.",
    },
  ],
  diffEyebrow: "Kenapa Kelas Ini Beda",
  diffTitle: "Bukan cuma nonton, kamu bisa langsung tanya & dikoreksi",
  diffSub: "Hal yang tidak bisa kamu dapat dari video atau artikel di internet.",

  schedule: [
    { d: "Senin, 14 Des 2026 (Sesi 1)", t: "19.00–20.00 WIB", status: "open", month: "Desember 2026" },
    { d: "Selasa, 15 Des 2026 (Sesi 2)", t: "19.00–20.00 WIB", status: "open", month: "Desember 2026" },
    { d: "Rabu, 16 Des 2026 (Sesi 3)", t: "19.00–20.00 WIB", status: "open", month: "Desember 2026" },
    { d: "Kamis, 17 Des 2026 (Sesi 4)", t: "19.00–20.00 WIB", status: "open", month: "Desember 2026" },
    { d: "Jumat, 18 Des 2026 (Sesi 5)", t: "20.00–21.00 WIB", status: "open", month: "Desember 2026" },
    { d: "Selasa, 22 Des 2026 (Sesi 6)", t: "19.00–20.00 WIB", status: "open", month: "Desember 2026" },
    { d: "Rabu, 23 Des 2026 (Sesi 7)", t: "19.00–20.00 WIB", status: "open", month: "Desember 2026" },
  ],
  venue: "Online via Zoom Meeting · Bisa diikuti dari seluruh Indonesia. Link akan dikirim setelah pendaftaran.",

  instructor: [
    {
      ico: "👩‍⚕️",
      name: "dr. Diadra Annisa, Sp.A",
      role: "Dokter Spesialis Anak",
      bio: "Staf Divisi Alergi Imunologi Departemen Ilmu Kesehatan Anak FKUI-RSCM.",
    },
    {
      ico: "👩‍⚕️",
      name: "dr. Fatimah Hidayati, Sp.A",
      role: "Dokter Spesialis Anak",
      bio: "Dalam pendidikan Dokter Subspesialis Respirologi - Ilmu Kesehatan Anak.",
    },
    {
      ico: "👩‍⚕️",
      name: "dr. Tiara Nurlita Sari, M.Sc., Sp.A",
      role: "Dokter Spesialis Anak",
      bio: "Ahli menangani kesehatan dan tumbuh kembang anak, serta melayani konsultasi laktasi.",
    },
    {
      ico: "🩺",
      name: "dr. Kisyana Fiesa Katurangganin, M.K.M., CBC",
      role: "Dokter dan Konselor Menyusui",
      bio: "Praktisi MPASI dan Konselor Menyusui serta Anggota AIMI Jawa Barat.",
    },
    {
      ico: "👨‍⚕️",
      name: "dr. Dicky Adrian Tedja, Sp.A",
      role: "Dokter Spesialis Anak",
      bio: "Menangani kesehatan anak sejak lahir hingga usia remaja (0–18 tahun).",
    },
  ],

  // Real participant quotes: wording exactly as in the brief ("..", "kalo", "dapet" and all). Do not edit.
  testimonials: [
    {
      stars: 5,
      ico: "👩",
      name: "Bunda Belle Shafira",
      meta: "New Mom",
      quote:
        "Kelasnya bermanfaat banget, apalagi ada group sharingnya antar ibu-ibu.. jadi ada insight baru terus tentang MPASI. Memang kalo jadi orang tua itu everyday learning.",
    },
    {
      stars: 5,
      ico: "👩",
      name: "Bunda Febria Laras",
      meta: "Ibu anak 2 · Working Mom",
      quote:
        "Bener-bener nambah ilmu MPASI banget, dapet tips masak menu utama dan cemilan BB Booster juga.",
    },
    {
      stars: 5,
      ico: "👩",
      name: "Bunda Cahya",
      meta: "Mom, Medan",
      quote:
        "Baru tau ternyata jadwal makan, tidur, main anak yang nggak teratur & mood orang tua itu bisa jadi penyebab anak GTM. Buat mom yang masih bergelut dengan GTM, coba daftar kelas MPASI dari Gaia ini. Ilmunya bener bener bagus.",
    },
  ],

  bonus: [
    { ico: "📄", h: "Modul Materi PDF", p: "Modul tiap materi dalam bentuk PDF, bisa diunduh & disimpan." },
    { ico: "🎥", h: "Rekaman video Zoom", p: "Rekaman kelas bisa diakses selama 6 bulan." },
    { ico: "🙋‍♀️", h: "Sesi tanya jawab", p: "Ayah Bunda bisa bertanya langsung soal MPASI saat sesi Zoom berlangsung." },
    { ico: "👥", h: "Group sharing", p: "WhatsApp group untuk bunda-bunda sharing sesuai usia (milestone) anak." },
  ],

  recapTitle: "Siap memulai MPASI tanpa bingung?",
  recapSub: "Daftar sekarang dan mulai persiapan MPASI dengan lebih percaya diri.",

  faq: [
    {
      q: "Kalau terlewat kelasnya gimana?",
      a: "Ayah Bunda akan tetap dapat materi dan rekaman Zoom yang akan di-share di group kelas bila sudah tersedia.",
    },
    {
      q: "Bedanya e-course dan kelas saja apa?",
      a: "Bila hanya ingin mengikuti kelas Fundamental MPASI Desember 2026, pilih 'Kelas Intensif Kupas Tuntas Persiapan MPASI Desember 2026' (Rp 175.000). Bila memilih bundling 'Kelas Intensif MPASI 7 hari + 2 E-course MPASI' (Rp 275.000), Ayah Bunda dapat: 1 Kelas Intensif Desember 2026, 1 E-course MPASI Sehat dr. Tiwi, dan 1 E-course MPASI Anak Susah Makan dr. Frecillia. Untuk E-course, metode belajarnya via video learning yang bisa diakses fleksibel selama 12 bulan (tidak live Zoom).",
    },
    {
      q: "Apakah akan dapat resep menu MPASI?",
      a: "Ya, tersedia resep menu MPASI dari Kemenkes dan dari Gaia yang akan kami berikan.",
    },
    {
      q: "Apakah ada group sharing?",
      a: "Tersedia group sharing antar orang tua sesuai usia anak, yang bisa Bunda ikuti setelah kelas selesai.",
    },
    {
      q: "Anakku sudah MPASI saat kelas berlangsung, masih relevan?",
      a: "Bisa banget, Bunda. Pembahasan dimulai dari dasar hingga tips lanjutan seperti penyusunan snack BB booster, panduan alat makan, hingga cara meminimalisir GTM pada anak.",
    },
  ],
};