
import { T } from "@/components/LocaleProvider";
import { getDrumKits, getSiteSettings } from "@/lib/queries";
import { SectionHeader } from "@/components/SectionHeader";
import { DrumKitCard } from "@/components/DrumKitCard";

export const metadata = {
  title: "Drum Kits — WUTSHY",
};

export default async function DrumKitsPage() {
  const [kits, settings] = await Promise.all([
    getDrumKits(),
    getSiteSettings(),
  ]);

  return (
    <section className="music-page">
      <div className="music-wrap">
        <SectionHeader pageTitle
          title={settings.content.pages.drum_kits.title}
          subtitle={settings.content.pages.drum_kits.subtitle}
        />
        {kits.length > 0 ? (
          <div className="music-grid kit-grid">
            {kits.map((kit, i) => (
              <DrumKitCard key={kit.id} kit={kit} index={i} />
            ))}
          </div>
        ) : (
          <p className="text-muted"><T>No drum kits yet. Check back soon.</T></p>
        )}
      </div>
    </section>
  );
}
