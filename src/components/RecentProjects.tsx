import Image from "next/image";
import { ArrowUpRight, Download, Github } from "lucide-react";
import { recentProjects } from "@/lib/projects";
import { T } from "./LocaleProvider";

export function RecentProjects() {
  return (
    <section aria-labelledby="latest-title" className="mb-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <h3 id="latest-title" className="sr-only"><T>Recent projects</T></h3>
      {recentProjects.map(({ title, repo, description, platform, hasRelease }, index) => {
        const url = `https://github.com/wuttashi1/${repo}`;
        const featured = index === 0;
        return (
          <article key={repo} id={repo.toLowerCase()}
            className={`project-card group flex scroll-mt-24 overflow-hidden rounded-[1.7rem] border border-black/10 bg-white ${featured ? "col-span-full flex-col md:flex-row" : "flex-col"}`}>
            <div className={`relative aspect-[5/3] overflow-hidden ${featured ? "md:w-1/2" : ""}`}>
              <Image src={`/projects/${repo}.svg`} alt="" fill unoptimized
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
            </div>
            <div className={`flex flex-1 flex-col items-start ${featured ? "justify-center p-7 lg:p-12" : "p-5"}`}>
              <p className="eyebrow">{platform}</p>
              <h4 className={`mt-3 font-bold tracking-[-.04em] ${featured ? "text-gradient text-5xl lg:text-6xl" : "text-[1.35rem] leading-tight"}`}>{title}</h4>
              <p className={`mb-6 mt-3 max-w-md text-black/60 ${featured ? "leading-7" : "flex-1 text-sm leading-6"}`}><T>{description}</T></p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-semibold">
                <a href={url} target="_blank" rel="noopener noreferrer"
                  className={featured ? "portfolio-button bg-black text-white" : "inline-flex min-h-9 items-center gap-1 hover:underline"}>
                  {featured && <Github size={16} />}
                  <T>{hasRelease ? "GitHub" : "Case study on GitHub"}</T><span className="sr-only"> · {title}</span>
                  <ArrowUpRight size={15} />
                </a>
                {hasRelease && (
                  <a href={`${url}/releases`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-1 hover:underline">
                    <Download size={14} /><T>Releases</T><span className="sr-only"> · {title}</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
