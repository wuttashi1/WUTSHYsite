import { ChevronDown } from "lucide-react";
import { T } from "@/components/LocaleProvider";
import { getSiteSettings } from "@/lib/queries";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = {
  title: "About — WUTSHY",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const { about, faq } = settings.content;

  return (
    <section className="music-page">
      <div className="music-wrap">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeader label={about.label} title={about.title} pageTitle />
            <p className="mt-6 leading-relaxed text-muted"><T>{about.paragraph_1}</T></p>
            <p className="mt-4 leading-relaxed text-muted"><T>{about.paragraph_2}</T></p>
          </div>

          <div>
            <SectionHeader label={faq.label} title={faq.title} />
            <div className="divide-y divide-line">
              {faq.items.map((item) => (
                <details key={item.question} className="group py-4">
                  <summary className="flex cursor-pointer items-center justify-between font-medium transition-colors hover:text-muted">
                    <T>{item.question}</T>
                    <ChevronDown size={18} aria-hidden className="ml-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    <T>{item.answer}</T>
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
