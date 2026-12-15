"use client";

import { ArrowUpRight } from "lucide-react";
import { useId, useState } from "react";

type Asset = { kind: "image" | "audio" | "video"; url: string };
export type PostCard = { id: number; text: string; title: string; assets: Asset[]; album: string | null };

export function TelegramPost({ card }: { card: PostCard }) {
  const [expanded, setExpanded] = useState(false);
  const bodyId = useId();
  const chars = Array.from(card.text);
  const long = chars.length > 240 || card.text.split("\n").length > 5;
  const excerpt = chars.slice(0, 240).join("").split("\n").slice(0, 5).join("\n").trimEnd();
  return (
    <article className="min-w-0 self-start overflow-hidden music-card">
      {card.assets.filter(asset => asset.kind === "image").map(asset => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={asset.url} src={asset.url} alt="" loading="lazy" className="max-h-72 w-full bg-soft object-contain" />
      ))}
      <div className="space-y-3 p-4">
        {card.title && <h3 className="break-words font-semibold">{card.title}</h3>}
        {card.text && <p id={bodyId} className="whitespace-pre-wrap break-words leading-relaxed">{long && !expanded ? excerpt + "…" : card.text}</p>}
        {long && <button type="button" aria-controls={bodyId} aria-expanded={expanded} onClick={() => setExpanded(!expanded)} className="text-sm font-semibold underline underline-offset-4">{expanded ? "Свернуть" : "Читать полностью"}</button>}
        {card.assets.filter(asset => asset.kind !== "image").map(asset => asset.kind === "audio"
          ? <audio key={asset.url} controls preload="none" src={asset.url} className="w-full" />
          : <video key={asset.url} controls playsInline preload="metadata" src={asset.url} className="max-h-72 w-full rounded-lg" />)}
        <a className="inline-flex items-center gap-1 music-link text-sm" href={`https://t.me/wutshy/${card.id}`} target="_blank" rel="noreferrer">Открыть в Telegram <ArrowUpRight size={16} aria-hidden /></a>
      </div>
    </article>
  );
}
