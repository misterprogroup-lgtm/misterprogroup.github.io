"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${remainingSeconds}`;
}

export function AudioPlayer({
  src,
  title,
  compact = false
}: {
  src: string;
  title: string;
  compact?: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    const syncProgress = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration || 0);
      setIsPlaying(!audio.paused);
    };

    audio.addEventListener("loadedmetadata", syncProgress);
    audio.addEventListener("timeupdate", syncProgress);
    audio.addEventListener("play", syncProgress);
    audio.addEventListener("pause", syncProgress);
    audio.addEventListener("ended", syncProgress);

    return () => {
      audio.removeEventListener("loadedmetadata", syncProgress);
      audio.removeEventListener("timeupdate", syncProgress);
      audio.removeEventListener("play", syncProgress);
      audio.removeEventListener("pause", syncProgress);
      audio.removeEventListener("ended", syncProgress);
    };
  }, []);

  async function togglePlayback() {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      await audio.play();
      return;
    }

    audio.pause();
  }

  function handleScrub(value: string) {
    const audio = audioRef.current;
    const nextTime = Number(value);

    if (!audio || Number.isNaN(nextTime)) {
      return;
    }

    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }

  return (
    <div className={cn("panel-soft rounded-2xl p-4", compact && "p-3")}>
      <audio ref={audioRef} preload="metadata" src={src} aria-label={`Lecteur audio pour ${title}`} />
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            void togglePlayback();
          }}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-r from-orange-500 to-amber-300 text-sm font-bold text-stone-950 transition hover:scale-105"
          aria-label={isPlaying ? "Mettre en pause" : "Lancer la lecture"}
        >
          {isPlaying ? "II" : "▶"}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.24em] text-stone-400">
            <span className="truncate">{title}</span>
            <span>{formatTime(duration)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={Math.max(duration, 1)}
            value={Math.min(currentTime, duration || 0)}
            onChange={(event) => handleScrub(event.target.value)}
            className="audio-range mt-3 h-2 w-full cursor-pointer"
            aria-label={`Progression de ${title}`}
          />
          <div className="mt-2 flex items-center justify-between text-xs text-stone-400">
            <span>{formatTime(currentTime)}</span>
            <span>Streaming gratuit</span>
          </div>
        </div>
      </div>
    </div>
  );
}
