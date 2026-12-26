"use client";

import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/content";

const NAV_LINKS = [
  { href: "#proses", label: "Proses Kerja" },
  { href: "#keunggulan", label: "Keunggulan" },
  { href: "#layanan", label: "Layanan" },
  { href: "#hasil", label: "Sample Hasil" },
  { href: "#cara-order", label: "Cara Order" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    "Halo bereskantugas, saya mau konsultasi pengerjaan tugas / proyek."
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-blue-950/10 shadow-[0_2px_10px_-6px_rgba(10,22,71,0.12)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2400FF] rounded-xl"
        >
          <span className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden bg-[#2400FF] shadow-[0_6px_16px_-4px_rgba(36,0,255,0.45)] flex-shrink-0">
            <img
              src="/brand/logo-blue.png"
              alt="Logo bereskantugas"
              width={40}
              height={40}
              draggable={false}
              className="w-full h-full object-cover no-image-overlay"
            />
            <span aria-hidden="true" className="absolute inset-0 z-[1]" />
          </span>
          <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#0A1647]">
            bereskan<span className="text-[#2400FF]">tugas</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 rounded-full text-xs font-bold text-slate-600 hover:text-[#2400FF] hover:bg-[#EEF4FF] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-10 sm:min-h-11 px-4 sm:px-5 rounded-full bg-[#2400FF] hover:bg-[#1C00CC] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-[0_8px_20px_-6px_rgba(36,0,255,0.5)] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Order via WA</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="lg:hidden w-11 h-11 rounded-full border border-slate-200 bg-white hover:bg-[#EEF4FF] text-[#0A1647] flex items-center justify-center transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="lg:hidden border-t border-blue-950/10 bg-white px-4 py-3 shadow-lg"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-11 px-3.5 rounded-xl bg-[#F4F7FF] hover:bg-[#E5ECFF] text-xs font-bold text-[#0A1647] flex items-center transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
