"use client";

import {
  Home,
  Layers,
  FolderCheck,
  ListChecks,
  MessageCircle,
} from "lucide-react";
import { INSTAGRAM_URL, buildWhatsAppUrl } from "@/data/content";

export function FloatingDock() {
  const quickWaUrl = buildWhatsAppUrl(
    "Halo Bereskan Tugas, saya mau konsultasi pengerjaan tugas/proyek."
  );

  return (
    <nav
      aria-label="Navigasi Cepat"
      className="dock-safe fixed left-1/2 -translate-x-1/2 z-50 bg-white/90 backdrop-blur-md border border-neutral-200/90 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.12)] rounded-full p-1.5 sm:p-2 flex items-center gap-1.5 sm:gap-2"
    >
      <a
        href="#top"
        title="Beranda"
        aria-label="Beranda"
        className="w-10 h-10 rounded-full border border-neutral-200 bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-950 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
      >
        <Home className="w-4 h-4" aria-hidden="true" />
      </a>

      <a
        href="#layanan"
        title="Daftar Layanan"
        aria-label="Daftar Layanan"
        className="w-10 h-10 rounded-full border border-neutral-200 bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-950 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
      >
        <Layers className="w-4 h-4" aria-hidden="true" />
      </a>

      <a
        href="#hasil"
        title="Contoh Hasil"
        aria-label="Contoh Hasil"
        className="w-10 h-10 rounded-full border border-neutral-200 bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-950 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
      >
        <FolderCheck className="w-4 h-4" aria-hidden="true" />
      </a>

      <a
        href="#cara-order"
        title="Cara Order"
        aria-label="Cara Order"
        className="w-10 h-10 rounded-full border border-neutral-200 bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-950 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
      >
        <ListChecks className="w-4 h-4" aria-hidden="true" />
      </a>

      <div className="w-[1px] h-5 bg-neutral-200 mx-0.5" aria-hidden="true" />

      {/* Instagram */}
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="Instagram @bereskantugas"
        aria-label="Instagram @bereskantugas"
        className="w-10 h-10 rounded-full border border-neutral-200 bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-950 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
      >
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </a>

      {/* Highlighted WhatsApp Order CTA in Brand Blue #2400FF */}
      <a
        href={quickWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Order via WhatsApp"
        aria-label="Order via WhatsApp"
        className="w-11 h-11 rounded-full bg-[#2400FF] hover:bg-[#1C00CC] text-white flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 shadow-[0_6px_16px_-4px_rgba(36,0,255,0.55)]"
      >
        <MessageCircle className="w-4.5 h-4.5" aria-hidden="true" />
      </a>
    </nav>
  );
}
