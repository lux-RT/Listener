"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { createAudioController } from "@/lib/audio";
import type { SoundTrack } from "@/lib/content";
import { SoundCard } from "./sound-card";

export function SoundGallery({ tracks }: { tracks: readonly SoundTrack[] }) {
  const [controller] = useState(createAudioController);
  const snapshot = useSyncExternalStore(controller.subscribe, controller.getSnapshot, controller.getSnapshot);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [errorId, setErrorId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const toggle = async (track: SoundTrack) => {
    const audio = audioRef.current;
    if (!audio || loadingId) return;

    if (snapshot.activeId === track.id) {
      audio.pause();
      controller.pause();
      return;
    }

    setErrorId(null);
    setLoadingId(track.id);
    audio.pause();
    audio.src = track.source;
    audio.loop = true;
    try {
      await audio.play();
      controller.play(track.id);
    } catch {
      controller.pause();
      setErrorId(track.id);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="sound-gallery">
      <audio onEnded={() => controller.pause()} ref={audioRef} />
      {tracks.map((track) => (
        <SoundCard
          active={snapshot.activeId === track.id}
          disabled={loadingId !== null}
          error={errorId === track.id}
          key={track.id}
          loading={loadingId === track.id}
          onToggle={() => void toggle(track)}
          track={track}
        />
      ))}
    </div>
  );
}
