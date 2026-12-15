import { T } from "@/components/LocaleProvider";
import { Suspense } from "react";
import { TelegramUpdates } from "@/components/TelegramUpdates";
import Link from "next/link";
import { getFeaturedWorks, getWorks, getDrumKits, getSiteSettings } from "@/lib/queries";
import { SectionHeader } from "@/components/SectionHeader";
import { CategoryCard } from "@/components/CategoryCard";
import { WorkCard } from "@/components/WorkCard";
import { PlacementCard } from "@/components/PlacementCard";
import { DrumKitCard } from "@/components/DrumKitCard";
import { workToTrack, kitTrackToTrack } from "@/lib/data";
import { HeroSection } from "@/components/HeroSection";
import { TrendingCarousel } from "@/components/TrendingCarousel";
import { VideoCarousel } from "@/components/VideoCarousel";
import { homeVideos } from "@/lib/home-videos";
import { Reveal } from "@/components/anim/Reveal";

export default async function HomePage() {
  const [featured, allBeats, drumKits, settings] = await Promise.all([
    getFeaturedWorks(),
    getWorks("beat"),
    getDrumKits(),
    getSiteSettings(),
  ]);

  const beats = featured.filter((w) => w.type === "beat");
  const placements = featured.filter((w) => w.type === "placement");
  const featuredKits = drumKits.filter((k) => k.is_featured).slice(0, 3);

  const featuredIds = new Set(beats.map(beat => beat.id));
  const picks = allBeats.filter(beat => featuredIds.has(beat.id));
  const heroItems = (picks.length ? picks : allBeats).slice(0, featuredKits.length ? 4 : 5).map(beat => ({
    track: workToTrack(beat),
    href: `/beats/${beat.id}`,
    genre: beat.tags[0],
    details: [beat.bpm && `${beat.bpm} BPM`, beat.musical_key].filter(Boolean).join(" · "),
  }));

  for (const kit of featuredKits) {
    if (heroItems.length >= 5) break;
    const sample = kit.tracks?.find(track => track.audio_url);
    heroItems.push({
      track: sample ? kitTrackToTrack(sample, kit) : {
        id: `kit-${kit.id}`, title: kit.title, coverUrl: kit.cover_url, audioUrl: "",
      },
      href: `/drum-kits/${kit.id}`,
      genre: kit.tags[0],
      details: sample ? kit.title : "Drum Kits",
    });
  }

  const trending = allBeats.slice(0, 8);

  return (
    <div className="music-home">
      <HeroSection hero={settings.content.hero} contact={settings.contact} items={heroItems} />

      <TrendingCarousel items={trending} />

      {settings.featured_video.enabled && (
        <VideoCarousel videos={homeVideos(settings.featured_video)} title={settings.featured_video.title}
          subtitle={settings.content.home.featured_video_subtitle} autoRotate={settings.featured_video.auto_rotate !== false} />
      )}

      <section className="music-section">
        <div className="music-wrap">
          <Reveal>
            <SectionHeader
              title={settings.content.home.browse.title}
              subtitle={settings.content.home.browse.subtitle}
            />
          </Reveal>
          <div className="category-grid">
            <CategoryCard
              title={settings.content.home.beats_card.title}
              description={settings.content.home.beats_card.description}
              href="/beats"
            />
            <CategoryCard
              title={settings.content.home.mixing_card.title}
              description={settings.content.home.mixing_card.description}
              href="/mixing"
            />
            <CategoryCard
              title={settings.content.home.drum_kits_card.title}
              description={settings.content.home.drum_kits_card.description}
              href="/drum-kits"
            />
            <CategoryCard
              title={settings.content.home.placements_card.title}
              description={settings.content.home.placements_card.description}
              href="/beats#placements"
            />
          </div>
        </div>
      </section>

      {beats.length > 0 && (
        <section className="music-section">
          <div className="music-wrap">
            <Reveal>
              <SectionHeader
                title={settings.content.home.featured_beats.title}
                subtitle={settings.content.home.featured_beats.subtitle}
                action={<Link href="/beats"><T>{settings.content.home.featured_beats.cta}</T></Link>}
              />
            </Reveal>
            <div className="music-grid">
              {beats.map((work, i) => (
                <WorkCard key={work.id} work={work} index={i} queue={beats} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Suspense fallback={null}><TelegramUpdates /></Suspense>

      {featuredKits.length > 0 && (
        <section className="music-section">
          <div className="music-wrap">
            <Reveal>
              <SectionHeader
                title={settings.content.home.shop_drums.title}
                subtitle={settings.content.home.shop_drums.subtitle}
              />
            </Reveal>
            <div className="music-grid kit-grid">
              {featuredKits.map((kit, i) => (
                <DrumKitCard key={kit.id} kit={kit} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {placements.length > 0 && (
        <section id="placements" className="music-section">
          <div className="music-wrap">
            <Reveal>
              <SectionHeader
                title={settings.content.home.placements.title}
                subtitle={settings.content.home.placements.subtitle}
              />
            </Reveal>
            <div className="music-grid release-grid">
              {placements.map((work, i) => (
                <PlacementCard
                  key={work.id}
                  work={work}
                  index={i}
                  queue={placements}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
