
import { BeatsTabs } from "@/components/BeatsTabs";
import { T } from "@/components/LocaleProvider";
import { getWorks, getSiteSettings } from "@/lib/queries";
import { SectionHeader } from "@/components/SectionHeader";
import { WorkCard } from "@/components/WorkCard";
import { PlacementCard } from "@/components/PlacementCard";
import { Reveal } from "@/components/anim/Reveal";

export const metadata = {
  title: "Beats — WUTSHY",
};

export default async function BeatsPage() {
  const [beats, placements, settings] = await Promise.all([
    getWorks("beat"),
    getWorks("placement"),
    getSiteSettings(),
  ]);

  return (
    <div className="music-page">
      <section>
        <div className="music-wrap">
          <BeatsTabs />
          <Reveal>
            <SectionHeader pageTitle
              title={settings.content.pages.beats.title}
              subtitle={settings.content.pages.beats.subtitle}
            />
          </Reveal>
          {beats.length > 0 ? (
            <div className="music-grid">
              {beats.map((work, i) => (
                <WorkCard key={work.id} work={work} index={i} queue={beats} />
              ))}
            </div>
          ) : (
            <p className="text-muted"><T>No beats yet. Check back soon.</T></p>
          )}
        </div>
      </section>

      {placements.length > 0 && (
        <section id="placements" className="music-section">
          <div className="music-wrap">
            <SectionHeader
              title={settings.content.pages.placements.title}
              subtitle={settings.content.pages.placements.subtitle}
            />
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
