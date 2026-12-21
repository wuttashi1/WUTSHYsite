"use client";

import Link from "next/link";
import { CoverImage } from "@/components/CoverImage";
import { ArrowRight } from "lucide-react";
import { Work } from "@/types";
import { workToTrack } from "@/lib/data";
import { PlayButton } from "./player/PlayButton";
import { useLocale } from "./LocaleProvider";

export function TrendingCarousel({ items }: { items: Work[] }) {
  const { t } = useLocale();
  if (!items.length) return null;
  const queue = items.filter(item => item.audio_url).map(workToTrack);

  return <section className="trending">
    <div className="trending-title">
      <h2>{t("Trending now")}</h2>
      <Link href="/beats">{t("All beats")} <ArrowRight size={18} /></Link>
    </div>
    <div className="trending-list scrollbar-hide">
      {items.map(work => <article key={work.id}>
        <Link href={`/beats/${work.id}`}>
          <div className="trend-art">
            {work.cover_url ? <CoverImage src={work.cover_url} alt="" sizes="64px" className="object-cover" /> : "W"}
          </div>
          <div className="min-w-0">
            <h3 className="truncate">{work.title}</h3>
            <small>{[work.tags[0], work.bpm && `${work.bpm} BPM`].filter(Boolean).join(" · ")}</small>
          </div>
        </Link>
        {work.audio_url && <PlayButton track={workToTrack(work)} queue={queue} />}
      </article>)}
    </div>
  </section>;
}
