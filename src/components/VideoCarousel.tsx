"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronDown, Play, X } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { carouselOffset, parseYoutube, type HomeVideo } from "@/lib/home-videos";
import { SectionHeader } from "@/components/SectionHeader";
import styles from "./VideoCarousel.module.css";

export function VideoCarousel({ videos, title, subtitle, autoRotate = true }: { videos: HomeVideo[]; title: string; subtitle: string; autoRotate?: boolean }) {
  const { t } = useLocale();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [foreground, setForeground] = useState(true);
  const reducedMotion = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const helpId = useId();
  const rail = useRef<HTMLButtonElement>(null);
  const count = videos.length;
  const rotating = autoRotate && !playing && hovered && !reducedMotion && visible && foreground && count > 1;
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    if (root.current) observer.observe(root.current);
    const onVisibility = () => setForeground(!document.hidden);
    onVisibility(); document.addEventListener("visibilitychange", onVisibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", onVisibility); };
  }, []);
  useEffect(() => {
    if (!rotating) return;
    const timer = setInterval(() => setActive(i => (i + 1) % count), 1800);
    return () => clearInterval(timer);
  }, [rotating, count]);
  useEffect(() => {
    const button = rail.current;
    if (!button || count < 2) return;
    let lastStep = -Infinity;
    let distance = 0;
    let lastEvent = -Infinity;
    function scrollVideos(event: WheelEvent) {
      if (event.ctrlKey) return;
      event.preventDefault();
      const now = performance.now();
      if (now - lastStep < 700) return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (now - lastEvent > 180 || Math.sign(delta) !== Math.sign(distance)) distance = 0;
      lastEvent = now;
      distance += delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      if (Math.abs(distance) < 8) return;
      const direction = Math.sign(distance);
      distance = 0;
      lastStep = now;
      setActive(index => (index + direction + count) % count);
      setPlaying(false);
    }
    button.addEventListener("wheel", scrollVideos, { passive: false });
    return () => button.removeEventListener("wheel", scrollVideos);
  }, [count]);
  function select(index: number) { setActive((index + count) % count); setPlaying(false); }
  if (!count) return null;
  return <section ref={root} className={styles.section} aria-label={title || t("Videos")} aria-roledescription="carousel"
    onKeyDown={e => { if ((e.target as HTMLElement).tagName === "SELECT") return; if (e.key === "ArrowLeft") { e.preventDefault(); select(active - 1); } if (e.key === "ArrowRight") { e.preventDefault(); select(active + 1); } if (e.key === "Escape") setPlaying(false); }}>
    <div className="mx-auto max-w-7xl px-4 md:px-6">
      <SectionHeader title={title || "Videos"} subtitle={subtitle || "Watch the latest from WUTSHY"} />
      <div className={styles.gallery}>
      <div className={styles.stage} onPointerDown={e => { gesture.current = { x: e.clientX, y: e.clientY }; dragged.current = false; }}
        onPointerUp={e => { const start = gesture.current; gesture.current = null; if (!start || playing) return; const dx = e.clientX - start.x; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - start.y)) { dragged.current = true; select(active + (dx < 0 ? 1 : -1)); } }}
        onPointerCancel={() => { gesture.current = null; }} onClickCapture={e => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); dragged.current = false; } }}>
        {videos.map((video, index) => {
          const offset = carouselOffset(index, active, count);
          if (Math.abs(offset) > 2) return null;
          const parsed = parseYoutube(video.url)!;
          const portrait = video.format === "9:16" || (video.format === "auto" && parsed.portrait);
          const current = offset === 0;
          return <div key={`${video.id}-${index}`} className={`${styles.card} ${portrait ? styles.portrait : styles.landscape}`} data-current={current} style={{ transform: `translateX(calc(-50% + ${offset} * min(34vw, 390px))) translateZ(${-Math.abs(offset) * 180}px) rotateY(${offset * -22}deg)`, zIndex: 10 - Math.abs(offset), opacity: Math.abs(offset) === 2 ? 0.55 : 1 }}>
            {current && playing ? <iframe src={`https://www.youtube-nocookie.com/embed/${parsed.id}?autoplay=1&rel=0&playsinline=1`} title={video.title || t("Video")} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="h-full w-full" /> :
              <button type="button" tabIndex={current ? 0 : -1} className={styles.preview} aria-label={`${t(current ? "Play video" : "Select video")}: ${video.title || index + 1}`} onClick={() => { if (current) { setPlaying(true); } else select(index); }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://i.ytimg.com/vi/${parsed.id}/maxresdefault.jpg`} alt="" loading="lazy" decoding="async" draggable={false}
                  onLoad={e => { if (e.currentTarget.naturalWidth < 200 && !e.currentTarget.src.endsWith("/mqdefault.jpg")) e.currentTarget.src = `https://i.ytimg.com/vi/${parsed.id}/mqdefault.jpg`; }}
                  onError={e => { if (!e.currentTarget.src.endsWith("/mqdefault.jpg")) e.currentTarget.src = `https://i.ytimg.com/vi/${parsed.id}/mqdefault.jpg`; }} />
                {current && <span className={styles.play}><Play fill="currentColor" size={24} /></span>}

              </button>}
            {current && playing && <button className={styles.close} aria-label={t("Close video")} onClick={() => setPlaying(false)}><X size={18} /></button>}
          </div>;
        })}
      </div>
      {count > 1 && <button ref={rail} type="button" className={styles.rail} aria-label={t("Next video")} aria-describedby={helpId}
        onPointerEnter={e => { if (e.pointerType === "mouse") setHovered(true); }} onPointerLeave={() => setHovered(false)}
        onClick={() => select(active + 1)}>
        <span className={styles.railTrack} aria-hidden="true">{Array.from({ length: Math.min(count, 9) }, (_, i) => <span key={i} className={i === active % Math.min(count, 9) ? styles.tickActive : styles.tick} />)}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </button>}
      </div>
      <span id={helpId} className="sr-only">{t("Select video")}: {t("Previous video")} / {t("Next video")}</span>
      <span className="sr-only" aria-live={rotating ? "off" : "polite"}>{active + 1} / {count}: {videos[active]?.title}</span>
    </div>
  </section>;
}
