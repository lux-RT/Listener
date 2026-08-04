"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { createAudioController } from "@/lib/audio";
import type { SoundTrack } from "@/lib/content";
import { SoundCard } from "./sound-card";

export function SoundGallery({ tracks }: { tracks: readonly SoundTrack[] }) {
  const controllerRef = useRef<ReturnType<typeof createAudioController> | null>(null);
  if (!controllerRef.current) controllerRef.current = createAudioController();
  const controller = controllerRef.current;
  const snapshot = useSyncExternalStore(controller.subscribe, controller.getSnapshot, controller.getSnapshot);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [errorId, setErrorId] = useState<string | null>(null);

  const toggle = async (track: SoundTrack) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (snapshot.activeId === track.id) {
      audio.pause();
      controller.pause();
      return;
    }

    setErrorId(null);
    audio.pause();
    audio.src = track.source;
    audio.loop = true;
    try {
      await audio.play();
      controller.play(track.id);
    } catch {
      controller.pause();
      setErrorId(track.id);
    }
  };

  return (
    <div className="sound-gallery">
      <audio onEnded={() => controller.pause()} ref={audioRef} />
      {tracks.map((track) => (
        <SoundCard
          active={snapshot.activeId === track.id}
          error={errorId === track.id}
          key={track.id}
          onToggle={() => void toggle(track)}
          track={track}
        />
      ))}
    </div>
  );
}
