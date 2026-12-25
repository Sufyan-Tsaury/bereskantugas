export const WHATSAPP_NUMBER = "6283183894058";
export const WHATSAPP_DISPLAY = "+62 831-8389-4058";
export const INSTAGRAM_URL = "https://instagram.com/bereskantugas";
export const INSTAGRAM_HANDLE = "@bereskantugas";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortLabel: string;
  category: "dokumen" | "digital";
  categoryLabel: string;
  marqueeImage: string;
  summary: string;
  description: string;
  deliverables: string[];
  outputFormat: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "artikel",
    title: "Artikel",
    shortLabel: "ARTIKEL",
    category: "dokumen",
    categoryLabel: "Dokumen & Akademik",
    marqueeImage: "/marquee/1.webp",
    summary: "Penyusunan & penyuntingan artikel ilmiah, populer, atau opini terstruktur.",
    description:
      "Bantu menyusun, merapikan alur argumen, hingga menyunting artikel ilmiah maupun populer agar enak dibaca, koheren, dan sesuai kaidah bahasa.",
    deliverables: [
      "Struktur pendahuluan, pembahasan, dan penutup yang mengalir rapi",
      "Penyesuaian gaya bahasa akademik atau semi-populer sesuai kebutuhan",
      "Cek konsistensi istilah, ejaan (EYD V), dan kelengkapan referensi",
    ],
    outputFormat: "DOCX / PDF siap kumpul atau publikasi",
  },
  {
    id: "makalah",
    title: "Makalah",
    shortLabel: "MAKALAH",
    category: "dokumen",
    categoryLabel: "Dokumen & Akademik",
    marqueeImage: "/marquee/2.webp",
    summary: "Penyusunan makalah lengkap dengan format rapi, sitasi, dan daftar pustaka.",
    description:
      "Cocok untuk tugas kuliah atau seminar yang menuntut sistematika jelas, kutipan akurat, dan tampilan dokumen Microsoft Word yang rapi otomatis.",
    deliverables: [
      "Cover, kata pengantar, daftar isi otomatis, bab lengkap, dan daftar pustaka",
      "Format margin, spasi, dan penomoran halaman (Romawi & Arab) sesuai pedoman",
      "Penataan kutipan dan bibliografi (APA, Chicago, IEEE, atau format kampus)",
    ],
    outputFormat: "DOCX (editable rapi) + PDF",
  },
  {
    id: "website",
    title: "Website",
    shortLabel: "WEBSITE",
    category: "digital",
    categoryLabel: "Web & Pemrograman",
    marqueeImage: "/marquee/3.webp",
    summary: "Landing page, portofolio, sistem kelas, hingga aplikasi web modern responsif.",
    description:
      "Pembuatan website cepat dan responsif di HP maupun desktop—mulai dari landing page UMKM, web portofolio, portal organisasi, sampai web app interaktif.",
    deliverables: [
      "Desain bersih, responsif mobile-first, dan cepat diakses",
      "Dibangun dengan stack modern (Next.js, React, Tailwind CSS, atau HTML/CSS/JS)",
      "Bantuan deploy online (Vercel/Netlify) + source code rapi",
    ],
    outputFormat: "Source code rapi + link live siap akses",
  },
  {
    id: "laprak",
    title: "Laprak (Laporan Praktikum)",
    shortLabel: "LAPRAK",
    category: "dokumen",
    categoryLabel: "Dokumen & Akademik",
    marqueeImage: "/marquee/4.webp",
    summary: "Penataan laporan praktikum, tabel hasil pengamatan, dan pembahasan sistematis.",
    description:
      "Merapikan laporan praktikum teknik, komputer, maupun sains agar tabel, gambar, langkah kerja, analisis hasil, dan kesimpulan tersaji jelas.",
    deliverables: [
      "Struktur sistematis: tujuan, dasar teori, prosedur, hasil, pembahasan, kesimpulan",
      "Penataan rapi tabel, grafik, kode program, dan keterangan gambar (caption)",
      "Format halaman siap cetak tanpa tabel terpotong atau berantakan",
    ],
    outputFormat: "DOCX + PDF siap cetak / unggah",
  },
  {
    id: "ppt",
    title: "PPT (Slide Presentasi)",
    shortLabel: "PPT",
    category: "dokumen",
    categoryLabel: "Dokumen & Akademik",
    marqueeImage: "/marquee/5.webp",
    summary: "Desain slide presentasi modern, visual bersih, dan nyaman dipresentasikan.",
    description:
      "Ubah materi teks yang panjang menjadi slide presentasi yang ringkas, terstruktur secara visual, dan terlihat profesional saat dipresentasikan di kelas atau rapat.",
    deliverables: [
      "Hierarki visual jelas: poin padat, ikon rapi, tidak penuh teks menumpuk",
      "Konsisten palet warna dan tipografi dari slide pembuka sampai penutup",
      "Tersedia dalam format PowerPoint (.pptx) atau link editable Canva",
    ],
    outputFormat: "PPTX / Canva + PDF backup",
  },
  {
    id: "layout",
    title: "Layout & Rapikan Word",
    shortLabel: "LAYOUT",
    category: "dokumen",
    categoryLabel: "Dokumen & Akademik",
    marqueeImage: "/marquee/6.webp",
    summary: "Merapikan skripsi, buku ajar, daftar isi otomatis, margin, dan penomoran.",
    description:
      "Punya naskah yang isinya sudah jadi tapi format MS Word-nya berantakan? Kami rapikan menyeluruh menggunakan Heading Style dan pengaturan otomatis.",
    deliverables: [
      "Daftar isi, daftar tabel, dan daftar gambar 100% otomatis (klik langsung update)",
      "Perbaikan margin, spasi, header/footer, dan penomoran halaman berbeda tiap bab",
      "Standarisasi tampilan tabel, gambar, kutipan, dan kerapian cetak",
    ],
    outputFormat: "DOCX terformat otomatis + PDF",
  },
  {
    id: "coding",
    title: "Coding & Tugas Program",
    shortLabel: "CODING",
    category: "digital",
    categoryLabel: "Web & Pemrograman",
    marqueeImage: "/marquee/7.webp",
    summary: "Pembuatan program web, Python, JavaScript, hingga struktur database & algoritma.",
    description:
      "Bantuan pengerjaan tugas pemrograman, skrip otomatisasi, fitur web interaktif, hingga integrasi database dengan kode yang bersih dan mudah dipahami.",
    deliverables: [
      "Kode bersih, terstruktur, dan disertai komentar penjelasan alur program",
      "Mendukung HTML/CSS/JS, TypeScript, React/Next.js, Python, PHP, dan SQL",
      "Panduan singkat cara menjalankan program di laptop kamu",
    ],
    outputFormat: "Repository / ZIP + panduan run",
  },
  {
    id: "debugging",
    title: "Debugging & Fix Error",
    shortLabel: "DEBUGGING",
    category: "digital",
    categoryLabel: "Web & Pemrograman",
    marqueeImage: "/marquee/8.webp",
    summary: "Perbaikan bug kode, error build/deploy, tampilan berantakan, dan fitur macet.",
    description:
      "Proyek coding sudah jalan tapi mentok di error atau tampilan HP rusak? Kami bantu lacak akar masalahnya, perbaiki kodenya, dan jelaskan penyebabnya.",
    deliverables: [
      "Identifikasi akar error (console, build, API, layout CSS, atau logika fungsi)",
      "Perbaikan kode langsung tanpa merusak fitur lain yang sudah berjalan",
      "Ringkasan singkat penyebab bug dan apa yang diperbaiki",
    ],
    outputFormat: "Kode terperbaiki + catatan fix",
  },
];

