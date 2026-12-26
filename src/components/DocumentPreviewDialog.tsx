"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Lock,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { buildWhatsAppUrl, type ShowcaseItem } from "@/data/content";

interface DocumentPreviewDialogProps {
  item: ShowcaseItem | null;
  onClose: () => void;
}

export function DocumentPreviewDialog({
  item,
  onClose,
}: DocumentPreviewDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pointerDownOutsideRef = useRef(false);
  const [pageIndex, setPageIndex] = useState(0);

  const preview = item?.samplePreview ?? null;
  const pages = preview?.pages ?? [];
  const total = pages.length;
  const activePage = pages[pageIndex] ?? pages[0] ?? null;

  useEffect(() => {
    setPageIndex(0);
  }, [item?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (item && preview) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [item, preview]);

  // Keyboard arrow navigation while modal is open
  useEffect(() => {
    if (!item || !preview || total === 0) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPageIndex((prev) => Math.max(0, prev - 1));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setPageIndex((prev) => Math.min(total - 1, prev + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, preview, total]);

  const isOutsideRect = (
    dialog: HTMLDialogElement,
    clientX: number,
    clientY: number
  ) => {
    const rect = dialog.getBoundingClientRect();
    return (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    );
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || event.target !== dialog) {
      pointerDownOutsideRef.current = false;
      return;
    }
    pointerDownOutsideRef.current = isOutsideRect(
      dialog,
      event.clientX,
      event.clientY
    );
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || !pointerDownOutsideRef.current) return;
    pointerDownOutsideRef.current = false;
    if (
      event.target === dialog &&
      isOutsideRect(dialog, event.clientX, event.clientY)
    ) {
      dialog.close();
    }
  };

  const waUrl = item
    ? buildWhatsAppUrl(
        `Halo bereskantugas, saya sudah lihat sample "${item.title}". Saya mau konsultasi untuk pengerjaan tugas serupa.`
      )
    : "#";

  const isLandscape = preview?.orientation === "landscape";

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="doc-preview-title"
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="service-dialog m-auto p-0 rounded-3xl w-[calc(100%-1.25rem)] max-w-2xl bg-white text-neutral-900 border border-neutral-200/90 shadow-2xl overflow-hidden"
    >
      {item && preview && activePage && (
        <div className="flex flex-col max-h-[90dvh]">
          {/* Header */}
          <div className="px-4 sm:px-5 py-3.5 border-b border-neutral-200/90 bg-neutral-50/90 flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#2400FF]/10 text-[#2400FF]">
                  {item.codeBadge}
                </span>
                <span className="text-[11px] font-semibold text-neutral-500 truncate">
                  {preview.originalPages > preview.totalPages
                    ? `Ringkasan ${preview.totalPages} dari ${preview.originalPages} hal`
                    : `${preview.totalPages} ${isLandscape ? "slide" : "halaman"}`}
                </span>
              </div>
              <h1
                id="doc-preview-title"
                className="text-sm sm:text-base font-extrabold tracking-tight text-neutral-950 truncate mt-0.5"
              >
                {item.title}
              </h1>
            </div>

            <form method="dialog" className="shrink-0">
              <button
                type="submit"
                aria-label="Tutup pratinjau dokumen"
                className="w-11 h-11 rounded-full bg-white hover:bg-neutral-200/80 border border-neutral-200 flex items-center justify-center text-neutral-700 hover:text-neutral-950 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Document Stage */}
          <div className="flex-1 overflow-y-auto bg-neutral-100/90 p-3 sm:p-5 flex flex-col items-center justify-start gap-3">
            {/* Page Image Frame */}
            <div
              className={`relative w-full mx-auto rounded-2xl overflow-hidden bg-white border border-neutral-200/90 shadow-[0_14px_34px_-14px_rgba(11,18,32,0.22)] ${
                isLandscape ? "max-w-[600px]" : "max-w-[440px]"
              }`}
              onContextMenu={(e) => e.preventDefault()}
            >
              <img
                key={activePage.src}
                src={activePage.src}
                alt={`${item.title} — ${isLandscape ? "Slide" : "Halaman"} ${activePage.page}`}
                draggable={false}
                className="w-full h-auto block no-image-overlay"
              />
              <span aria-hidden="true" className="absolute inset-0 z-[1]" />

              {/* Subtle Top-Left Page Status Badge */}
              <div className="absolute top-2.5 left-2.5 z-[2] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-950/80 text-white text-[10px] font-bold backdrop-blur-xs">
                {activePage.blurred && (
                  <Lock className="w-3 h-3 text-neutral-300" aria-hidden="true" />
                )}
                <span>
                  {isLandscape ? "Slide" : "Hal"} {activePage.page} / {total}
                  {activePage.blurred ? " · Pratinjau Terproteksi" : ""}
                </span>
              </div>
            </div>

            {/* Privacy Notice */}
            <p className="inline-flex items-center gap-1.5 text-[11px] text-neutral-500 text-center max-w-md leading-snug">
              <ShieldCheck
                className="w-3.5 h-3.5 text-[#2400FF] shrink-0"
                aria-hidden="true"
              />
              <span>
                Identitas klien &amp; sebagian halaman tengah disensor blur halus
                untuk menjaga privasi dan hak cipta.
              </span>
            </p>
          </div>

          {/* Controls + Page Strip + CTA Footer */}
          <div className="px-4 sm:px-5 py-3.5 border-t border-neutral-200/90 bg-white space-y-3 shrink-0">
            {/* Quick Page Jump Pills */}
            <div
              role="navigation"
              aria-label="Navigasi halaman dokumen"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
            >
              {pages.map((p, idx) => {
                const isCurrent = idx === pageIndex;
                return (
                  <button
                    key={p.page}
                    type="button"
                    onClick={() => setPageIndex(idx)}
                    aria-current={isCurrent ? "page" : undefined}
                    aria-label={`${isLandscape ? "Slide" : "Halaman"} ${p.page}${p.blurred ? " (disensor blur)" : ""}`}
                    className={`min-w-[34px] h-8 px-2 rounded-lg text-[11px] font-bold inline-flex items-center justify-center gap-1 shrink-0 transition-colors cursor-pointer border ${
                      isCurrent
                        ? "bg-[#2400FF] text-white border-[#2400FF]"
                        : p.blurred
                        ? "bg-neutral-100 text-neutral-500 border-neutral-200 hover:border-neutral-400"
                        : "bg-white text-neutral-800 border-neutral-200 hover:border-neutral-400"
                    }`}
                  >
                    {p.blurred && (
                      <Lock className="w-2.5 h-2.5 opacity-75" aria-hidden="true" />
                    )}
                    <span>{p.page}</span>
                  </button>
                );
              })}
            </div>

            {/* Prev / Next + Primary Order CTA */}
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPageIndex((prev) => Math.max(0, prev - 1))}
                  disabled={pageIndex === 0}
                  aria-label="Halaman sebelumnya"
                  className="min-h-11 px-3.5 rounded-full bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 disabled:pointer-events-none text-neutral-900 text-xs font-bold inline-flex items-center gap-1 border border-neutral-200 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPageIndex((prev) => Math.min(total - 1, prev + 1))
                  }
                  disabled={pageIndex === total - 1}
                  aria-label="Halaman berikutnya"
                  className="min-h-11 px-3.5 rounded-full bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 disabled:pointer-events-none text-neutral-900 text-xs font-bold inline-flex items-center gap-1 border border-neutral-200 transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                autoFocus
                className="flex-1 sm:flex-initial min-h-11 px-5 rounded-full bg-[#2400FF] hover:bg-[#1C00CC] text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_-6px_rgba(36,0,255,0.45)] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order Serupa via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
