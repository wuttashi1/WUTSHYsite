import Image from "next/image";
import { ArrowRight, ArrowUpRight, Download, Github } from "lucide-react";
import { recentProjects } from "@/lib/projects";
import { T } from "./LocaleProvider";

function ProjectCard({ project }: { project: (typeof recentProjects)[number] }) {
  const { repo, title, description, platform, hasRelease } = project;
  const url = `https://github.com/wuttashi1/${repo}`;
  return (
    <article id={repo.toLowerCase()} className="it-card">
      <div className="it-card-head">
        <Image src={`/projects/${repo}.svg`} alt="" width={76} height={76} unoptimized />
        <div><h3>{title}</h3><span>{platform}</span></div>
      </div>
      <p><T>{description}</T></p>
      <div className="it-card-links">
        <a href={url} target="_blank" rel="noopener noreferrer">
          <Github size={16} /><T>{hasRelease ? "GitHub" : "Case study on GitHub"}</T>
          <span className="sr-only"> · {title}</span><ArrowUpRight size={14} />
        </a>
        {hasRelease && (
          <a href={`${url}/releases`} target="_blank" rel="noopener noreferrer">
            <Download size={15} /><T>Download</T><span className="sr-only"> · {title}</span>
          </a>
        )}
      </div>
    </article>
  );
}

export function RecentProjects() {
  return (
    <>
      <section id="projects">
        <div className="trending-title">
          <h2><T>Mods &amp; plugins</T></h2>
          <a className="flex items-center" href="https://github.com/wuttashi1?tab=repositories" target="_blank" rel="noopener noreferrer">
            <T>All on GitHub</T><ArrowRight size={16} />
          </a>
        </div>
        <div className="it-grid">
          {recentProjects.filter(p => p.hasRelease).map(project => <ProjectCard key={project.repo} project={project} />)}
        </div>
      </section>
      <section className="music-section" id="cases">
        <div className="section-heading"><h2><T>Telegram projects</T></h2></div>
        <div className="it-grid">
          {recentProjects.filter(p => !p.hasRelease).map(project => <ProjectCard key={project.repo} project={project} />)}
        </div>
      </section>
    </>
  );
}
