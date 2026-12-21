import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, AudioLines, CodeXml, Github, Play } from "lucide-react";
import { T } from "@/components/LocaleProvider";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { RecentProjects } from "@/components/RecentProjects";
import { ProjectDeck } from "@/components/ProjectDeck";
import { projects } from "@/lib/projects";
import "./connect.css";

export const metadata: Metadata = {
  title: "WUTSHY — IT Portfolio",
  description: "Explore WUTSHY’s Minecraft mods, Telegram and Discord bots, interactive demos and web projects.",
};

export default function ConnectPage() {
  return (
    <div className="connect-page">
      <section className="music-hero">
        <div className="hero-wrap">
          <ProjectDeck />
          <div className="hero-copy">
            <div className="hero-tag"><CodeXml size={21} /> WUTSHY / IT Portfolio</div>
            <h1><T>Mods, bots</T>{" "}<span className="hero-phrases"><span><T>&amp; websites.</T></span></span></h1>
            <p><T>My projects for Minecraft, Telegram and Discord. Download a mod or try a bot right here.</T></p>
            <div className="hero-actions">
              <a href="#projects"><ArrowDown size={18} /><T>Projects</T></a>
              <a href="#demos"><Play size={15} fill="currentColor" /><T>Demos</T></a>
            </div>
            <div className="hero-social">
              <a href="https://github.com/wuttashi1" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a>
              <Link href="/"><T>Music</T><ArrowUpRight size={14} /></Link>
              <a href="#contact"><T>Contact</T><ArrowDown size={14} /></a>
            </div>
          </div>
        </div>
      </section>
      <div className="music-wrap pb-16">
        <RecentProjects />
        <section id="demos" className="music-section">
          <div className="section-heading"><h2><T>Try it in your browser</T></h2></div>
          <ProjectShowcase />
        </section>
        {projects.map(project => (
          <section className="music-section studio-link" key={project.url}>
            <Link href={project.preview} className="project-art" aria-label={project.title}>
              <div className="project-disc"><AudioLines size={52} strokeWidth={1.4} /></div>
              <span>{project.title}</span>
            </Link>
            <div className="studio-copy">
              <div className="hero-tag"><T>{project.category}</T></div>
              <h2 className="music-title"><T>Music portfolio</T></h2>
              <p><T>{project.description}</T></p>
              <div className="tech-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="hero-actions">
                <Link href={project.preview}><T>Visit site</T><ArrowUpRight size={16} /></Link>
                <a href={project.url} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
