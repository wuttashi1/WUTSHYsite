"use client";


import { T } from "@/components/LocaleProvider";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Music2, Cloud, Send, Mail, ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ConnectFooter } from "@/components/ConnectFooter";
import { useHoverSound } from "@/hooks/useHoverSound";
import { SiteSettings } from "@/types";
import { Logo } from "@/components/Logo";

const socialIcons = {
  instagram: Instagram,
  spotify: Music2,
  soundcloud: Cloud,
  telegram: Send,
} as const;

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const pathname = usePathname();
  const { hoverProps } = useHoverSound(0.05);

  if (pathname.startsWith("/admin") || pathname.startsWith("/visualizer")) return null;
  if (pathname === "/connect") return <ConnectFooter profile={settings.contact_it} />;

  const activeSocials = (
    Object.entries({ ...settings.social, instagram: { url: settings.contact.instagram, enabled: !!settings.contact.instagram }, telegram: { url: settings.contact.telegram, enabled: !!settings.contact.telegram } }) as [
      keyof typeof settings.social,
      { url: string; enabled: boolean },
    ][]
  ).filter(([, s]) => s.enabled && s.url);

  return (
    <footer id="contact" className="music-footer border-t border-line">
      <div className="music-wrap py-12">
        <a href="/connect" className="portfolio-switch group mb-12 flex flex-col gap-6 rounded-3xl bg-tile p-7 text-ink sm:flex-row sm:items-center sm:justify-between md:p-10">
          <div><p className="mb-3 text-xs tracking-[.18em] text-muted"><T>THE OTHER SIDE / CODE</T></p><span className="text-xl font-semibold tracking-tight sm:text-3xl">IT PORTFOLIO</span></div>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-action text-on-action transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight size={24} /></span>
        </a>
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo size={40} className="text-ink" />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              <T>{settings.content.hero.tagline}</T>. <T>{settings.content.footer.tagline}</T>
            </p>
            {activeSocials.length > 0 && (
              <div className="mt-5 flex gap-2">
                {activeSocials.map(([key, social]) => {
                  const Icon = socialIcons[key];
                  return (
                    <a
                      key={key}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-soft transition-colors hover:bg-soft"
                      aria-label={key}
                      {...hoverProps}
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted"><T>
              Navigation
            </T></h3>
            <nav className="mt-4 flex flex-col gap-2">
              {[
                { href: "/beats", label: "Beats" },
                { href: "/mixing", label: "Mixing" },
                { href: "/drum-kits", label: "Drum Kits" },
                { href: "/about", label: "About" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-ink"
                  {...hoverProps}
                >
                  <T>{link.label}</T>
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted"><T>
              Contact
            </T></h3>
            {settings.contact.show_email && settings.contact.email && (
              <a
                href={`mailto:${settings.contact.email}`}
                className="mt-4 flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                {...hoverProps}
              >
                <Mail size={16} />
                <T>{settings.contact.email}</T>
              </a>
            )}
            <p className="mt-4 text-sm text-muted">
              <T>{settings.content.footer.contact_text}</T>
            </p>
            <ContactForm area="music" profile={settings.contact} />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-8 text-xs text-muted md:flex-row">
          <p><T>{settings.content.footer.copyright}</T></p>
          <div className="flex flex-wrap gap-3">
            <Link href="/about" className="hover:text-ink" {...hoverProps}><T>
              About
            </T></Link>
            <span>·</span>
            <Link href="/privacy" className="hover:text-ink" {...hoverProps}><T>
              Privacy Policy
            </T></Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-ink" {...hoverProps}><T>
              Terms of Service
            </T></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
