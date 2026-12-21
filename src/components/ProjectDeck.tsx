"use client";

import Image from "next/image";
import { ArrowDownRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { recentProjects } from "@/lib/projects";
import { useLocale } from "./LocaleProvider";

export function ProjectDeck() {
  const { t } = useLocale();
  const [active, setActive] = useState(0);
  const start = useRef<number | null>(null);
  const count = recentProjects.length;
  const move = (delta: number) => setActive(index => (index + delta + count) % count);

  return (
    <div className="hero-art">
      <div>
        <div className="cover-stack" aria-live="polite"
          onTouchStart={event => { start.current = event.touches[0].clientX; }}
          onTouchEnd={event => {
            if (start.current === null) return;
            const delta = event.changedTouches[0].clientX - start.current;
            if (Math.abs(delta) > 40) move(delta < 0 ? 1 : -1);
            start.current = null;
          }}>
          {recentProjects.map(({ repo, title, platform }, i) => {
            const depth = (i - active + count) % count;
            if (depth > 2) return null;
            return (
              <div className="stack-card" key={repo} data-depth={depth}>
                <Image src={`/projects/${repo}.svg`} alt="" fill unoptimized priority={depth === 0} className="object-cover" />
                {depth === 0 && (
                  <a className="cover-caption" href={`#${repo.toLowerCase()}`}>
                    <span>{title}<small>{platform}</small></span>
                    <span className="hero-play"><ArrowDownRight size={22} /></span>
                  </a>
                )}
              </div>
            );
          })}
        </div>
        <div className="cover-controls">
          <button className="cover-arrow" onClick={() => move(-1)} aria-label={t("Previous cover")}><ChevronLeft size={18} /></button>
          {recentProjects.map(({ title }, i) => (
            <button key={title} aria-label={title} aria-pressed={i === active} onClick={() => setActive(i)} />
          ))}
          <button className="cover-arrow" onClick={() => move(1)} aria-label={t("Next cover")}><ChevronRight size={18} /></button>
        </div>
      </div>
    </div>
  );
}
