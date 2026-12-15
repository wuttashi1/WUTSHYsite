"use client";
import { Play, Music2, ArrowUpRight } from "lucide-react";
import { T } from "@/components/LocaleProvider";
import { usePlayer } from "@/context/PlayerContext";
import { workToTrack } from "@/lib/data";
import { WorkCard } from "@/components/WorkCard";
import type { ArtistCollection } from "@/lib/collections";
import type { Work } from "@/types";

export function ArtistSelection({ collection, works, demo }: { collection: ArtistCollection; works: Work[]; demo: boolean }) {
  const { playTrack } = usePlayer();
  const playable = works.filter(work => work.audio_url).map(workToTrack);
  return <div className="pb-24">
    <section className="relative overflow-hidden border-b border-line bg-tile">
      <div className="music-wrap music-page">
        <p className="eyebrow"><Music2 size={14} /> WUTSHY / <T>PERSONAL SELECTION</T></p>
        <p className="mt-9 text-sm text-muted"><T>Prepared for</T> {collection.artist}</p>
        <h1 className="mt-3 max-w-4xl break-words text-4xl font-semibold leading-tight tracking-[-.045em] md:text-6xl"><T>{collection.title}</T></h1>
        {collection.message && <p className="mt-6 max-w-2xl whitespace-pre-line text-base leading-8 text-muted"><T>{collection.message}</T></p>}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button disabled={!playable.length} onClick={() => { if (playable[0]) playTrack(playable[0], playable); }} className="portfolio-button bg-action text-on-action disabled:opacity-35"><Play size={16} /><T>Play selection</T></button>
          <span className="text-xs text-muted">{works.length} <T>works selected</T></span>
          <a href="#contact" className="inline-flex items-center gap-2 text-sm"><T>Get in touch</T><ArrowUpRight size={15} /></a>
        </div>
        {demo && <p className="mt-6 text-xs text-amber-800"><T>Local preview with sample works. Connect Supabase to publish your selections.</T></p>}
      </div>
    </section>
    <section className="music-wrap py-12">
      {works.length ? <div className="music-grid">{works.map((work, index) => <WorkCard key={work.id} work={work} index={index} queue={works.filter(item => item.audio_url)} />)}</div> : <p className="rounded-3xl border border-dashed border-line p-12 text-center text-muted"><T>The selection is being updated. Please check back soon.</T></p>}
    </section>
  </div>;
}