export interface ShowcaseItem {
  id: string;
  title: string;
  category: "digital" | "dokumen";
  categoryTag: string;
  highlightBadge?: string;
  summary: string;
  details: string;
  tags: string[];
  liveUrl?: string;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "tobiquest",
    title: "TobiQuest",
    category: "digital",
    categoryTag: "Website & AI",
    highlightBadge: "Juara 1 Telkomsel 2026",
    summary: "Platform belajar SD interaktif dengan Lite Mode (<500 KB) & Web Speech AI Mentor.",
    details:
      "Aplikasi web edukasi ringan yang dirancang cepat untuk jaringan terbatas dan dilengkapi mentor suara interaktif berbasis browser.",
    tags: ["Next.js", "Web Speech", "Responsive"],
    liveUrl: "https://tobiquest.vercel.app",
  },
  {
    id: "portal-hka",
    title: "Portal Kelas HK A",
    category: "digital",
    categoryTag: "Web App",
    summary: "Portal akademik terpadu untuk presensi digital, jadwal dinamis & arsip 11 mata kuliah.",
    details:
      "Sistem informasi kelas berbasis Supabase untuk memudahkan akses jadwal kuliah, kehadiran real-time, dan repositori materi mahasiswa.",
    tags: ["React", "Supabase", "Dashboard"],
    liveUrl: "https://hukum-keluarga-a-2025.vercel.app/",
  },
  {
    id: "iloveqyu",
    title: "iLoveQyu PWA",
    category: "digital",
    categoryTag: "PWA Utility",
    summary: "Aplikasi web olah PDF cepat 100% client-side tanpa upload ke server demi privasi penuh.",
    details:
      "Progressive Web App yang memproses dokumen langsung di browser pengguna dengan performa instan dan tampilan bersih.",
    tags: ["PWA", "Client-Side", "PDF Tools"],
    liveUrl: "https://i-love-qyu.vercel.app",
  },
  {
    id: "buku-ajar",
    title: "Tata Letak Buku Ajar Manajemen Pendidikan",
    category: "dokumen",
    categoryTag: "Layout Dokumen",
    highlightBadge: "Siap Cetak",
    summary: "Penataan menyeluruh naskah buku ajar, daftar isi otomatis, margin cetak & konsistensi bab.",
    details:
      "Formatting naskah akademik skala penuh menggunakan Heading Styles, penomoran halaman otomatis, serta tata letak tipografi standar penerbitan kampus.",
    tags: ["MS Word", "Typesetting", "Siap Cetak"],
  },
  {
    id: "makalah-sitasi",
    title: "Paket Format Makalah & Standarisasi Sitasi",
    category: "dokumen",
    categoryTag: "Dokumen Akademik",
    summary: "Perapian struktur makalah, daftar pustaka otomatis, dan kesesuaian pedoman kampus.",
    details:
      "Standarisasi format bab, sitasi APA/Chicago, penomoran Romawi–Arab terpisah, serta penyelarasan tabel dan gambar agar bebas revisi teknis.",
    tags: ["Makalah", "Sitasi", "Daftar Isi Otomatis"],
  },
  {
    id: "laprak-ppt",
    title: "Laporan Praktikum & Deck Presentasi",
    category: "dokumen",
    categoryTag: "Laprak & PPT",
    summary: "Penyusunan laporan praktikum terstruktur lengkap dengan slide presentasi visual bersih.",
    details:
      "Integrasi dokumen laporan hasil pengamatan, tabel rapi, serta deck PPT ringkas yang siap dipresentasikan di kelas tanpa slide penuh teks.",
    tags: ["Laprak", "PowerPoint", "Visual Bersih"],
  },
];

