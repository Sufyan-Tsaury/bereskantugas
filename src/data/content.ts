export const WHATSAPP_NUMBER = "6283183894058";
export const WHATSAPP_DISPLAY = "+62 831-8389-4058";
export const INSTAGRAM_URL = "https://instagram.com/bereskantugas";
export const INSTAGRAM_HANDLE = "@bereskantugas";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type ServiceGroupId = "akademik" | "visual" | "web";

export interface ServiceItem {
  id: string;
  title: string;
  shortLabel: string;
  category: "dokumen" | "digital";
  groupId: ServiceGroupId;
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
    groupId: "akademik",
    categoryLabel: "Dokumen Akademik",
    marqueeImage: "/marquee/1.webp",
    summary: "Penyusunan & penyuntingan artikel ilmiah, jurnal, atau opini terstruktur.",
    description:
      "Bantu menyusun, merapikan alur argumen, hingga menyunting artikel ilmiah maupun populer agar enak dibaca, koheren, dan sesuai kaidah bahasa.",
    deliverables: [
      "Struktur abstrak, pendahuluan, pembahasan, dan penutup yang mengalir rapi",
      "Penyesuaian gaya bahasa akademik (EYD V) atau semi-populer sesuai template",
      "Pengecekan konsistensi istilah, sitasi, dan kelengkapan referensi",
    ],
    outputFormat: "DOCX / PDF siap kumpul atau publikasi",
  },
  {
    id: "makalah",
    title: "Makalah",
    shortLabel: "MAKALAH",
    category: "dokumen",
    groupId: "akademik",
    categoryLabel: "Dokumen Akademik",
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
    id: "resume",
    title: "Resume & Ringkasan",
    shortLabel: "RESUME",
    category: "dokumen",
    groupId: "akademik",
    categoryLabel: "Dokumen Akademik",
    marqueeImage: "/marquee/3.webp",
    summary: "Ringkasan materi jurnal, buku, atau CV/resume profesional yang padat & jelas.",
    description:
      "Bantu merangkum bacaan jurnal, bab buku kuliah, atau menyusun resume/CV modern agar poin-poin inti langsung terbaca jelas tanpa bertele-tele.",
    deliverables: [
      "Intisari materi terstruktur dengan poin utama, temuan, dan kesimpulan akurat",
      "Tersedia untuk resume jurnal/buku kuliah maupun CV ATS-friendly",
      "Bahasa ringkas, baku, dan tata letak bersih siap cetak atau unggah",
    ],
    outputFormat: "DOCX + PDF siap pakai",
  },
  {
    id: "website",
    title: "Website",
    shortLabel: "WEBSITE",
    category: "digital",
    groupId: "web",
    categoryLabel: "Web & Pemrograman",
    marqueeImage: "/marquee/4.webp",
    summary: "Landing page, portofolio, sistem informasi, hingga aplikasi web modern.",
    description:
      "Pembuatan website cepat dan responsif di HP maupun desktop—mulai dari landing page UMKM, web portofolio, portal organisasi, sampai web app interaktif.",
    deliverables: [
      "Desain modern, responsif mobile-first, dan cepat diakses",
      "Dibangun dengan stack terkini (Next.js, React, Tailwind CSS, atau HTML/CSS/JS)",
      "Bantuan deploy online (Vercel/Netlify) + source code rapi",
    ],
    outputFormat: "Source code rapi + link live siap akses",
  },
  {
    id: "laprak",
    title: "Laprak (Laporan Praktikum)",
    shortLabel: "LAPRAK",
    category: "dokumen",
    groupId: "akademik",
    categoryLabel: "Dokumen Akademik",
    marqueeImage: "/marquee/5.webp",
    summary: "Penataan laporan praktikum, tabel hasil pengamatan, dan analisis sistematis.",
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
    groupId: "visual",
    categoryLabel: "Visual & Tata Letak",
    marqueeImage: "/marquee/6.webp",
    summary: "Desain slide presentasi modern, visual bersih, dan nyaman dipresentasikan.",
    description:
      "Ubah materi teks panjang menjadi slide presentasi yang ringkas, terstruktur secara visual, dan terlihat profesional saat dipresentasikan di kelas atau seminar.",
    deliverables: [
      "Hierarki visual jelas: poin padat, ikon rapi, tidak penuh teks menumpuk",
      "Konsisten palet warna dan tipografi dari slide pembuka sampai penutup",
      "Tersedia dalam format PowerPoint (.pptx) atau link editable Canva",
    ],
    outputFormat: "PPTX / Canva + PDF backup",
  },
  {
    id: "coding",
    title: "Coding & Tugas Program",
    shortLabel: "CODING",
    category: "digital",
    groupId: "web",
    categoryLabel: "Web & Pemrograman",
    marqueeImage: "/marquee/7.webp",
    summary: "Pembuatan program web, Python, JavaScript, hingga database & algoritma.",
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
    id: "layout",
    title: "Layouting & Rapikan Word",
    shortLabel: "LAYOUTING",
    category: "dokumen",
    groupId: "visual",
    categoryLabel: "Visual & Tata Letak",
    marqueeImage: "/marquee/8.webp",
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
];

