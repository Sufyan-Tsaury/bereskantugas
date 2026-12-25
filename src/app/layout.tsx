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
  weight: ["400", "500"],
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
  title: "Bereskan Tugas — Solusi Dokumen, Website & Pemrograman",
  description:
    "Deadline mepet? Serahin aja, biar rapi & beres. Kantor virtual solusi artikel, makalah, laprak, PPT, layout Word, website, coding, dan debugging.",
  keywords: [
    "bereskantugas",
    "jasa layout word",
    "jasa website",
    "jasa ppt",
    "laporan praktikum",
    "debugging kode",
    "makalah rapi",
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
      "Solusi cepat untuk artikel, makalah, laprak, PPT, layout Word, website, coding, dan debugging. Konsultasi gratis via WhatsApp.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/brand/og-banner.png",
        width: 1200,
        height: 630,
        alt: "Bereskan Tugas — Dokumen, Website & Pemrograman",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bereskan Tugas — Bukan Cuma Selesai, Tapi Rapi.",
    description:
      "Dari makalah, laprak, PPT, sampai website & debugging kode — rapi, cepat, siap kumpul.",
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
      <body className="min-h-screen bg-[#fafafa] text-neutral-900 font-sans relative pb-32">
        {children}
      </body>
    </html>
  );
}