export interface TimelineStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export const ORDER_STEPS: TimelineStep[] = [
  {
    step: "01",
    title: "Kirim Detail & Deadline",
    subtitle: "Konsultasi Gratis via WhatsApp",
    description:
      "Chat kebutuhanmu (jenis layanan, file panduan/rubrik jika ada, dan target deadline). Belum yakin butuh layanan apa? Konsultasi dulu, gratis.",
  },
  {
    step: "02",
    title: "Estimasi Harga & Kesepakatan",
    subtitle: "Transparan di Awal",
    description:
      "Kami kirim estimasi biaya dan waktu pengerjaan yang jelas sesuai tingkat kerumitan—tanpa biaya tersembunyi.",
  },
  {
    step: "03",
    title: "Pengerjaan & Cek Kualitas",
    subtitle: "Terstruktur & Teliti",
    description:
      "Proyek dikerjakan rapi sesuai format atau spesifikasi kode, lalu melewati pengecekan akhir sebelum diserahkan.",
  },
  {
    step: "04",
    title: "Serah Terima & Garansi Revisi",
    subtitle: "File Siap Pakai",
    description:
      "Hasil akhir dikirim lengkap sesuai format yang diminta. Jika ada penyesuaian minor sesuai brief awal, kami bantu revisi sampai beres.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Berapa lama waktu pengerjaannya? Bisa untuk deadline mepet?",
    answer:
      "Waktu pengerjaan menyesuaikan jenis dan kerumitan proyek. Untuk perapian layout Word, PPT, atau debugging ringan biasanya bisa selesai dalam hitungan jam hingga 1 hari. Untuk website atau dokumen panjang, estimasi pastinya kami sampaikan di awal sebelum deal.",
  },
  {
    question: "Apakah hasil pengerjaan bisa direvisi kalau ada yang perlu disesuaikan?",
    answer:
      "Bisa. Setiap order dilengkapi garansi revisi sesuai kesepakatan brief awal (misalnya penyesuaian format, typo, atau perbaikan bug minor) agar hasilnya benar-benar siap pakai.",
  },
  {
    question: "Apakah privasi file dan data klien aman?",
    answer:
      "Aman. Seluruh dokumen, kode, maupun identitas klien dijaga kerahasiaannya dan tidak pernah dibagikan atau dipublikasikan tanpa izin.",
  },
  {
    question: "Bagaimana sistem pembayaran dan cara mulai ordernya?",
    answer:
      "Cukup kirim detail proyek ke WhatsApp kami (+62 831-8389-4058). Setelah estimasi harga disepakati, pengerjaan langsung dimulai dengan skema DP atau pelunasan yang disepakati bersama.",
  },
];
