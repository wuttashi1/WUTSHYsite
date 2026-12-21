"use client";

import { CoverImage } from "@/components/CoverImage";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, AudioLines, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useTheme } from "next-themes";
import { usePlayer } from "@/context/PlayerContext";
import { useLocale } from "./LocaleProvider";
import { HomeSocialLinks } from "./HomeSocialLinks";
import { parseRotatingPhrases } from "@/lib/data";
import type { PlayerTrack, SiteSettings } from "@/types";

interface PickItem {
  track: PlayerTrack;
  href: string;
  genre?: string;
  details: string;
}

interface Props {
  items: PickItem[];
  hero: SiteSettings["content"]["hero"];
  contact: SiteSettings["contact"];
}

function Cover({ track, sizes, priority = false }: { track: PlayerTrack; sizes: string; priority?: boolean }) {
  return track.coverUrl
    ? <CoverImage alt="" src={track.coverUrl} sizes={sizes} priority={priority} className="object-cover" />
    : <span className="cover-fallback" aria-hidden>W</span>;
}

// A decorative waveform doubles as a progress bar for the selected preview.
const bars = Array.from({ length: 95 }, (_, i) =>
  Math.floor(4 + 36 * (.6 + Math.sin(i * .27) * .35) * (.55 + .45 * Math.sin(i * i * 65.6)))
);

function Waveform({ active }: { active: boolean }) {
  const { progress, duration, seek } = usePlayer();
  const { t } = useLocale();
  return <div className="hero-wave">
    {bars.map((height, i) => <span key={i} style={{ height }}
      className={active && i < bars.length * progress / 100 ? "played" : ""} />)}
    {active && duration > 0 && <input type="range" min={0} max={100} step={0.1}
      value={progress} aria-label={t("Seek")} onChange={event => seek(Number(event.target.value))} />}
  </div>;
}

export function HeroSection({ items, hero, contact }: Props) {
  const { t } = useLocale();
  const { resolvedTheme } = useTheme();
  const { current, isPlaying, toggleTrack, playTrack } = usePlayer();
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const start = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const phrases = parseRotatingPhrases(hero.rotating_phrases);
  const count = items.length;
  // Lead with a different cover in each design until the listener picks one.
  const darkStart = items[2]?.track.audioUrl ? 2 : 0;
  const lightIndex = step % (count || 1);
  const index = (selected ?? lightIndex) % (count || 1);
  const darkIndex = (selected ?? darkStart) % (count || 1);
  const pick = items[darkIndex];
  const queue = items.map(item => item.track).filter(track => track.audioUrl);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || interacting || reduced || resolvedTheme !== "light" || isPlaying) return;
    const timer = setInterval(() => {
      if (!document.hidden) setStep(value => value + 1);
    }, 4200);
    return () => clearInterval(timer);
  }, [visible, interacting, reduced, resolvedTheme, isPlaying]);

  useEffect(() => {
    const playing = items.findIndex(item => item.track.id === current?.id);
    if (playing !== -1) setSelected(playing);
  }, [current?.id, items]);

  function select(next: number) {
    const target = (next + count) % count;
    if (target === (resolvedTheme === "dark" ? darkIndex : index)) return;
    setSelected(target);
    const track = items[target].track;
    if (isPlaying && track.audioUrl && items.some(item => item.track.id === current?.id)) {
      playTrack(track, queue);
    }
  }

  function control({ track, href }: PickItem) {
    const playing = current?.id === track.id && isPlaying;
    if (!track.audioUrl) return <Link className="hero-play" href={href} aria-label={track.title}><ArrowRight /></Link>;
    return <button className="hero-play" aria-label={t(playing ? "Pause" : "Play") + " " + track.title}
      onClick={() => toggleTrack(track, queue)}>
      {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
    </button>;
  }

  function arrow(from: number, direction: -1 | 1) {
    if (count < 2) return null;
    return <button className="cover-arrow" onClick={() => select(from + direction)}
      aria-label={t(direction === 1 ? "Next cover" : "Previous cover")}>
      {direction === 1 ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
    </button>;
  }

  return <section ref={root} className="music-hero">
    {pick && <div className="hero-backdrop dark-only" key={pick.track.id}>
      <Cover track={pick.track} sizes="(max-width: 760px) 100vw, 78vw" />
    </div>}
    <div className="hero-wrap">
      <div className="hero-art" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}
        onFocus={() => setInteracting(true)} onBlur={() => setInteracting(false)}>
        <div className="light-only">
          <div className="cover-stack" onTouchStart={e => { start.current = e.touches[0].clientX; }}
            onTouchEnd={e => {
              if (start.current === null || !count) return;
              const delta = e.changedTouches[0].clientX - start.current;
              if (Math.abs(delta) > 40) select(index + (delta < 0 ? 1 : -1));
              start.current = null;
            }}>
            {!count && <div className="stack-card"><span className="cover-fallback">W</span></div>}
            {items.map((item, i) => {
              const depth = (i - index + count) % count;
              if (depth > 2) return null;
              return <div className="stack-card" key={item.track.id} data-depth={depth}>
                <Cover track={item.track} priority={i === 0} sizes="(max-width: 760px) 235px, 338px" />
                {depth === 0 && <div className="cover-caption">
                  <Link href={item.href}>{item.track.title}<small>{t(item.details)}</small></Link>
                  {control(item)}
                </div>}
              </div>;
            })}
          </div>
          {count > 1 && <div className="cover-controls">
            {arrow(index, -1)}
            {items.map(({ track }, i) => <button key={track.id} aria-label={track.title}
              aria-pressed={i === index} onClick={() => select(i)} />)}
            {arrow(index, 1)}
          </div>}
        </div>
        {pick && <div className="hero-player dark-only">
          <div className="player-label"><AudioLines size={18} />{t("WUTSHY picks")}
            <span>{String(darkIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
          </div>
          <div className="player-info">
            <div className="player-art"><Cover track={pick.track} sizes="56px" /></div>
            <Link href={pick.href}>{pick.track.title}
              <small>{[pick.genre, t(pick.details)].filter(Boolean).join(" · ")}</small>
            </Link>
            {arrow(darkIndex, -1)}{control(pick)}{arrow(darkIndex, 1)}
          </div>
          <Waveform active={current?.id === pick.track.id} />
        </div>}
      </div>
      <div className="hero-copy">
        <div className="hero-tag"><AudioLines size={20} />{t(hero.tagline)}</div>
        <h1 className="light-only">{t(hero.title_prefix)}
          <span className="hero-phrases">
            {phrases.map((phrase, i) => <span key={i} className={t(phrase).length > 16 ? "long-phrase" : undefined} aria-hidden={i !== step % phrases.length}>{t(phrase)}</span>)}
          </span>
        </h1>
        <h1 className="dark-only">WUTSHY</h1>
        <p className="light-only">{t(hero.subtitle)}</p>
        <p className="dark-only">{t("Original beats, mixing and drum kits.")}<br />{t("From trap to new jazz.")}</p>
        <div className="hero-actions">
          <Link href="/beats"><Play size={16} fill="currentColor" />{t(hero.cta_primary)}</Link>
          <Link href="/drum-kits">{t(hero.cta_secondary).replace(/\s*→$/, "")}<ArrowRight size={18} /></Link>
        </div>
        <HomeSocialLinks contact={contact} />
      </div>
    </div>
  </section>;
}
