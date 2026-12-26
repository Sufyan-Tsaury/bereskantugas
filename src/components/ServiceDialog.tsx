"use client";

import { useEffect, useRef } from "react";
import { Check, MessageCircle, X, FileCheck2, ArrowDownRight } from "lucide-react";
import { buildWhatsAppUrl, type ServiceItem } from "@/data/content";

interface ServiceDialogProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectForOrder: (service: ServiceItem) => void;
}

export function ServiceDialog({
  service,
  onClose,
  onSelectForOrder,
}: ServiceDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (service) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [service]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (
        !("closedBy" in HTMLDialogElement.prototype) &&
        pressedOutside &&
        isOutside(e)
      ) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  const waHref = service
    ? buildWhatsAppUrl(
        `Halo Bereskan Tugas, saya mau tanya / order layanan *${service.title}*. Boleh konsultasi dulu?`
      )
    : "#";

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="service-dialog-title"
      className="service-dialog m-auto p-0 rounded-3xl max-w-lg w-[calc(100%-1.5rem)] bg-white text-[#0A1647] shadow-2xl border border-blue-950/15 overflow-hidden"
    >
      {service && (
        <div>
          {/* Top Header */}
          <div className="p-4 sm:p-5 border-b border-blue-950/10 bg-[#F4F7FF] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#2400FF]">
                {service.categoryLabel}
              </span>
              <h1
                id="service-dialog-title"
                className="text-base sm:text-lg font-extrabold tracking-tight text-[#0A1647] truncate"
              >
                {service.title}
              </h1>
            </div>
            <form method="dialog">
              <button
                type="submit"
                aria-label="Tutup detail layanan"
                className="w-11 h-11 rounded-full bg-white hover:bg-[#E5ECFF] border border-blue-950/10 flex items-center justify-center text-[#0A1647] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Body */}
          <div className="p-4 sm:p-5 space-y-4 max-h-[68vh] overflow-y-auto">
            <div className="relative rounded-2xl border border-blue-950/10 bg-[#EEF4FF] overflow-hidden aspect-[16/8]">
              <img
                src={service.marqueeImage}
                alt={service.title}
                width={540}
                height={270}
                draggable={false}
                className="w-full h-full object-cover no-image-overlay"
              />
              <span aria-hidden="true" className="absolute inset-0 z-[1]" />
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {service.description}
            </p>

            <div className="space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0A1647]">
                Yang Kami Kerjakan
              </p>
              <ul className="space-y-2">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                  >
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#16A34A]/15 text-[#16A34A] flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3" strokeWidth={2.75} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4F7FF] border border-blue-950/10 text-xs text-slate-700">
              <FileCheck2 className="w-4 h-4 text-[#2400FF] flex-shrink-0" aria-hidden="true" />
              <span>
                <strong className="text-[#0A1647]">Output:</strong>{" "}
                {service.outputFormat}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="p-4 sm:p-5 border-t border-blue-950/10 bg-white flex flex-col sm:flex-row gap-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              autoFocus
              className="flex-1 min-h-11 px-4 rounded-full bg-[#2400FF] hover:bg-[#1C00CC] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Pesan via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => {
                onSelectForOrder(service);
                dialogRef.current?.close();
              }}
              className="min-h-11 px-4 rounded-full bg-[#EEF4FF] hover:bg-[#DFE9FF] text-[#0A1647] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Isi di Form</span>
              <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
