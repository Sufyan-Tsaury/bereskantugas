"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  Globe2,
  Presentation,
} from "lucide-react";
import { SHOWCASE_ITEMS, type ShowcaseItem } from "@/data/content";
import { DocumentPreviewDialog } from "@/components/DocumentPreviewDialog";

type FilterType = "semua" | "dokumen" | "digital";

const FILTERS: { id: FilterType; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "dokumen", label: "Dokumen" },
  { id: "digital", label: "Web & Coding" },
];

function WebPreviewVisual({ item }: { item: ShowcaseItem }) {
  return (
    <div className="w-[84%] rounded-xl bg-white border border-blue-950/10 shadow-[0_12px_28px_-10px_rgba(10,22,71,0.18)] overflow-hidden transition-transform duration-300 group-hover:scale-[1.03]">
      {/* Minimal browser bar */}
      <div className="h-6 bg-[#EEF4FF] border-b border-blue-950/10 px-2.5 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-slate-300" />
          <span className="w-2 h-2 rounded-full bg-slate-300" />
          <span className="w-2 h-2 rounded-full bg-slate-300" />
        </div>
        <span className="font-mono text-[9px] text-slate-500 truncate max-w-[140px]">
          {item.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </span>
      </div>
      {/* Clean structured preview body */}
      <div className="p-3.5 space-y-2.5 bg-white">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#0A1647] truncate">
            {item.title}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#16A34A]/12 text-[#16A34A] text-[9px] font-bold whitespace-nowrap">
            LIVE
          </span>
        </div>
        <div className="space-y-1.5">
          <div className="h-2 rounded-full bg-[#E2EBFF] w-full" />
          <div className="h-2 rounded-full bg-[#EEF4FF] w-4/5" />
        </div>
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          {item.tags.slice(0, 3).map((t) => (
            <div
              key={t}
              className="py-1 px-1.5 rounded-md bg-[#F4F7FF] border border-blue-950/10 text-center font-mono text-[8.5px] font-semibold text-slate-600 truncate"
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("semua");
  const [previewItem, setPreviewItem] = useState<ShowcaseItem | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const filtered: ShowcaseItem[] =
    activeFilter === "semua"
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === activeFilter);

  const handleFilterChange = (id: FilterType) => {
    setActiveFilter(id);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const scrollTrack = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 372, behavior: "smooth" });
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2.5">
          <span className="inline-flex items-center px-3 py-1 rounded-br-xl rounded-tl-xl bg-[#2400FF] text-white font-mono text-xs font-extrabold tracking-wider">
            05
          </span>
          <h2
            id="hasil-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0A1647] uppercase leading-tight"
          >
            CONTOH TUGAS &amp;{" "}
            <span className="text-[#2400FF]">PROYEK SELESAI</span>
          </h2>
          <div className="w-16 h-1 rounded-full bg-[#16A34A]" />
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
            Geser ke samping untuk melihat sample dokumen (pratinjau 60% dengan sensor privasi) dan proyek web kami.
          </p>
        </div>

        {/* Filter Pills + Desktop Carousel Arrows */}
        <div className="flex items-center justify-between md:justify-end gap-2.5 shrink-0">
          <div
            role="tablist"
            aria-label="Filter contoh hasil"
            className="inline-flex items-center p-1 rounded-full bg-white border border-blue-950/12 shadow-2xs"
          >
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(f.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-slate-600 hover:text-[#0A1647]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="showcaseFilterPill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#0A1647]"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop Prev / Next Arrows */}
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Geser proyek ke kiri"
              className="w-10 h-10 rounded-full bg-white border border-blue-950/15 hover:border-[#2400FF] text-[#0A1647] hover:text-[#2400FF] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
            >
              <ChevronLeft className="w-4.5 h-4.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Geser proyek ke kanan"
              className="w-10 h-10 rounded-full bg-white border border-blue-950/15 hover:border-[#2400FF] text-[#0A1647] hover:text-[#2400FF] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
            >
              <ChevronRight className="w-4.5 h-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Track (Mobile swipe with peeking edges + Desktop 3-card carousel) */}
      <div
        ref={trackRef}
        className="flex overflow-x-auto snap-x snap-mandatory gap-4 lg:gap-5 -mx-4 px-5 sm:mx-0 sm:px-0 pb-4 pt-1 no-scrollbar scroll-smooth"
      >
        {filtered.map((item) => {
          const isDoc = item.category === "dokumen";
          const isPpt = item.samplePreview?.orientation === "landscape";

          const CardBody = (
            <article className="h-full flex flex-col rounded-3xl bg-white border border-blue-950/10 hover:border-[#2400FF]/50 shadow-[0_10px_30px_-14px_rgba(10,22,71,0.12)] hover:shadow-[0_20px_42px_-16px_rgba(36,0,255,0.22)] overflow-hidden transition-all duration-200 hover:-translate-y-1">
              {/* Top Visual Preview Box */}
              <div className="relative h-52 bg-gradient-to-b from-[#E5EEFF] to-[#F5F8FF] border-b border-blue-950/8 flex items-center justify-center p-4 overflow-hidden">
                {/* Top-Right Pill Badge */}
                <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-white/95 border border-blue-950/12 font-mono text-[10px] font-extrabold tracking-wider text-[#0A1647] shadow-2xs">
                  {item.codeBadge}
                </span>

                {item.samplePreview ? (
                  <div
                    className={`relative rounded-lg overflow-hidden border border-blue-950/12 bg-white shadow-[0_14px_28px_-10px_rgba(10,22,71,0.24)] transition-transform duration-300 group-hover:scale-[1.04] ${
                      isPpt ? "w-[86%] aspect-video" : "h-[172px] aspect-[210/297]"
                    }`}
                  >
                    <img
                      src={item.samplePreview.thumb}
                      alt={`Pratinjau ${item.title}`}
                      loading="lazy"
                      draggable={false}
                      className="w-full h-full object-cover object-top no-image-overlay"
                    />
                    <span aria-hidden="true" className="absolute inset-0 z-[1]" />
                  </div>
                ) : (
                  <WebPreviewVisual item={item} />
                )}
              </div>

              {/* Card Body */}
              <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  {/* Icon + Title + Accent Subtitle */}
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EEF3FF] text-[#2400FF] border border-[#2400FF]/15 flex items-center justify-center shrink-0 mt-0.5">
                      {!isDoc ? (
                        <Globe2 className="w-4.5 h-4.5" aria-hidden="true" />
                      ) : isPpt ? (
                        <Presentation className="w-4.5 h-4.5" aria-hidden="true" />
                      ) : (
                        <FileText className="w-4.5 h-4.5" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-extrabold text-[15px] text-[#0A1647] group-hover:text-[#2400FF] transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs font-bold text-[#2400FF] mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>

                  {/* Left-Bordered Spec Callout Box */}
                  <div className="rounded-xl bg-[#F4F7FF] border border-blue-950/10 border-l-[3px] border-l-[#2400FF] px-3.5 py-2.5 space-y-1">
                    <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0A1647]/65">
                      {item.specLabel}:
                    </span>
                    <p className="text-[11.5px] text-slate-700 leading-relaxed">
                      &ldquo;{item.specText}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Footer Tags + Action Cue */}
                <div className="pt-3 border-t border-blue-950/8 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#EEF4FF] text-[#0A1647]/80 border border-blue-950/8"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.samplePreview ? (
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2400FF] whitespace-nowrap shrink-0">
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#0A1647] group-hover:text-[#2400FF] transition-colors whitespace-nowrap shrink-0">
                      <span>Live</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  )}
                </div>
              </div>
            </article>
          );

          const cardWrapperClass =
            "group block w-[82vw] max-w-[325px] sm:w-[348px] lg:w-[356px] shrink-0 snap-center sm:snap-start text-left";

          return item.samplePreview ? (
            <button
              key={item.id}
              type="button"
              onClick={() => setPreviewItem(item)}
              className={`${cardWrapperClass} cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2400FF] rounded-3xl`}
            >
              {CardBody}
            </button>
          ) : (
            <a
              key={item.id}
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cardWrapperClass}
            >
              {CardBody}
            </a>
          );
        })}
      </div>

      {/* Interactive Document Preview Modal Viewer */}
      <DocumentPreviewDialog
        item={previewItem}
        onClose={() => setPreviewItem(null)}
      />
    </div>
  );
}
