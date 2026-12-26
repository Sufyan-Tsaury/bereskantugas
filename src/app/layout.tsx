import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2400FF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://bereskantugas.com"
  ),
  title: "Bereskan Tugas — Solusi Dokumen Akademik, Slide & Website",
  description:
    "Deadline mepet? Serahin aja, biar rapi & beres. Studio digital solusi artikel, makalah, resume, laprak, PPT, layouting Word, website, dan coding.",
  keywords: [
    "bereskantugas",
    "jasa makalah",
    "jasa layout word",
    "jasa website",
    "jasa ppt",
    "laporan praktikum",
    "jasa resume",
    "jasa coding",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Bereskan Tugas — Bukan Cuma Selesai, Tapi Rapi.",
    description:
      "Solusi cepat dan terstruktur untuk artikel, makalah, resume, laprak, PPT, layouting Word, website, dan coding. Konsultasi gratis via WhatsApp.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/brand/og-banner.png",
        width: 1200,
        height: 630,
        alt: "Bereskan Tugas — Dokumen Akademik, Slide & Website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bereskan Tugas — Bukan Cuma Selesai, Tapi Rapi.",
    description:
      "Dari artikel, makalah, resume, laprak, PPT, layouting sampai website & coding — rapi, cepat, siap kumpul.",
    images: ["/brand/og-banner.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen text-slate-800 font-sans relative">
        {children}
      </body>
    </html>
  );
}
