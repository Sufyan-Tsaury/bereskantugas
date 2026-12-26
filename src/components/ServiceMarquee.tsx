"use client";

import type { ServiceItem } from "@/data/content";

interface ServiceMarqueeProps {
  services: ServiceItem[];
}

export function ServiceMarquee({ services }: ServiceMarqueeProps) {
  return (
    <div className="space-y-3 select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-[#0A1647]/65">
          Layanan yang Kami Handle
        </p>
        <span className="hidden sm:inline-block w-14 h-1 rounded-full bg-[#16A34A]" />
      </div>

      {/* Pure visual single-row continuous marquee (non-interactive, full-bleed blue-wave cards) */}
      <div className="marquee-viewport py-2 pointer-events-none">
        <div className="marquee-track is-running">
          <div className="marquee-group">
            {services.map((service) => (
              <div
                key={service.id}
                className="relative w-[195px] sm:w-[270px] aspect-[16/9] flex-shrink-0 rounded-2xl bg-white border border-blue-950/10 shadow-[0_8px_22px_-10px_rgba(10,22,71,0.18)] overflow-hidden"
              >
                <img
                  src={service.marqueeImage}
                  alt={service.title}
                  width={540}
                  height={304}
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-cover no-image-overlay"
                />
                <span aria-hidden="true" className="absolute inset-0 z-[1]" />
              </div>
            ))}
          </div>

          <div className="marquee-group" aria-hidden="true">
            {services.map((service) => (
              <div
                key={`dup-${service.id}`}
                className="relative w-[195px] sm:w-[270px] aspect-[16/9] flex-shrink-0 rounded-2xl bg-white border border-blue-950/10 shadow-[0_8px_22px_-10px_rgba(10,22,71,0.18)] overflow-hidden"
              >
                <img
                  src={service.marqueeImage}
                  alt=""
                  width={540}
                  height={304}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-cover no-image-overlay"
                />
                <span aria-hidden="true" className="absolute inset-0 z-[1]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
