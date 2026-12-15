"use client";


import { T } from "@/components/LocaleProvider";
import { Work } from "@/types";
import { motion } from "framer-motion";
import { useHoverSound } from "@/hooks/useHoverSound";
import { workToTrack, formatPrice } from "@/lib/data";
import { AnimatedCover } from "@/components/player/AnimatedCover";
import { PlayButton } from "@/components/player/PlayButton";
import { usePlayer } from "@/context/PlayerContext";
import Link from "next/link";

interface WorkCardProps {
  work: Work;
  index?: number;
  queue?: Work[];
}

export function WorkCard({ work, index = 0, queue }: WorkCardProps) {
  const { hoverProps } = useHoverSound();
  const { isCurrent, isPlaying } = usePlayer();
  const track = workToTrack(work);
  const playerQueue = queue?.map(workToTrack);
  const active = isCurrent(work.id) && isPlaying;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.045, ease: [0.22, 1, 0.36, 1] }}
      className="music-card group overflow-hidden"
      {...hoverProps}
    >
      <div className="relative aspect-[16/11] overflow-hidden">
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
        {work.audio_url && (
          <div className="absolute bottom-3 right-3">
            <PlayButton track={track} queue={playerQueue} size="lg" />
          </div>
        )}

        {(work.bpm || work.musical_key) && (
          <div className="pointer-events-none absolute left-3 top-3 flex gap-1.5">
            {work.bpm && (
              <span className="rounded-full bg-black/70 text-white px-2.5 py-1 text-[10px] font-medium backdrop-blur">
                {work.bpm}<T> BPM
              </T></span>
            )}
            {work.musical_key && (
              <span className="rounded-full bg-black/70 text-white px-2.5 py-1 text-[10px] font-medium backdrop-blur">
                <T>{work.musical_key}</T>
              </span>
            )}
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

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/beats/${work.id}`} className="min-w-0">
            <h3 className="truncate text-lg font-bold transition-colors group-hover:text-brand">
              <T>{work.title}</T>
            </h3>
            {work.artist && (
              <p className="text-xs text-muted"><T>{work.artist}</T></p>
            )}
          </Link>
          {work.price !== null && (
            <span className="shrink-0 text-sm font-bold">
              <T>{formatPrice(work.price, work.currency)}</T>
            </span>
          )}
        </div>

        {work.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            <T>{work.description}</T>
          </p>
        )}

        {work.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {work.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full music-chip"
              >
                <T>{tag}</T>
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
