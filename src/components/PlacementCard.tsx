"use client";


import { T } from "@/components/LocaleProvider";
import { Work } from "@/types";
import { motion } from "framer-motion";
import { useHoverSound } from "@/hooks/useHoverSound";
import { workToTrack } from "@/lib/data";
import { AnimatedCover } from "@/components/player/AnimatedCover";
import { PlayButton } from "@/components/player/PlayButton";
import { usePlayer } from "@/context/PlayerContext";
import Link from "next/link";

interface PlacementCardProps {
  work: Work;
  index?: number;
  queue?: Work[];
}

export function PlacementCard({ work, index = 0, queue }: PlacementCardProps) {
  const { hoverProps } = useHoverSound();
  const { isCurrent, isPlaying } = usePlayer();
  const track = workToTrack(work);
  const playerQueue = queue?.map(workToTrack);
  const active = isCurrent(work.id) && isPlaying;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.045 }}
      className="music-card group overflow-hidden"
      {...hoverProps}
    >
      <div className="relative aspect-square overflow-hidden">
        <Link href={`/beats/${work.id}`} className="block h-full">
          <AnimatedCover
            trackId={work.id}
            coverUrl={work.cover_url}
            coverVideoUrl={work.cover_video_url}
            alt={work.title}
            fallbackChar={work.title.charAt(0).toUpperCase()}
            className="h-full w-full transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white"><T>
          Placement
        </T></span>
        {work.audio_url && (
          <div className="absolute bottom-3 right-3">
            <PlayButton track={track} queue={playerQueue} size="lg" />
          </div>
        )}

        {active && (
          <div className="pointer-events-none absolute right-3 top-3 flex items-end gap-0.5">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-1 rounded-full bg-brand"
                animate={{ height: [4, 14, 4] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
            ))}
          </div>
        )}
      </div>
      <div className="p-4">
        <Link href={`/beats/${work.id}`}>
          <h3 className="font-bold text-ink transition-opacity hover:opacity-70">
            <T>{work.title}</T>
          </h3>
        </Link>
        {work.artist && (
          <p className="mt-0.5 text-sm font-medium text-muted">
            <T>{work.artist}</T>
          </p>
        )}
        {work.description && (
          <p className="mt-1 text-sm text-muted"><T>{work.description}</T></p>
        )}
      </div>
    </motion.article>
  );
}
