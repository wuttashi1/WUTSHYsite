"use client";


import { T } from "@/components/LocaleProvider";
import { DrumKit } from "@/types";
import { formatPrice, formatDuration, kitTrackToTrack } from "@/lib/data";
import { motion } from "framer-motion";
import { useHoverSound } from "@/hooks/useHoverSound";
import { AnimatedCover } from "@/components/player/AnimatedCover";
import { PlayButton } from "@/components/player/PlayButton";
import { usePlayer } from "@/context/PlayerContext";
import Link from "next/link";

interface DrumKitCardProps {
  kit: DrumKit;
  index?: number;
}

export function DrumKitCard({ kit, index = 0 }: DrumKitCardProps) {
  const { hoverProps } = useHoverSound();
  const { isCurrent, isPlaying } = usePlayer();
  const kitQueue = (kit.tracks || [])
    .filter((t) => t.audio_url)
    .map((t) => kitTrackToTrack(t, kit));

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.045, ease: [0.22, 1, 0.36, 1] }}
      className="music-card group overflow-hidden kit-card flex flex-col"
      {...hoverProps}
    >
      <div className="flex gap-4 p-5">
        <div className="relative h-20 w-20 shrink-0">
          <AnimatedCover
            sizes="80px"
            trackId={kit.tracks?.[0]?.id}
            coverUrl={kit.cover_url}
            coverVideoUrl={kit.cover_video_url}
            alt={kit.title}
            className="h-full w-full"
            rounded="rounded-2xl"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold break-words"><T>{kit.title}</T></h3>
            {kit.is_new && (
              <span className="shrink-0 new-label"><T>
                NEW
              </T></span>
            )}
          </div>

          {kit.tags.length > 0 && (
            <div className="mt-1.5 flex flex-wrap gap-1">
              {kit.tags.map((tag) => (
                <span
                  key={tag}
                  className="music-chip"
                >
                  <T>{tag}</T>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {kit.tracks && kit.tracks.length > 0 && (
        <div className="border-t border-line px-3 py-2">
          {kit.tracks.slice(0, 3).map((track, i) => {
            const active = isCurrent(track.id) && isPlaying;
            return (
              <div
                key={track.id}
                className={`flex items-center gap-3 rounded-xl px-2 py-1.5 text-sm transition-colors ${
                  active ? "bg-soft text-ink" : "text-muted hover:bg-soft"
                }`}
              >
                <span className="w-4 text-xs text-muted">{i + 1}</span>
                {track.audio_url ? (
                  <PlayButton
                    track={kitTrackToTrack(track, kit)}
                    queue={kitQueue}
                    size="sm"
                  />
                ) : (
                  <span className="h-8 w-8" />
                )}
                <span className="flex-1 truncate"><T>{track.title}</T></span>
                <span className="text-xs text-muted">
                  <T>{formatDuration(track.duration_seconds)}</T>
                </span>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between border-t border-line px-5 py-4">
        <span className="font-bold"><T>{formatPrice(kit.price, kit.currency)}</T></span>
        <Link
          href={`/drum-kits/${kit.id}`}
          className="music-button"
          {...hoverProps}
        ><T>
          View
        </T></Link>
      </div>
    </motion.article>
  );
}
