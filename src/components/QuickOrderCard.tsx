"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import {
  SERVICES,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "@/data/content";

interface QuickOrderCardProps {
  selectedServiceId: string;
  onChangeServiceId: (id: string) => void;
}

export function QuickOrderCard({
  selectedServiceId,
  onChangeServiceId,
}: QuickOrderCardProps) {
  const [deadline, setDeadline] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedService =
    SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Halo Bereskan Tugas, saya mau konsultasi / order:",
      `- Layanan: *${selectedService.title}*`,
      deadline.trim() ? `- Target Deadline: ${deadline.trim()}` : null,
      note.trim() ? `- Catatan: ${note.trim()}` : null,
      "",
      "Mohon info estimasinya ya, terima kasih!",
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_DISPLAY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback silent if clipboard blocked
    }
  };

  return (
    <div className="bg-white border border-blue-950/12 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-[0_18px_48px_-24px_rgba(10,22,71,0.16)]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Pitch Column */}
        <div className="lg:col-span-5 space-y-3">
          <span className="inline-flex items-center px-3 py-1 rounded-br-xl rounded-tl-xl bg-[#2400FF] text-white font-mono text-xs font-extrabold tracking-wider">
            07 · ORDER CEPAT
          </span>
          <h2
            id="order-heading"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A1647] uppercase leading-tight"
          >
            SIAP BERESIN{" "}
            <span className="text-[#2400FF]">TUGASMU SEKARANG?</span>
          </h2>
          <div className="w-16 h-1 rounded-full bg-[#16A34A]" />
          <p className="text-sm text-slate-600 leading-relaxed">
            Pilih jenis layanan di samping, tulis target deadline &amp; catatan singkat, lalu langsung terhubung ke WhatsApp kami tanpa perlu daftar akun.
          </p>

          <div className="pt-2 space-y-2 text-xs font-semibold text-[#0A1647]">
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
              <span>Gratis konsultasi &amp; estimasi harga di awal</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2400FF]" />
              <span>WhatsApp Resmi: <span className="font-mono">{WHATSAPP_DISPLAY}</span></span>
            </p>
          </div>
        </div>

        {/* Right Form Column */}
        <form onSubmit={handleOrderSubmit} className="lg:col-span-7 space-y-4">
          {/* Service Picker Chips */}
          <div className="space-y-2">
            <span className="block text-xs font-extrabold uppercase tracking-wider text-[#0A1647]">
              1. Pilih Layanan
            </span>
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((service) => {
                const active = service.id === selectedServiceId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => onChangeServiceId(service.id)}
                    className={`min-h-10 px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      active
                        ? "bg-[#2400FF] border-[#2400FF] text-white shadow-xs"
                        : "bg-[#F4F7FF] border-blue-950/12 text-[#0A1647] hover:border-[#2400FF]/50 hover:bg-white"
                    }`}
                  >
                    {service.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="order-deadline"
                className="block text-xs font-bold text-[#0A1647]"
              >
                2. Target Deadline{" "}
                <span className="font-normal text-slate-400">(opsional)</span>
              </label>
              <input
                id="order-deadline"
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                placeholder="Contoh: Besok jam 20.00 / 3 hari lagi"
                className="w-full min-h-11 px-3.5 py-2.5 rounded-xl bg-[#F4F7FF] border border-blue-950/15 text-xs sm:text-sm text-[#0A1647] placeholder:text-slate-400 focus:bg-white focus:border-[#2400FF] focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="order-note"
                className="block text-xs font-bold text-[#0A1647]"
              >
                3. Catatan Singkat{" "}
                <span className="font-normal text-slate-400">(opsional)</span>
              </label>
              <input
                id="order-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Contoh: Makalah 12 hal / Landing Page UMKM"
                className="w-full min-h-11 px-3.5 py-2.5 rounded-xl bg-[#F4F7FF] border border-blue-950/15 text-xs sm:text-sm text-[#0A1647] placeholder:text-slate-400 focus:bg-white focus:border-[#2400FF] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <button
              type="submit"
              className="flex-1 min-h-12 px-6 rounded-full bg-[#2400FF] hover:bg-[#1C00CC] text-white text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-[0_10px_24px_-6px_rgba(36,0,255,0.5)] cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Kirim ke WhatsApp ({selectedService.shortLabel})</span>
            </button>

            <button
              type="button"
              onClick={handleCopyNumber}
              className="min-h-12 px-5 rounded-full bg-[#EEF4FF] hover:bg-[#DFE9FF] text-[#0A1647] text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 border border-blue-950/12 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                  <span>Nomor Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Salin No. WA</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
