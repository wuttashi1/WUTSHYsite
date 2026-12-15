"use client";
import { YoutubeThumbnail } from "./YoutubeThumbnail";
import { useState } from "react";
import { Play, Search } from "lucide-react";
import { T, useLocale } from "@/components/LocaleProvider";
import type { YoutubeBeat } from "@/lib/youtube-catalog";
export function YoutubeBeats({ videos }: { videos: YoutubeBeat[] }) {
  const { t } = useLocale();
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(24);
  const [playing, setPlaying] = useState<string | null>(null);
  const filtered = videos.filter(video => video.title.toLowerCase().includes(query.toLowerCase()));
  return <div>
    <label className="mb-8 flex max-w-md items-center gap-3 rounded-full border border-line px-4 py-3"><Search size={18} className="text-muted" /><input value={query} onChange={e => { setQuery(e.target.value); setLimit(24); setPlaying(null); }} placeholder={t("Search videos")} aria-label={t("Search videos")} className="w-full bg-transparent text-sm outline-none" /></label>
    <div className="music-grid">{filtered.slice(0, limit).map(video => <article key={video.id} className="music-card overflow-hidden">
      <div className="relative aspect-video min-h-[200px] bg-soft">{playing === video.id ? <iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0`} title={video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="absolute inset-0 h-full w-full" /> : <button className="group absolute inset-0 w-full" aria-label={`${t("Play video")}: ${video.title}`} onClick={() => setPlaying(video.id)}>
        <YoutubeThumbnail id={video.id} />
        <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-action text-on-action transition-transform group-hover:scale-110"><Play size={20} fill="currentColor" /></span>
      </button>}</div>
      <div className="p-4"><h2 className="text-sm font-semibold leading-6">{video.title}</h2><a className="mt-3 inline-block text-sm text-muted underline hover:text-ink" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer"><T>Watch on YouTube</T></a></div>
    </article>)}</div>
    {!filtered.length && <p className="text-muted"><T>No videos found.</T></p>}
    {filtered.length > limit && <div className="mt-8 text-center"><button className="rounded-full border border-line px-6 py-3 text-sm font-medium hover:bg-action hover:text-on-action" onClick={() => setLimit(n => n + 24)}><T>Load more videos</T></button><p className="mt-3 text-sm text-muted">{Math.min(limit, filtered.length)} / {filtered.length}</p></div>}
  </div>;
}
