"use client";

import { useLocale } from "../LocaleProvider";
import { Play, Pause } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { PlayerTrack } from "@/types";
import { useHoverSound } from "@/hooks/useHoverSound";
import { motion } from "framer-motion";

interface PlayButtonProps {
  track: PlayerTrack;
  queue?: PlayerTrack[];
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: { btn: "h-8 w-8", icon: 14 },
  md: { btn: "h-10 w-10", icon: 16 },
  lg: { btn: "music-play-cover h-12 w-12", icon: 18 },
};

export function PlayButton({
  track,
  queue,
  size = "md",
}: PlayButtonProps) {
  const { toggleTrack, isCurrent, isPlaying } = usePlayer();
  const { t } = useLocale();
  const { playClick } = useHoverSound();
  const active = isCurrent(track.id);
  const showPause = active && isPlaying;
  const s = sizes[size];

  if (!track.audioUrl) return null;

  return (
    <motion.button
      whileTap={{ scale: 0.88 }}
      whileHover={{ scale: 1.08 }}
      onMouseEnter={playClick}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        playClick();
        toggleTrack(track, queue);
      }}
      className={`music-play relative flex ${s.btn} shrink-0 items-center justify-center rounded-full`}
      aria-label={t(showPause ? "Pause" : "Play") + " " + track.title}
      aria-pressed={showPause}
    >
      {showPause ? <Pause size={s.icon} fill="currentColor" /> : <Play size={s.icon} fill="currentColor" />}
    </motion.button>
  );
}