export interface ServiceGroup {
  id: ServiceGroupId;
  title: string;
  subtitle: string;
  serviceIds: string[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "akademik",
    title: "Dokumen Akademik",
    subtitle: "Penulisan & penyusunan ilmiah terstandar",
    serviceIds: ["artikel", "makalah", "resume", "laprak"],
  },
  {
    id: "visual",
    title: "Visual & Tata Letak",
    subtitle: "Presentasi menarik & formatting Word presisi",
    serviceIds: ["ppt", "layout"],
  },
  {
    id: "web",
    title: "Web & Pemrograman",
    subtitle: "Aplikasi web responsif & kode terstruktur",
    serviceIds: ["website", "coding"],
  },
];

export interface ProcessVideoItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  duration: string;
  src: string;
  poster: string;
}

export const PROCESS_VIDEOS: ProcessVideoItem[] = [
  {
    id: "proses-makalah",
    badge: "DOKUMEN & LAYOUT",
    title: "Proses Pengerjaan Makalah & Tata Letak Otomatis",
    description:
      "Cuplikan 15 detik penataan struktur bab, penomoran Romawi–Arab, sitasi otomatis, hingga dokumen siap cetak.",
    duration: "00:15",
    src: "/videos/proses-makalah.mp4",
    poster: "/videos/poster-makalah.webp",
  },
  {
    id: "proses-coding",
    badge: "WEB & CODING",
    title: "Proses Pengerjaan Website & Pemrograman",
    description:
      "Cuplikan 15 detik penulisan kode terstruktur, build komponen responsif, hingga pengecekan tampilan desktop & HP.",
    duration: "00:15",
    src: "/videos/proses-coding.mp4",
    poster: "/videos/poster-coding.webp",
  },
];

export interface BenefitItem {
  number: string;
  accent: "blue" | "green";
  title: string;
  description: string;
}

export const BENEFITS: BenefitItem[] = [
  {
    number: "01",
    accent: "blue",
    title: "Format Presisi & Siap Kumpul",
    description:
      "Margin, spasi, daftar isi otomatis, sitasi Mendeley, hingga struktur kode dicek ulang sebelum dikirim.",
  },
  {
    number: "02",
    accent: "green",
    title: "Tepat Waktu Sesuai Deadline",
    description:
      "Estimasi pengerjaan transparan sejak awal dengan update progres jelas—tanpa drama mepet menit akhir.",
  },
  {
    number: "03",
    accent: "blue",
    title: "Garansi Revisi Sesuai Brief",
    description:
      "Ada penyesuaian minor dari dosen atau catatan tambahan sesuai kesepakatan awal? Kami bantu bereskan.",
  },
  {
    number: "04",
    accent: "green",
    title: "Privasi File & Identitas Aman",
    description:
      "Seluruh dokumen, kode, dan identitas klien dijaga kerahasiaannya serta tidak pernah dibagikan tanpa izin.",
  },
];

export interface SamplePage {
  page: number;
  src: string;
  blurred: boolean;
}

export interface SamplePreview {
  slug: string;
  thumb: string;
  orientation: "portrait" | "landscape";
  totalPages: number;
  originalPages: number;
  pages: SamplePage[];
}

