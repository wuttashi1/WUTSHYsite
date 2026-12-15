
import { T } from "@/components/LocaleProvider";
import { searchContent } from "@/lib/queries";
import { WorkCard } from "@/components/WorkCard";
import { PlacementCard } from "@/components/PlacementCard";
import { DrumKitCard } from "@/components/DrumKitCard";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = {
  title: "Search — WUTSHY",
};

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const { works, kits } = query
    ? await searchContent(query)
    : { works: [], kits: [] };

  const beats = works.filter((w) => w.type !== "placement");
  const placements = works.filter((w) => w.type === "placement");
  const total = works.length + kits.length;

  return (
    <section className="music-page">
      <div className="music-wrap">
        <SectionHeader pageTitle
          label="Search"
          title={query ? `Results for “${query}”` : "Search"}
          subtitle={
            query
              ? `${total} result${total === 1 ? "" : "s"} found`
              : "Type in the search bar to find beats, mixing work, placements and drum kits."
          }
        />

        {query && total === 0 && (
          <p className="mt-8 text-muted"><T>
            Nothing matched your search. Try a different keyword.
          </T></p>
        )}

        {beats.length > 0 && (
          <div className="mt-10">
            <h2 className="mb-4 text-lg font-bold"><T>Beats & Mixing</T></h2>
            <div className="music-grid">
              {beats.map((work, i) => (
                <WorkCard key={work.id} work={work} index={i} queue={beats} />
              ))}
            </div>
          </div>
        )}

        {placements.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-4 text-lg font-bold"><T>Placements</T></h2>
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
        )}

        {kits.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-4 text-lg font-bold"><T>Drum Kits</T></h2>
            <div className="music-grid kit-grid">
              {kits.map((kit, i) => (
                <DrumKitCard key={kit.id} kit={kit} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
