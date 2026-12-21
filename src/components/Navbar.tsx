"use client";

import { T, LocalizedInput } from "@/components/LocaleProvider";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, Menu, X, Mail } from "lucide-react";
import { useState } from "react";
import { useHoverSound } from "@/hooks/useHoverSound";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/Logo";
import { LanguageRoller } from "./LanguageRoller";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/beats", label: "Beats" },
  { href: "/mixing", label: "Mixing", badge: null },
  { href: "/drum-kits", label: "Drum Kits", badge: "NEW" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { hoverProps } = useHoverSound();

  if (pathname.startsWith("/admin") || pathname === "/visualizer/editor") return null;
  if (pathname === "/connect") return (
    <header className="portfolio-header sticky top-0 z-50 border-b border-white/10 text-white">
      <nav aria-label="Portfolio" className="site-nav">
        <div><Logo href="/connect" size={36} className="text-white" /></div>
        <div className="hidden items-center gap-8 text-sm text-white/85 md:flex">
          <a href="#projects" className="hover:text-white"><T>Projects</T></a>
          <a href="#cases" className="hover:text-white"><T>Case studies</T></a>
          <a href="#demos" className="hover:text-white"><T>Demos</T></a>
          <Link href="/" className="hover:text-white"><T>Music</T></Link>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <a href="#contact" className="text-sm text-white/85 hover:text-white">
            <Mail size={18} aria-hidden className="sm:hidden" />
            <span className="max-sm:sr-only"><T>Contact</T></span>
          </a>
          <ThemeToggle />
          <LanguageRoller />
        </div>
      </nav>
    </header>
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    router.push(`/search?q=${encodeURIComponent(q)}`);
    setMobileOpen(false);
  };

  return (
    <header className="portfolio-header sticky top-0 z-50 border-b border-white/10 text-white shadow-sm">
      <nav className="site-nav">
        <div {...hoverProps}>
          <Logo size={36} className="text-white" />
        </div>

        <div className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-sm transition-colors hover:text-white/80 ${
                (pathname === link.href || pathname.startsWith(link.href + "/")) ? "text-white" : "text-white/85"
              }`}
              {...hoverProps}
            >
              <T>{link.label}</T>
              {link.badge && (
                <span className="ml-1.5 new-label">
                  <T>{link.badge}</T>
                </span>
              )}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm transition-colors focus-within:bg-white/15"
          >
            <button type="submit" aria-label="Search" {...hoverProps}>
              <Search size={14} className="text-white/50" />
            </button>
            <LocalizedInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="search beats, kits..."
              className="w-40 bg-transparent text-white placeholder:text-white/50 outline-none"
            />
          </form>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeToggle />
          <LanguageRoller />
        </div>
        <button
          className="lg:hidden p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              <form
                onSubmit={handleSearch}
                className="mb-2 flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm"
              >
                <button type="submit" aria-label="Search">
                  <Search size={14} className="text-white/50" />
                </button>
                <LocalizedInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="search beats, kits..."
                  className="w-full bg-transparent text-white placeholder:text-white/50 outline-none"
                />
              </form>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm hover:bg-white/10"
                  {...hoverProps}
                >
                  <T>{link.label}</T>
                  {link.badge && (
                    <span className="ml-1.5 new-label">
                      <T>{link.badge}</T>
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
