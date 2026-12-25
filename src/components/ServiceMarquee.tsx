"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { ServiceItem } from "@/data/content";

interface ServiceMarqueeProps {
  services: ServiceItem[];
  onSelectService: (service: ServiceItem) => void;
}

export function ServiceMarquee({ services, onSelectService }: ServiceMarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3 px-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
          Layanan yang Kami Handle
        </p>
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-neutral-200 hover:border-neutral-400 text-[11px] font-semibold text-neutral-700 hover:text-neutral-950 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2400FF]"
        >
          {isPaused ? (
            <>
              <Play className="w-3 h-3" aria-hidden="true" />
              <span>Lanjutkan</span>
            </>
          ) : (
            <>
              <Pause className="w-3 h-3" aria-hidden="true" />
              <span>Jeda</span>
            </>
          )}
        </button>
      </div>

      {/* Single-row spacious marquee */}
      <div className="marquee-viewport py-2">
        <div className={`marquee-track ${isPaused ? "" : "is-running"}`}>
          {/* Primary track */}
          <div className="marquee-group">
            {services.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                aria-label={`Lihat detail layanan ${service.title}`}
                className="group relative w-[180px] sm:w-[255px] aspect-[25/12] flex-shrink-0 rounded-2xl bg-white border border-neutral-200/90 hover:border-[#2400FF]/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_24px_-8px_rgba(36,0,255,0.16)] overflow-hidden transition-all duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2400FF] cursor-pointer"
              >
                <img
                  src={service.marqueeImage}
                  alt={service.title}
                  width={500}
                  height={240}
                  className="w-full h-full object-contain p-2 sm:p-2.5 select-none pointer-events-none"
                />
              </button>
            ))}
          </div>

          {/* Seamless duplicate track (hidden from assistive tech & reduced motion) */}
          <div className="marquee-group" aria-hidden="true">
            {services.map((service) => (
              <button
                key={`dup-${service.id}`}
                type="button"
                tabIndex={-1}
                onClick={() => onSelectService(service)}
                className="group relative w-[180px] sm:w-[255px] aspect-[25/12] flex-shrink-0 rounded-2xl bg-white border border-neutral-200/90 hover:border-[#2400FF]/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_24px_-8px_rgba(36,0,255,0.16)] overflow-hidden transition-all duration-200 hover:-translate-y-1 cursor-pointer"
              >
                <img
                  src={service.marqueeImage}
                  alt=""
                  width={500}
                  height={240}
                  loading="lazy"
                  className="w-full h-full object-contain p-2 sm:p-2.5 select-none pointer-events-none"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-center text-[11px] text-neutral-400">
        Klik kartu mana saja untuk lihat cakupan pengerjaan &amp; estimasi
      </p>
    </div>
  );
}