export interface ShowcaseItem {
  id: string;
  codeBadge: string;
  title: string;
  subtitle: string;
  category: "digital" | "dokumen";
  categoryTag: string;
  highlightBadge?: string;
  summary: string;
  details: string;
  specLabel: string;
  specText: string;
  tags: string[];
  liveUrl?: string;
  samplePreview?: SamplePreview;
}

function buildSamplePages(
  slug: string,
  totalPages: number,
  blurredPages: number[]
): SamplePage[] {
  const blurredSet = new Set(blurredPages);
  return Array.from({ length: totalPages }, (_, index) => {
    const pageNum = index + 1;
    const padded = String(pageNum).padStart(2, "0");
    return {
      page: pageNum,
      src: `/samples/${slug}/page-${padded}.webp`,
      blurred: blurredSet.has(pageNum),
    };
  });
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "sample-praktikum",
    codeBadge: "SAMPLE / 01",
    title: "Laporan Praktikum",
    subtitle: "12 Halaman · Siap Cetak & Rapi",
    category: "dokumen",
    categoryTag: "Laprak",
    highlightBadge: "Pratinjau 60%",
    summary:
      "Penyusunan laporan praktikum terstruktur lengkap dengan tabel hasil pengamatan, gambar ber-caption, dan analisis sistematis.",
    details:
      "Format halaman presisi bebas tabel terpotong, konsisten dari sampul sampai lampiran. Identitas pribadi & sebagian halaman tengah disensor demi privasi.",
    specLabel: "RINCIAN HASIL",
    specText:
      "Sampul standar kampus, daftar isi & tabel otomatis, pembahasan runtut, serta tata letak cetak siap kumpul.",
    tags: ["Laprak", "MS Word", "12 Hal"],
    samplePreview: {
      slug: "praktikum",
      thumb: "/samples/praktikum/thumb.webp",
      orientation: "portrait",
      totalPages: 12,
      originalPages: 12,
      pages: buildSamplePages("praktikum", 12, [5, 6, 7, 8, 9]),
    },
  },
  {
    id: "sample-makalah",
    codeBadge: "SAMPLE / 02",
    title: "Makalah Ilmiah",
    subtitle: "Ringkasan 20 dari 45 Hal · Sitasi Rapi",
    category: "dokumen",
    categoryTag: "Makalah",
    highlightBadge: "Pratinjau 60%",
    summary:
      "Makalah akademik lengkap dengan kata pengantar, daftar isi otomatis, pembahasan mendalam, dan daftar pustaka terstandar.",
    details:
      "Ditata menggunakan Heading Styles dan penomoran halaman Romawi–Arab terpisah. Dirangkum menjadi 20 halaman pratinjau dengan sensor identitas penuh.",
    specLabel: "RINCIAN HASIL",
    specText:
      "Penomoran Romawi & Arab terpisah, sitasi Mendeley konsisten, margin & spasi rapi sesuai pedoman kampus.",
    tags: ["Makalah", "Sitasi", "20 Hal"],
    samplePreview: {
      slug: "makalah",
      thumb: "/samples/makalah/thumb.webp",
      orientation: "portrait",
      totalPages: 20,
      originalPages: 45,
      pages: buildSamplePages("makalah", 20, [7, 8, 9, 10, 11, 12, 13, 14]),
    },
  },
  {
    id: "sample-artikel",
    codeBadge: "SAMPLE / 03",
    title: "Artikel Jurnal Ilmiah",
    subtitle: "12 Halaman · Standar Publikasi",
    category: "dokumen",
    categoryTag: "Artikel",
    highlightBadge: "Pratinjau 60%",
    summary:
      "Artikel ilmiah terstruktur mulai dari abstrak, pendahuluan, metode, analisis, hingga kesimpulan dan daftar referensi rapi.",
    details:
      "Disusun mengikuti gaya selingkung artikel jurnal akademik dengan ejaan EYD V dan rujukan terverifikasi. Data penulis & afiliasi disensor halus.",
    specLabel: "RINCIAN HASIL",
    specText:
      "Abstrak padat, alur argumen koheren, tata letak template jurnal presisi, dan bibliografi otomatis.",
    tags: ["Artikel", "EYD V", "12 Hal"],
    samplePreview: {
      slug: "artikel",
      thumb: "/samples/artikel/thumb.webp",
      orientation: "portrait",
      totalPages: 12,
      originalPages: 12,
      pages: buildSamplePages("artikel", 12, [5, 6, 7, 8, 9]),
    },
  },
  {
    id: "sample-ppt",
    codeBadge: "SAMPLE / 04",
    title: "Slide Presentasi (PPT)",
    subtitle: "12 Slide 16:9 · Visual Bersih",
    category: "dokumen",
    categoryTag: "Slide PPT",
    highlightBadge: "Pratinjau 60%",
    summary:
      "Desain deck presentasi modern dengan poin ringkas, hierarki tipografi kuat, dan tata letak bersih tanpa teks menumpuk.",
    details:
      "Mengubah materi panjang menjadi slide siap presentasi di kelas maupun seminar. Identitas penyaji & institusi telah disensor blur halus.",
    specLabel: "RINCIAN HASIL",
    specText:
      "Layout 16:9 konsisten, poin padat mudah dibaca audiens, lengkap dengan visual terstruktur tiap slide.",
    tags: ["PowerPoint", "16:9", "12 Slide"],
    samplePreview: {
      slug: "ppt",
      thumb: "/samples/ppt/thumb.webp",
      orientation: "landscape",
      totalPages: 12,
      originalPages: 12,
      pages: buildSamplePages("ppt", 12, [5, 6, 7, 8, 9]),
    },
  },
  {
    id: "iloveqyu",
    codeBadge: "WEB / 01",
    title: "iLoveQyu PWA",
    subtitle: "100% Client-Side PDF Tools",
    category: "digital",
    categoryTag: "PWA Utility",
    summary:
      "Aplikasi web olah PDF cepat 100% client-side tanpa upload ke server demi menjaga privasi penuh dokumen pengguna.",
    details:
      "Progressive Web App yang memproses dokumen langsung di perangkat pengguna dengan performa instan dan antarmuka bersih.",
    specLabel: "HIGHLIGHT PROYEK",
    specText:
      "Zero-server processing langsung di browser, bisa diinstal sebagai PWA, cepat dan bebas risiko bocor data.",
    tags: ["PWA", "Client-Side", "PDF Tools"],
    liveUrl: "https://i-love-qyu.vercel.app",
  },
];

