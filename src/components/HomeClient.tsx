"use client";

import { useState } from "react";
import { MotionConfig } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Code2,
  FileText,
  Layers,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import {
  BENEFITS,
  FAQ_ITEMS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  ORDER_STEPS,
  SERVICE_GROUPS,
  SERVICES,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  type ServiceGroupId,
  type ServiceItem,
} from "@/data/content";
import { Navbar } from "@/components/Navbar";
import { RevealItem, RevealSection } from "@/components/Reveal";
import { ServiceMarquee } from "@/components/ServiceMarquee";
import { VideoShowcase } from "@/components/VideoShowcase";
import { ServiceDialog } from "@/components/ServiceDialog";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { QuickOrderCard } from "@/components/QuickOrderCard";

const HERO_PILLARS = [
  { icon: Clock3, label: "Tepat Deadline", bg: "bg-[#2400FF]" },
  { icon: CheckCircle2, label: "Format Rapi", bg: "bg-[#16A34A]" },
  { icon: ShieldCheck, label: "Privasi Aman", bg: "bg-[#1D4ED8]" },
];

const GROUP_ICONS: Record<ServiceGroupId, typeof FileText> = {
  akademik: FileText,
  visual: Layers,
  web: Code2,
};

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
        {/* ================= TOP STICKY NAVBAR ================= */}
        <Navbar />

        {/* ================= 01. SPLIT ORGANIC-WAVE HERO (SLIDE 01 STYLE) ================= */}
        <section className="relative overflow-hidden bg-[#F2F6FF] border-b border-blue-950/10">
          {/* Desktop Split Organic Royal-Navy Wave Backdrop (Left Half) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-[60%]"
          >
            <svg
              viewBox="0 0 900 720"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <defs>
                <linearGradient id="heroWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0A1647" />
                  <stop offset="58%" stopColor="#12289A" />
                  <stop offset="100%" stopColor="#2400FF" />
                </linearGradient>
              </defs>
              {/* Soft light-blue outer wave rim */}
              <path
                d="M0,0 L890,0 C845,165 882,315 825,475 C785,585 815,655 785,720 L0,720 Z"
                fill="#4F7BFF"
                opacity="0.28"
              />
              {/* Main deep navy -> brand electric blue wave */}
              <path
                d="M0,0 L862,0 C815,165 852,315 795,475 C755,585 785,655 755,720 L0,720 Z"
                fill="url(#heroWaveGrad)"
              />
            </svg>
          </div>

          {/* Mobile Solid Gradient Backdrop for Hero Text Block */}
          <div className="max-w-6xl mx-auto px-0 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[540px] lg:min-h-[600px]">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 px-5 sm:px-8 lg:px-0 lg:pr-14 py-11 sm:py-14 lg:py-16 bg-gradient-to-br from-[#0A1647] via-[#13299A] to-[#2400FF] lg:bg-none text-white space-y-6">
                <div className="space-y-3">
                  <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight uppercase leading-[1.05]">
                    <span className="block text-white">DEADLINE MEPET?</span>
                    <span className="block text-[#8BB4FF]">BIAR RAPI &amp; BERES.</span>
                  </h1>

                  {/* Signature Emerald Accent Bar */}
                  <div className="w-20 h-1.5 rounded-full bg-[#22C55E]" />
                </div>

                <p className="text-sm sm:text-base text-blue-100/90 font-medium leading-relaxed max-w-lg">
                  Dari artikel, makalah, resume, laprak, PPT, layouting Word sampai website &amp; coding — kami kerjakan terstruktur, cepat, dan siap dikumpulkan tanpa drama.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href={heroWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-12 px-6 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-[#052E16] text-xs sm:text-sm font-extrabold transition-all inline-flex items-center justify-center gap-2 shadow-[0_12px_28px_-8px_rgba(34,197,94,0.6)] hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Order via WhatsApp</span>
                  </a>
                  <a
                    href="#hasil"
                    className="min-h-12 px-6 rounded-full bg-white/12 hover:bg-white/20 text-white border border-white/25 text-xs sm:text-sm font-bold transition-all inline-flex items-center justify-center gap-2 backdrop-blur-xs"
                  >
                    <span>Lihat Sample Hasil</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                {/* 3 Circular Pillars Row (Slide 01 Motif) */}
                <div className="pt-3 grid grid-cols-3 gap-3 max-w-md border-t border-white/15">
                  {HERO_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <div key={pillar.label} className="flex items-center gap-2.5 pt-2">
                        <span
                          className={`w-9 h-9 rounded-full ${pillar.bg} border border-white/25 text-white flex items-center justify-center shrink-0 shadow-sm`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] sm:text-xs font-bold text-blue-50 leading-tight">
                          {pillar.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Visual Stage (Custom Flat 2D Illustration blending on #F2F6FF) */}
              <div className="lg:col-span-6 px-4 sm:px-8 lg:px-0 lg:pl-8 py-6 sm:py-8 lg:py-12 flex items-center justify-center bg-[#F2F6FF] lg:bg-transparent">
                <div className="relative w-full max-w-[540px]">
                  <img
                    src="/illustrations/hero-workspace.webp"
                    alt="Ilustrasi meja kerja digital bereskantugas dengan laptop, dokumen rapi, dan kode"
                    width={1152}
                    height={864}
                    fetchPriority="high"
                    draggable={false}
                    className="w-full h-auto rounded-3xl no-image-overlay"
                  />
                  <span aria-hidden="true" className="absolute inset-0 z-[1]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SINGLE-ROW MARQUEE (GAMBAR BERJALAN) ================= */}
        <section
          aria-label="Layanan berjalan"
          className="py-7 sm:py-9 bg-white/80 border-b border-blue-950/8"
        >
          <ServiceMarquee services={SERVICES} />
        </section>

        {/* ================= MAIN FULL-WIDTH CONTAINER ================= */}
        <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 space-y-20 sm:space-y-24">
          {/* ================= 02. DARK NAVY VIDEO SHOWCASE ================= */}
          <RevealSection
            id="proses"
            ariaLabelledBy="proses-heading"
            className="scroll-mt-24"
          >
            <VideoShowcase />
          </RevealSection>

          {/* ================= 03. KEUNGGULAN (SLIDE 04 SPLIT STYLE) ================= */}
          <RevealSection
            id="keunggulan"
            ariaLabelledBy="keunggulan-heading"
            className="relative scroll-mt-24"
          >
            {/* Subtle Reference Dot-Grid Top Right */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute -top-2 right-0 w-24 h-24 ref-dot-grid opacity-70"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Numbered Benefit Rows (01-04 alternating Blue & Green) */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2.5">
                  <span className="inline-flex items-center px-3 py-1 rounded-br-xl rounded-tl-xl bg-[#2400FF] text-white font-mono text-xs font-extrabold tracking-wider">
                    03
                  </span>
                  <h2
                    id="keunggulan-heading"
                    className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0A1647] uppercase leading-tight"
                  >
                    KENAPA PILIH{" "}
                    <span className="text-[#2400FF]">BERESKANTUGAS?</span>
                  </h2>
                  <div className="w-16 h-1 rounded-full bg-[#16A34A]" />
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Kami memadukan ketelitian tata naskah akademik dengan standar rekayasa web modern—bukan cuma selesai, tapi benar-benar rapi.
                  </p>
                </div>

                <div className="space-y-3">
                  {BENEFITS.map((item, idx) => {
                    const isGreen = item.accent === "green";
                    return (
                      <RevealItem key={item.number} index={idx}>
                        <div className="flex items-stretch gap-3 bg-white rounded-2xl p-3 sm:p-3.5 border border-blue-950/10 shadow-[0_6px_22px_-12px_rgba(10,22,71,0.12)]">
                          <div
                            className={`w-12 sm:w-14 rounded-xl font-mono text-base sm:text-lg font-extrabold text-white flex items-center justify-center shrink-0 ${
                              isGreen ? "bg-[#16A34A]" : "bg-[#2400FF]"
                            }`}
                          >
                            {item.number}
                          </div>
                          <div className="min-w-0 py-0.5">
                            <h3
                              className={`text-sm sm:text-[15px] font-extrabold leading-snug ${
                                isGreen ? "text-[#15803D]" : "text-[#1E3A8A]"
                              }`}
                            >
                              {item.title}
                            </h3>
                            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-0.5">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </RevealItem>
                    );
                  })}
                </div>
              </div>

              {/* Right Flat 2D Student Illustration */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="relative w-full max-w-[520px] rounded-[2rem] bg-[#F2F5FE] border border-blue-950/8 p-3 sm:p-5 overflow-hidden shadow-[0_20px_50px_-28px_rgba(10,22,71,0.2)]">
                  <img
                    src="/illustrations/benefits-student.webp"
                    alt="Ilustrasi mahasiswa bekerja tenang saat tugas akademik dan proyek tertata rapi"
                    width={1152}
                    height={864}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-auto rounded-2xl no-image-overlay"
                  />
                  <span aria-hidden="true" className="absolute inset-0 z-[1]" />
                </div>
              </div>
            </div>
          </RevealSection>

          {/* ================= 04. DAFTAR LAYANAN (SLIDE 05 BLUE-HEADERED GROUP CARDS) ================= */}
          <RevealSection
            id="layanan"
            ariaLabelledBy="layanan-heading"
            className="relative space-y-8 scroll-mt-24"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute top-0 right-0 w-24 h-24 ref-dot-grid opacity-70"
            />

            <div className="space-y-2.5 max-w-2xl">
              <span className="inline-flex items-center px-3 py-1 rounded-br-xl rounded-tl-xl bg-[#2400FF] text-white font-mono text-xs font-extrabold tracking-wider">
                04
              </span>
              <h2
                id="layanan-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0A1647] uppercase leading-tight"
              >
                DAFTAR LAYANAN{" "}
                <span className="text-[#2400FF]">YANG KAMI HANDLE</span>
              </h2>
              <div className="w-16 h-1 rounded-full bg-[#16A34A]" />
              <p className="text-sm text-slate-600 leading-relaxed">
                Klik salah satu layanan di bawah untuk melihat rincian pengerjaan, format file output, dan langsung pesan via WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
              {SERVICE_GROUPS.map((group, gIdx) => {
                const GroupIcon = GROUP_ICONS[group.id];
                const groupServices = group.serviceIds
                  .map((id) => SERVICES.find((s) => s.id === id))
                  .filter((s): s is ServiceItem => Boolean(s));
                const isWide = groupServices.length > 2;

                return (
                  <RevealItem
                    key={group.id}
                    index={gIdx}
                    className={`h-full ${isWide ? "lg:col-span-6" : "lg:col-span-3"}`}
                  >
                    <div className="h-full flex flex-col rounded-3xl bg-white border border-blue-950/10 shadow-[0_14px_38px_-18px_rgba(10,22,71,0.14)] overflow-hidden">
                      {/* Signature Blue Card Header (Slide 05) */}
                      <div className="bg-gradient-to-r from-[#0A1647] via-[#13299A] to-[#2400FF] px-5 py-4 flex items-center gap-3.5 text-white">
                        <span className="w-11 h-11 rounded-full bg-[#22C55E] text-[#052E16] flex items-center justify-center shrink-0 shadow-sm">
                          <GroupIcon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-base font-extrabold tracking-tight leading-snug">
                            {group.title}
                          </h3>
                          <p className="text-[11.5px] text-blue-100/85 leading-snug">
                            {group.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Clickable Service Items inside the Group (2x2 for wide group, 1x2 for compact groups = balanced equal height!) */}
                      <div
                        className={`p-4 sm:p-5 flex-1 grid gap-3 ${
                          isWide
                            ? "grid-cols-1 sm:grid-cols-2"
                            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1"
                        }`}
                      >
                        {groupServices.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => setActiveService(service)}
                            className="group h-full w-full text-left p-3.5 rounded-2xl bg-[#F6F9FF] hover:bg-[#EEF3FF] border border-blue-950/8 hover:border-[#2400FF]/40 transition-all cursor-pointer flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2400FF]"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-extrabold text-sm text-[#0A1647] group-hover:text-[#2400FF] transition-colors">
                                  {service.title}
                                </span>
                                <ArrowUpRight
                                  className="w-4 h-4 text-slate-400 group-hover:text-[#2400FF] transition-colors shrink-0"
                                  aria-hidden="true"
                                />
                              </div>
                              <p className="text-xs text-slate-600 leading-relaxed mt-1 line-clamp-2">
                                {service.summary}
                              </p>
                            </div>
                            {/* Signature Short Green Accent Bar (Slide 05) */}
                            <span className="block mt-3 w-10 h-1 rounded-full bg-[#16A34A]/70 group-hover:w-16 group-hover:bg-[#16A34A] transition-all" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </RevealItem>
                );
              })}
            </div>
          </RevealSection>

          {/* ================= 05. CONTOH TUGAS & PROYEK SELESAI ================= */}
          <RevealSection
            id="hasil"
            ariaLabelledBy="hasil-heading"
            className="scroll-mt-24"
          >
            <ProjectShowcase />
          </RevealSection>

          {/* ================= 06. CARA ORDER (SLIDE 08 NUMBERED CIRCULAR CARDS) ================= */}
          <RevealSection
            id="cara-order"
            ariaLabelledBy="cara-order-heading"
            className="space-y-10 scroll-mt-24"
          >
            <div className="text-center max-w-2xl mx-auto space-y-2.5">
              <span className="inline-flex items-center px-3 py-1 rounded-br-xl rounded-tl-xl bg-[#2400FF] text-white font-mono text-xs font-extrabold tracking-wider">
                06
              </span>
              <h2
                id="cara-order-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0A1647] uppercase leading-tight"
              >
                ALUR ORDER{" "}
                <span className="text-[#2400FF]">SIMPEL &amp; CEPAT</span>
              </h2>
              <div className="w-16 h-1 rounded-full bg-[#16A34A] mx-auto" />
              <p className="text-sm text-slate-600">
                Empat langkah ringkas dari konsultasi gratis sampai file akhir siap dikumpulkan.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-3">
              {ORDER_STEPS.map((item, idx) => {
                const circleBg =
                  item.accent === "green"
                    ? "bg-[#16A34A]"
                    : item.accent === "navy"
                    ? "bg-[#0A1647]"
                    : "bg-[#2400FF]";

                return (
                  <RevealItem key={item.step} index={idx} className="h-full">
                    <div className="relative h-full pt-8">
                      {/* Floating Numbered Circle Badge (Slide 08 Motif) */}
                      <div
                        className={`absolute top-0 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full ${circleBg} text-white font-mono text-lg font-extrabold flex items-center justify-center shadow-[0_10px_24px_-6px_rgba(10,22,71,0.35)] border-4 border-[#F4F7FF] z-10`}
                      >
                        {item.step}
                      </div>

                      <div className="h-full rounded-3xl bg-white border border-blue-950/10 px-5 pb-6 pt-10 text-center shadow-[0_12px_32px_-16px_rgba(10,22,71,0.12)] flex flex-col items-center">
                        <h3 className="font-extrabold text-sm sm:text-[15px] text-[#0A1647]">
                          {item.title}
                        </h3>
                        <span className="text-[11px] font-bold text-[#2400FF] mt-0.5">
                          {item.subtitle}
                        </span>
                        <span className="w-10 h-1 rounded-full bg-[#16A34A] my-3.5" />
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </RevealItem>
                );
              })}
            </div>
          </RevealSection>

          {/* ================= FAQ (NATIVE DETAILS ACCORDION) ================= */}
          <RevealSection
            id="faq"
            ariaLabelledBy="faq-heading"
            className="space-y-6 scroll-mt-24"
          >
            <div className="space-y-2">
              <h2
                id="faq-heading"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A1647] uppercase"
              >
                PERTANYAAN <span className="text-[#2400FF]">UMUM (FAQ)</span>
              </h2>
              <div className="w-14 h-1 rounded-full bg-[#16A34A]" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
              {FAQ_ITEMS.map((faq) => (
                <details
                  key={faq.question}
                  className="faq-item rounded-2xl bg-white border border-blue-950/10 hover:border-[#2400FF]/40 transition-colors shadow-2xs"
                >
                  <summary className="flex items-center justify-between gap-3 px-5 py-4 text-sm font-bold text-[#0A1647] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2400FF] rounded-2xl">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="faq-chevron w-4 h-4 text-[#2400FF] flex-shrink-0"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-blue-950/8 pt-3">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </RevealSection>

          {/* ================= 07. FORM ORDER CEPAT WHATSAPP ================= */}
          <RevealSection
            id="order"
            ariaLabelledBy="order-heading"
            className="scroll-mt-24"
          >
            <QuickOrderCard
              selectedServiceId={orderServiceId}
              onChangeServiceId={setOrderServiceId}
            />
          </RevealSection>
        </main>

        {/* ================= CLOSING DEEP NAVY BANNER & FOOTER (SLIDE 10 STYLE) ================= */}
        <footer className="bg-[#0A1647] text-white border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug">
                  Lebih <span className="text-[#4ADE80]">Rapi.</span>{" "}
                  Lebih <span className="text-[#8BB4FF]">Cepat.</span>{" "}
                  Bebas <span className="text-[#4ADE80]">Drama.</span>
                </p>
                <p className="text-xs sm:text-sm text-blue-100/75">
                  bereskantugas — Studio dokumen akademik, presentasi visual, dan pengembangan web.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={heroWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 px-5 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-[#052E16] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp ({WHATSAPP_DISPLAY})</span>
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 px-5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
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
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
              </div>
            </div>

            <div className="pt-5 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-200/65">
              <p>© 2026 bereskantugas. Bukan cuma selesai, tapi rapi.</p>
              <p>Tips MS Word &amp; Pemrograman rutin di {INSTAGRAM_HANDLE}</p>
            </div>
          </div>
        </footer>

        {/* Native <dialog> Service Detail Modal */}
        <ServiceDialog
          service={activeService}
          onClose={() => setActiveService(null)}
          onSelectForOrder={handleSelectForOrder}
        />
      </div>
    </MotionConfig>
  );
}
