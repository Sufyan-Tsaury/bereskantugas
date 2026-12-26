"use client";

import type { ServiceItem } from "@/data/content";

interface ServiceMarqueeProps {
  services: ServiceItem[];
}

export function ServiceMarquee({ services }: ServiceMarqueeProps) {
  return (
    <div className="space-y-3 select-none">
      <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500 px-1">
        Layanan yang Kami Handle
      </p>

      {/* Pure visual single-row continuous marquee (non-interactive) */}
      <div className="marquee-viewport py-2 pointer-events-none">
        <div className="marquee-track is-running">
          <div className="marquee-group">
            {services.map((service) => (
              <div
                key={service.id}
                className="relative w-[180px] sm:w-[255px] aspect-[25/12] flex-shrink-0 rounded-2xl bg-white border border-neutral-200/90 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.06)] overflow-hidden"
              >
                <img
                  src={service.marqueeImage}
                  alt={service.title}
                  width={500}
                  height={240}
                  draggable={false}
                  className="w-full h-full object-contain p-2 sm:p-2.5 no-image-overlay"
                />
              </div>
            ))}
          </div>

          <div className="marquee-group" aria-hidden="true">
            {services.map((service) => (
              <div
                key={`dup-${service.id}`}
                className="relative w-[180px] sm:w-[255px] aspect-[25/12] flex-shrink-0 rounded-2xl bg-white border border-neutral-200/90 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.06)] overflow-hidden"
              >
                <img
                  src={service.marqueeImage}
                  alt=""
                  width={500}
                  height={240}
                  loading="lazy"
                  draggable={false}
                  className="w-full h-full object-contain p-2 sm:p-2.5 no-image-overlay"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