export interface TimelineStep {
  step: string;
  accent: "green" | "blue" | "navy";
  title: string;
  subtitle: string;
  description: string;
}

export const ORDER_STEPS: TimelineStep[] = [
  {
    step: "01",
    accent: "green",
    title: "Kirim Detail & Deadline",
    subtitle: "Konsultasi Gratis via WA",
    description:
      "Kirim jenis tugas, file panduan/rubrik jika ada, dan target deadline. Belum yakin pilih layanan mana? Tanya dulu, gratis.",
  },
  {
    step: "02",
    accent: "blue",
    title: "Estimasi & Kesepakatan",
    subtitle: "Transparan di Awal",
    description:
      "Kami sampaikan estimasi biaya dan waktu pengerjaan secara jelas sesuai tingkat kerumitan—tanpa biaya tersembunyi.",
  },
  {
    step: "03",
    accent: "navy",
    title: "Pengerjaan & Cek Kualitas",
    subtitle: "Terstruktur & Teliti",
    description:
      "Tugas dikerjakan rapi mengikuti format atau spesifikasi kode, lalu melewati pengecekan akhir sebelum diserahkan.",
  },
  {
    step: "04",
    accent: "green",
    title: "Serah Terima & Revisi",
    subtitle: "File Siap Pakai",
    description:
      "File akhir dikirim lengkap sesuai format yang diminta. Jika ada revisi minor sesuai brief awal, kami bantu sampai beres.",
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
      "Waktu pengerjaan menyesuaikan jenis dan kerumitan proyek. Untuk layouting Word, resume, atau PPT biasanya bisa selesai dalam hitungan jam hingga 1 hari. Untuk website atau makalah panjang, estimasi pastinya kami sampaikan di awal sebelum deal.",
  },
  {
    question: "Apakah hasil pengerjaan bisa direvisi kalau ada yang perlu disesuaikan?",
    answer:
      "Bisa. Setiap order dilengkapi garansi revisi sesuai kesepakatan brief awal (misalnya penyesuaian format, typo, atau perbaikan tampilan) agar hasilnya benar-benar siap pakai.",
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
