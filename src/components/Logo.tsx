
import { T } from "@/components/LocaleProvider";
import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
  href?: string;
}

export function Logo({ size = 32, showText = true, className = "", href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-2.5 ${className}`}
    >
      <Image
        src="/logo-112.webp"
        alt="WUTSHY"
        width={size}
        height={size}
        className="rounded-full object-cover ring-1 ring-white/10"
        priority
      />
      {showText && (
        <span className="text-lg font-bold tracking-tight"><T>WUTSHY</T></span>
      )}
    </Link>
  );
}
