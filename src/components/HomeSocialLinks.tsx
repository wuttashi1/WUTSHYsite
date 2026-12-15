import { ArrowUpRight } from "lucide-react";
import { T } from "@/components/LocaleProvider";
import { safeContactUrl, type ContactProfile } from "@/lib/contact";

export function HomeSocialLinks({ contact }: { contact: ContactProfile }) {
  const links = [
    { label: "Beat loops", url: "https://drive.google.com/drive/folders/1WDtqaRMoV5xhze2nMHWpUD2I0dNl0LBf" },
    { label: "Telegram", url: safeContactUrl(contact.telegram) },
    { label: "Instagram", url: safeContactUrl(contact.instagram) },
  ];
  return <nav className="hero-social">
    {links.filter(link => link.url).map(({ label, url }) => (
      <a key={label} href={url} target="_blank" rel="noopener noreferrer">
        <T>{label}</T><ArrowUpRight size={14} />
      </a>
    ))}
  </nav>;
}
