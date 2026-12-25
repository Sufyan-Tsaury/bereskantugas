"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, FileText, Globe2, Sparkles } from "lucide-react";
import { SHOWCASE_ITEMS, type ShowcaseItem } from "@/data/content";

type FilterType = "semua" | "digital" | "dokumen";

const FILTERS: { id: FilterType; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "digital", label: "Web & Coding" },
  { id: "dokumen", label: "Dokumen" },
];

export function ProjectShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("semua");

  const filtered: ShowcaseItem[] =
    activeFilter === "semua"
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <h2
            id="hasil-heading"
            className="text-xl font-extrabold tracking-tight text-neutral-950"
          >
            Contoh Tugas &amp; Proyek Selesai
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500">
            Sebagian karya web, aplikasi, dan tata letak dokumen yang pernah kami tangani.
          </p>
        </div>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter contoh hasil"
          className="inline-flex items-center p-1 rounded-full bg-neutral-100 border border-neutral-200/80 self-start sm:self-auto"
        >
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveFilter(f.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-neutral-600 hover:text-neutral-950"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="showcaseFilterPill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-neutral-950"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => {
            const isDigital = item.category === "digital";
            const CardInner = (
              <div className="h-full flex flex-col justify-between p-4 rounded-2xl bg-white border border-neutral-200/90 hover:border-neutral-400 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.08)]">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="w-8 h-8 rounded-xl bg-neutral-100 border border-neutral-200/80 text-neutral-800 flex items-center justify-center flex-shrink-0">
                        {isDigital ? (
                          <Globe2 className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <FileText className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                      <span className="text-[11px] font-bold text-neutral-500">
                        {item.categoryTag}
                      </span>
                      {item.highlightBadge && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#2400FF]/10 text-[#2400FF]">
                          <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                          {item.highlightBadge}
                        </span>
                      )}
                    </div>
                    {item.liveUrl && (
                      <ArrowUpRight
                        className="w-4 h-4 text-neutral-400 group-hover:text-[#2400FF] transition-colors flex-shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-bold text-sm text-neutral-950 group-hover:text-[#2400FF] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] font-medium px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {item.liveUrl && (
                    <span className="text-[11px] font-bold text-neutral-900 whitespace-nowrap">
                      Live ↗
                    </span>
                  )}
                </div>
              </div>
            );

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {item.liveUrl ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full"
                  >
                    {CardInner}
                  </a>
                ) : (
                  <div className="group h-full">{CardInner}</div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
