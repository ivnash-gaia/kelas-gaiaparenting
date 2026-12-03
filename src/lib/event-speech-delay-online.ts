import type { EventData } from "./event-data";
import speechDelayPoster from "./speech-delay-poster";

// MASTER PAGE: /kelas-speech-delay-anak-online is one permanent URL for this class. Each new run
// only changes the details below; the layout, copy and Meta Pixel name stay.
//
// PER RUN, UPDATE:
//   - heroFacts "Jadwal terdekat" and `schedule` (dates, times, status). The homepage card reads
//     the dates and the price from here too, so nothing else needs touching.
//   - priceNow / priceWas / priceBadge / priceNote (the Handuk Libby giveaway in `bonus` belongs
//     to the 8-9 Des 2026 run; update or remove it when that run is over).
//   - the poster: public/og/speech-delay-poster.jpg and speech-delay-card.jpg carry the dates
//     and the price in the picture, so replace both files for every run.
//   - ctaPrimary.href when the orderonline.id form changes.
//   - `instructor` and the expert name in each curriculum title, if the line-up changes.
//   - `testimonials`: real quotes only (empty now, so the section stays hidden).
// KEEP `pixelName` as is, so Meta Ads reporting adds every run up under one event name.
//
// First run (8-9 Des 2026) comes from "GAIA EVENT: BRIEF KONTEN LANDING PAGE, Kelas Speech Delay
// Online". Copy follows the brief. Small edits only:
//   - which doctor teaches which session comes from the poster (the brief does not say);
//   - the session time 19.00-20.00 WIB comes from the poster (the brief only has 19.00);
//   - confirmed by the team on 3 Des 2026, where the brief and the poster disagreed: the class is
//     for children aged 3 bulan-3 tahun (not "0-5 tahun"), and each session is 60 minutes, so
//     "Durasi" is 2 Sesi, ±2 jam (not the brief's "±4 jam");
//   - the two testimonials in the brief were left out on request, so the section is hidden;
//   - "diffTitle" and "diffSub" are not in the brief and were written from its three points.
export const SPEECH_DELAY_ONLINE_EVENT: EventData = {
  topbarTag: "Kelas Online",

  heroTag: "Kelas Online · Anak 3 Bulan–3 Tahun",
  heroTitle:
    'Setiap Anak Punya Waktu Bicara yang Berbeda, <em class="font-serif-em text-primary">Kenali Perkembangannya Sejak Dini</em>',
  // The class name, so Meta Ads reporting keeps one stable event name even if the headline is reworded.
  pixelName: "Kelas Kenali dan Cegah Speech Delay",
  heroLead:
    "Di kelas ini, Ayah Bunda akan belajar mengenali tahapan perkembangan bahasa dan bicara anak, memahami tanda awal speech delay, serta mengetahui cara mencegah dan menanganinya bersama Dokter Anak.",

  heroFacts: [
    { k: "Format", v: "Online" },
    { k: "Durasi", v: "2 Sesi (±2 jam)" },
    { k: "Lokasi", v: "Zoom Meeting" },
    { k: "Jadwal terdekat", v: "8–9 Des 2026" },
  ],
  heroImage: speechDelayPoster.url,

  priceNow: "Rp 135.000",
  priceWas: "Rp 150.000",
  priceBadge: "Hemat 10%",
  priceNote: "Dapatkan diskon 10% khusus pendaftar hari ini!",

  ctaPrimary: {
    label: "Daftar & Amankan Kursi",
    href: "https://gaia.orderonline.id/perkembangan-bahasa-anak-dan-speech-delay-2-2?form=6b0e8b5d88a98747530b870d",
  },
  ctaSecondary: {
    label: "Tanya dulu via WhatsApp",
    href: "https://wa.me/6281219596828?text=Halo%20Gaia%2C%20saya%20mau%20tanya%20tentang%20Kelas%20Speech%20Delay",
  },
  heroTrust: "Kuota tiap sesi terbatas · Akses rekaman kelas selama 6 bulan",
  heroReassure: "Baca dulu aja, nggak perlu langsung daftar.",
  heroScrollHint: "Lihat dulu apa yang kamu pelajari",

  bridge:
    'Si kecil belum banyak bicara atau kemampuan bicaranya belum sesuai dengan usianya? Kapan orang tua perlu mulai waspada terhadap tanda speech delay?<br /><br />Di kelas ini, Ayah Bunda akan belajar memahami tahapan perkembangan bahasa dan bicara anak, mengenali tanda-tanda speech delay sejak dini, serta mengetahui cara memberikan <em class="font-serif-em text-accent">stimulasi yang tepat bersama Dokter Anak.</em>',

  learn: [
    {
      ico: "🗣️",
      h: "Memahami Perkembangan Bahasa dan Bicara Anak",
      p: "Pahami perbedaan bahasa, bicara, dan komunikasi, kenali tahapan perkembangan sesuai usia, serta pelajari stimulasi yang tepat dan tanda keterlambatan bicara yang perlu diwaspadai.",
    },
    {
      ico: "🔎",
      h: "Deteksi Dini, Penanganan, dan Stimulasi Speech Delay",
      p: "Kenali penyebab keterlambatan bicara, pahami kapan anak perlu diperiksakan dan mengenal terapi wicara, serta pelajari stimulasi bahasa dan bicara yang bisa dilakukan di rumah.",
    },
  ],

  curriculum: [
    {
      ses: "Sesi 1",
      title: "Mengenal Tahapan Perkembangan Bahasa dan Bicara Anak (dr. Fatimah Hidayati, Sp.A)",
      items: [
        "Perbedaan Bahasa, Bicara, dan Komunikasi",
        "Tahapan Perkembangan Bahasa dan Bicara Sesuai Usia",
        "Stimulasi Perkembangan Bahasa dan Bicara Sesuai Tahapan Usia",
        "Red Flag Perkembangan Bahasa dan Bicara yang Perlu Dipantau",
      ],
    },
    {
      ses: "Sesi 2",
      title: "Speech Delay pada Anak: Deteksi Dini, Terapi, dan Stimulasi di Rumah (dr. Tiara Nurlita Sari, M.Sc., Sp.A)",
      items: [
        "Penyebab Keterlambatan Bicara pada Anak",
        "Kapan Anak Perlu Diperiksakan dan ke Mana Harus Berkonsultasi?",
        "Mengenal Terapi Wicara dan Prosesnya",
        "Meluruskan Salah Kaprah Seputar Stimulasi Oromotor",
        "Stimulasi Bahasa dan Bicara 15 Menit Sehari di Rumah",
        "Cara Memantau Kemajuan Perkembangan Bicara Anak",
      ],
    },
  ],

  diff: [
    {
      h: "Materi lengkap & praktis",
      p: "Pelajari tahapan perkembangan bahasa dan bicara anak, kenali tanda speech delay sejak dini, serta pahami cara memberikan stimulasi dan memantau perkembangan bicara anak di rumah.",
    },
    {
      h: "Q&A Bersama Ahli",
      p: "Ayah Bunda dapat bertanya langsung kepada Dokter Anak saat sesi Zoom berlangsung seputar perkembangan bicara si kecil, tanda keterlambatan bicara, dan hal-hal yang perlu diperhatikan.",
    },
    {
      h: "Akses Rekaman 6 Bulan",
      p: "Ayah Bunda mendapatkan rekaman video kelas sehingga materi dapat dipelajari kembali kapan saja setelah sesi selesai.",
    },
  ],
  diffEyebrow: "Kenapa Kelas Ini Beda",
  diffTitle: "Belajar langsung dari Dokter Anak, dan bisa bertanya saat live",
  diffSub: "Materi lengkap, sesi tanya jawab, dan rekaman yang bisa diputar ulang kapan saja.",

  schedule: [
    { d: "Selasa, 8 Des 2026 (Sesi 1)", t: "19.00–20.00 WIB", status: "few", month: "Desember 2026" },
    { d: "Rabu, 9 Des 2026 (Sesi 2)", t: "19.00–20.00 WIB", status: "few", month: "Desember 2026" },
  ],
  venue: "Online via Zoom Meeting",

  instructor: [
    {
      ico: "👩‍⚕️",
      name: "dr. Fatimah Hidayati, Sp.A",
      role: "Dokter Spesialis Anak",
      bio: "Dalam pendidikan dokter subspesialis Respirologi, Ilmu Kesehatan Anak.",
    },
    {
      ico: "👩‍⚕️",
      name: "dr. Tiara Nurlita Sari, M.Sc., Sp.A",
      role: "Dokter Spesialis Anak",
      bio: "Ahli dalam menangani masalah kesehatan, MPASI dan tumbuh kembang anak.",
    },
  ],

  // No testimonials for this class yet (the brief's two quotes were left out on request).
  // EventPage hides the section when this list is empty. Real quotes only, never placeholders.
  testimonials: [],

  bonus: [
    { ico: "📚", h: "Modul Materi PDF", p: "Terdapat modul dari masing-masing materi berbentuk PDF." },
    { ico: "📹", h: "Rekaman Video Zoom", p: "Tersedia rekaman kelas yang bisa diakses selama 6 bulan." },
    {
      ico: "🙋‍♀️",
      h: "Sesi Tanya Jawab",
      p: "Ayah Bunda bisa bertanya langsung seputar perkembangan bicara dan speech delay anak saat sesi Zoom berlangsung.",
    },
    {
      ico: "👥",
      h: "Group Sharing",
      p: "Tersedia WhatsApp group untuk bunda-bunda saling sharing sesuai usia (milestone) anak.",
    },
    { ico: "🎁", h: "Hadiah Handuk Libby", p: "3 peserta beruntung mendapatkan Handuk Libby." },
  ],

  recapTitle: "Sudahkah Ayah Bunda Mengenali Tanda Speech Delay pada Si Kecil?",
  recapSub:
    "Pelajari tahapan perkembangan bahasa dan bicara anak, kenali tanda keterlambatan sejak dini, serta cara memberikan stimulasi yang tepat untuk mendukung kemampuan komunikasinya.",

  faq: [
    {
      q: "Kalau terlewat kelasnya gimana?",
      a: "Ayah Bunda akan tetap dapat materi dan rekaman Zoom yang akan di-share di group kelas bila sudah tersedia.",
    },
    {
      q: "Kelasnya bisa diikuti usia anak berapa?",
      a: "Kelasnya bisa diikuti oleh orang tua dengan usia anak 3 bulan–3 tahun. Materi yang dibahas relevan dengan usia anak 3 bulan–3 tahun.",
    },
    {
      q: "Apakah praktisi/guru PAUD bisa ikut kelasnya?",
      a: "Tetap bisa join kelasnya ya. Materinya bersifat general/umum, bisa diikuti oleh orang tua maupun praktisi/guru.",
    },
    {
      q: "Apakah ada group sharing?",
      a: "Tersedia group sharing antar orang tua sesuai dengan usia anak.",
    },
  ],
};
