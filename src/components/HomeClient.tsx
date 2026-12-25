"use client";

import { useState } from "react";
import { MotionConfig } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Code2,
  FileText,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  FAQ_ITEMS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  ORDER_STEPS,
  SERVICES,
  buildWhatsAppUrl,
  type ServiceItem,
} from "@/data/content";
import { HeroDots } from "@/components/HeroDots";
import { RevealItem, RevealSection } from "@/components/Reveal";
import { ServiceMarquee } from "@/components/ServiceMarquee";
import { ServiceDialog } from "@/components/ServiceDialog";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { QuickOrderCard } from "@/components/QuickOrderCard";
import { FloatingDock } from "@/components/FloatingDock";

const HIGHLIGHTS = [
  {
    icon: CheckCircle2,
    title: "Rapi Sesuai Format",
    desc: "Daftar isi otomatis, margin, sitasi, sampai struktur kode bersih.",
  },
  {
    icon: Clock3,
    title: "Tepat Deadline",
    desc: "Estimasi transparan sejak awal dengan update progres jelas.",
  },
  {
    icon: ShieldCheck,
    title: "Revisi & Privasi Aman",
    desc: "Garansi revisi sesuai brief dan file dijaga kerahasiaannya.",
  },
];

export function HomeClient() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [orderServiceId, setOrderServiceId] = useState<string>(SERVICES[0].id);

  const heroWaUrl = buildWhatsAppUrl(
    "Halo Bereskan Tugas, deadline saya mepet nih. Boleh konsultasi pengerjaan tugas/proyek?"
  );

  const handleSelectForOrder = (service: ServiceItem) => {
    setOrderServiceId(service.id);
    const el = document.getElementById("order");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen overflow-x-clip">
        {/* Ambient Hero Dots */}
        <HeroDots />

        {/* Main Centered Container */}
        <main className="w-full max-w-2xl lg:max-w-3xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16 lg:pt-20 space-y-12 sm:space-y-14 lg:space-y-16 relative z-10">
          {/* ================= 1. CENTERED BRAND HERO ================= */}
          <header className="text-center flex flex-col items-center space-y-5">
            {/* Centered Brand Mark */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-white shadow-[0_12px_28px_-8px_rgba(36,0,255,0.45)] bg-[#2400FF]">
                <img
                  src="/brand/logo-blue.png"
                  alt="Logo Bereskan Tugas"
                  width={80}
                  height={80}
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200/90 shadow-2xs text-xs font-bold text-neutral-800">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2400FF] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2400FF]" />
                </span>
                <span>bereskantugas</span>
                <span className="text-neutral-300">•</span>
                <span className="text-[#2400FF]">Open Order</span>
              </div>
            </div>

            {/* Hook Headline */}
            <div className="space-y-3 max-w-xl">
              <h1 className="text-3xl min-[400px]:text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-950 leading-[1.12]">
                Deadline Mepet?{" "}
                <span className="block sm:inline">Serahin Aja, Biar </span>
                <span className="text-[#2400FF]">Rapi &amp; Beres.</span>
              </h1>
              <p className="text-sm sm:text-base text-neutral-600 font-medium leading-relaxed text-pretty max-w-lg mx-auto">
                Dari makalah, laprak, PPT, sampai website &amp; debugging kode — kami kerjakan terstruktur, cepat, dan siap dikumpulkan tanpa drama.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 w-full sm:w-auto pt-1">
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#2400FF] hover:bg-[#1C00CC] text-white text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-[0_10px_24px_-8px_rgba(36,0,255,0.5)] hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order via WhatsApp</span>
              </a>
              <a
                href="#layanan"
                className="px-6 py-3 rounded-full bg-white hover:bg-neutral-100 text-neutral-900 border border-neutral-200 hover:border-neutral-300 text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2"
              >
                <span>Lihat Layanan</span>
                <ArrowDown className="w-3.5 h-3.5 text-neutral-500" aria-hidden="true" />
              </a>
            </div>

            {/* Trust Micro-Line */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-1 text-xs text-neutral-500 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#2400FF]" aria-hidden="true" />
                Gratis Konsultasi
              </span>
              <span className="hidden sm:inline text-neutral-300">•</span>
              <span>Garansi Revisi</span>
              <span className="hidden sm:inline text-neutral-300">•</span>
              <span>Privasi File Aman</span>
            </div>
          </header>

          {/* ================= 2. SINGLE-ROW LARGE IMAGE MARQUEE ================= */}
          <section aria-label="Layanan berjalan" className="space-y-3">
            <ServiceMarquee
              services={SERVICES}
              onSelectService={(service) => setActiveService(service)}
            />
          </section>

          {/* ================= 3. KENAPA BERESKAN TUGAS ================= */}
          <RevealSection
            id="tentang"
            ariaLabelledBy="tentang-heading"
            className="space-y-4 scroll-mt-14"
          >
            <div className="space-y-2">
              <h2
                id="tentang-heading"
                className="text-xl font-extrabold tracking-tight text-neutral-950"
              >
                Bukan Cuma Selesai, Tapi Rapi
              </h2>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed text-pretty">
                <strong>bereskantugas</strong> adalah studio &amp; kantor virtual yang menggabungkan ketelitian tata naskah akademik dengan keahlian teknis pengembangan web modern. Setiap file dicek ulang sebelum dikirim—biar kamu tinggal kumpulkan atau langsung presentasi.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <RevealItem key={item.title} index={idx}>
                    <div className="h-full p-4 rounded-2xl bg-white border border-neutral-200/90 space-y-2">
                      <div className="w-9 h-9 rounded-xl bg-[#2400FF]/8 text-[#2400FF] flex items-center justify-center">
                        <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                      </div>
                      <h3 className="font-bold text-sm text-neutral-950">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </RevealItem>
                );
              })}
            </div>
          </RevealSection>

          {/* ================= 4. DAFTAR LAYANAN (8 INTERACTIVE CARDS) ================= */}
          <RevealSection
            id="layanan"
            ariaLabelledBy="layanan-heading"
            className="space-y-4 scroll-mt-14"
          >
            <div className="space-y-1">
              <h2
                id="layanan-heading"
                className="text-xl font-extrabold tracking-tight text-neutral-950"
              >
                Daftar Layanan
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500">
                Pilih layanan untuk melihat detail pengerjaan, format file, dan langsung pesan.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICES.map((service, idx) => {
                const isDigital = service.category === "digital";
                return (
                  <RevealItem key={service.id} index={idx}>
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="group w-full text-left flex items-start gap-3.5 p-3.5 rounded-2xl bg-white hover:bg-neutral-50/70 border border-neutral-200/90 hover:border-[#2400FF]/50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.07)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2400FF]"
                    >
                      <div className="w-11 h-11 rounded-xl bg-neutral-100 group-hover:bg-[#2400FF] text-neutral-800 group-hover:text-white border border-neutral-200/80 group-hover:border-[#2400FF] flex items-center justify-center flex-shrink-0 transition-colors">
                        {isDigital ? (
                          <Code2 className="w-5 h-5" aria-hidden="true" />
                        ) : (
                          <FileText className="w-5 h-5" aria-hidden="true" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-bold text-sm text-neutral-950 group-hover:text-[#2400FF] transition-colors truncate">
                            {service.title}
                          </h3>
                          <ArrowUpRight
                            className="w-4 h-4 text-neutral-400 group-hover:text-[#2400FF] transition-colors flex-shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2">
                          {service.summary}
                        </p>
                      </div>
                    </button>
                  </RevealItem>
                );
              })}
            </div>
          </RevealSection>

          {/* ================= 5. CONTOH TUGAS & PROYEK SELESAI ================= */}
          <RevealSection
            id="hasil"
            ariaLabelledBy="hasil-heading"
            className="scroll-mt-14"
          >
            <ProjectShowcase />
          </RevealSection>

          {/* ================= 6. CARA ORDER (VERTICAL TIMELINE) ================= */}
          <RevealSection
            id="cara-order"
            ariaLabelledBy="cara-order-heading"
            className="space-y-5 scroll-mt-14"
          >
            <div className="space-y-1">
              <h2
                id="cara-order-heading"
                className="text-xl font-extrabold tracking-tight text-neutral-950"
              >
                Cara Order
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500">
                Alur simpel tanpa ribet dari konsultasi sampai file siap dipakai.
              </p>
            </div>

            <div className="space-y-6">
              {ORDER_STEPS.map((item, idx) => (
                <RevealItem
                  key={item.step}
                  index={idx}
                  className="relative flex gap-4 timeline-item"
                >
                  <div className="timeline-dot w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center flex-shrink-0 font-mono text-xs font-bold text-[#2400FF] shadow-2xs mt-0.5 z-10">
                    {item.step}
                  </div>
                  <div className="flex-1 space-y-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-3">
                      <h3 className="font-bold text-sm text-neutral-950">
                        {item.title}
                      </h3>
                      <span className="text-xs text-neutral-400 font-medium whitespace-nowrap">
                        {item.subtitle}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </RevealItem>
              ))}
            </div>
          </RevealSection>

          {/* ================= 7. FAQ (NATIVE DETAILS ACCORDION) ================= */}
          <RevealSection
            id="faq"
            ariaLabelledBy="faq-heading"
            className="space-y-4 scroll-mt-14"
          >
            <div className="space-y-1">
              <h2
                id="faq-heading"
                className="text-xl font-extrabold tracking-tight text-neutral-950"
              >
                Pertanyaan Umum
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500">
                Hal-hal yang paling sering ditanyakan sebelum mulai order.
              </p>
            </div>

            <div className="space-y-2.5">
              {FAQ_ITEMS.map((faq) => (
                <details
                  key={faq.question}
                  className="faq-item rounded-2xl bg-white border border-neutral-200/90 hover:border-neutral-300 transition-colors"
                >
                  <summary className="flex items-center justify-between gap-3 px-4 py-3.5 text-sm font-bold text-neutral-950 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2400FF] rounded-2xl">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="faq-chevron w-4 h-4 text-neutral-500 flex-shrink-0"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-4 pb-4 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 pt-3">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </RevealSection>

          {/* ================= 8. FORM ORDER CEPAT WHATSAPP ================= */}
          <RevealSection
            id="order"
            ariaLabelledBy="order-heading"
            className="pt-2 scroll-mt-14"
          >
            <QuickOrderCard
              selectedServiceId={orderServiceId}
              onChangeServiceId={setOrderServiceId}
            />
          </RevealSection>

          {/* ================= FOOTER ================= */}
          <footer className="pt-2 pb-4 text-center space-y-1.5 text-xs text-neutral-400">
            <p className="font-semibold text-neutral-600">
              bereskan<span className="text-[#2400FF]">tugas</span> — Bukan cuma selesai, tapi rapi.
            </p>
            <p>
              Ikuti tips MS Word &amp; pemrograman di{" "}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-neutral-700 hover:text-[#2400FF] underline underline-offset-4 transition-colors"
              >
                {INSTAGRAM_HANDLE}
              </a>
            </p>
          </footer>
        </main>

        {/* Native <dialog> Service Detail Modal */}
        <ServiceDialog
          service={activeService}
          onClose={() => setActiveService(null)}
          onSelectForOrder={handleSelectForOrder}
        />

        {/* Floating Bottom Dock */}
        <FloatingDock />
      </div>
    </MotionConfig>
  );
}
