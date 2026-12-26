"use client";

import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX, Maximize2 } from "lucide-react";
import { PROCESS_VIDEOS, type ProcessVideoItem } from "@/data/content";

function VideoCard({ video }: { video: ProcessVideoItem }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTimeText, setCurrentTimeText] = useState("00:00");
  const [durationText, setDurationText] = useState(video.duration);

  const formatTime = (sec: number) => {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = videoRef.current;
    if (!el || !el.duration) return;
    const pct = Number(e.target.value);
    el.currentTime = (pct / 100) * el.duration;
    setProgress(pct);
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <article className="rounded-3xl bg-[#101D5A] border border-white/12 overflow-hidden shadow-[0_20px_50px_-24px_rgba(0,0,0,0.55)] flex flex-col">
      {/* 16:9 Video Stage */}
      <div className="relative aspect-video bg-[#070E30] overflow-hidden group">
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDurationText(formatTime(d));
          }}
          onTimeUpdate={(e) => {
            const el = e.currentTarget;
            if (el.duration > 0) {
              setProgress((el.currentTime / el.duration) * 100);
              setCurrentTimeText(formatTime(el.currentTime));
            }
          }}
          onClick={togglePlay}
          className="w-full h-full object-cover cursor-pointer"
        />

        {/* Top-Left Category Badge */}
        <span className="pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-[#0A1647]/85 border border-white/15 font-mono text-[10px] font-bold tracking-wider text-emerald-300 backdrop-blur-xs">
          {video.badge}
        </span>

        {/* Center Play Overlay Button (Unified Brand Blue + Emerald ring) */}
        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`Putar video ${video.title}`}
            className="absolute inset-0 z-10 flex items-center justify-center bg-[#0A1647]/25 hover:bg-[#0A1647]/15 transition-colors cursor-pointer"
          >
            <span className="w-15 h-15 sm:w-16 sm:h-16 rounded-full bg-[#2400FF] hover:bg-[#1C00CC] ring-4 ring-[#22C55E]/35 text-white flex items-center justify-center shadow-[0_12px_30px_rgba(36,0,255,0.55)] transition-transform duration-200 group-hover:scale-105">
              <Play className="w-6 h-6 fill-white translate-x-0.5" aria-hidden="true" />
            </span>
          </button>
        )}

        {/* Bottom Custom Control Bar (Matches Reference Navy Video Player) */}
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#060C28]/95 via-[#060C28]/70 to-transparent px-3.5 pb-3 pt-6 space-y-2">
          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={progress}
            onChange={handleSeek}
            aria-label={`Progres video ${video.title}`}
            className="w-full h-1.5 rounded-full accent-[#22C55E] cursor-pointer bg-white/25"
          />

          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Jeda video" : "Putar video"}
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-white" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 fill-white translate-x-[1px]" aria-hidden="true" />
                )}
              </button>
              <span className="font-mono text-[11px] text-white/85">
                {isPlaying ? currentTimeText : durationText}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Aktifkan suara" : "Bisukan suara"}
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-white/80" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4 text-white/90" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Layar penuh"
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-white/85" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Caption Footer */}
      <div className="p-5 sm:p-6 space-y-1.5 flex-1">
        <h3 className="text-base sm:text-lg font-extrabold text-white tracking-tight">
          {video.title}
        </h3>
        <p className="text-xs sm:text-sm text-blue-100/75 leading-relaxed">
          {video.description}
        </p>
      </div>
    </article>
  );
}

export function VideoShowcase() {
  return (
    <div className="relative rounded-[2rem] bg-[#0A1647] text-white p-6 sm:p-10 lg:p-12 overflow-hidden shadow-[0_28px_70px_-30px_rgba(10,22,71,0.55)] border border-white/10">
      {/* Subtle geometric accent glow (unified brand blue & emerald) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#2400FF]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#22C55E]/15 blur-3xl"
      />

      <div className="relative z-10 space-y-7 sm:space-y-8">
        {/* Header */}
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            <span>02 · Demo Proses 15 Detik</span>
          </span>
          <h2
            id="proses-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-white"
          >
            Lihat bagaimana{" "}
            <span className="text-[#4ADE80]">kami bekerja.</span>
          </h2>
          <div className="w-16 h-1 rounded-full bg-[#22C55E]" />
          <p className="text-sm sm:text-base text-blue-100/80 leading-relaxed">
            Bukan sekadar janji—intip cuplikan alur pengerjaan makalah otomatis hingga coding website yang terstruktur dan siap pakai.
          </p>
        </div>

        {/* 2-Column Side-by-Side Video Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
          {PROCESS_VIDEOS.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </div>
  );
}
