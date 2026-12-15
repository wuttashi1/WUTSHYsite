import { T } from "@/components/LocaleProvider";

interface SectionHeaderProps {
  action?: React.ReactNode;
  label?: string;
  title: string;
  subtitle?: string;
  pageTitle?: boolean;
}

export function SectionHeader({ label, title, subtitle, pageTitle, action }: SectionHeaderProps) {
  const Heading = pageTitle ? "h1" : "h2";
  return (
    <div className="section-heading">
      {label && <span className="section-label"><T>{label}</T></span>}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Heading><T>{title}</T></Heading>
        {action}
      </div>
      {subtitle && <p><T>{subtitle}</T></p>}
    </div>
  );
}
