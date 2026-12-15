"use client";

import Link from "next/link";
import { ArrowUpRight, AudioLines, Disc3, Drum, SlidersHorizontal } from "lucide-react";
import { useHoverSound } from "@/hooks/useHoverSound";
import { T } from "./LocaleProvider";

const icons = {
  "/beats": AudioLines,
  "/mixing": SlidersHorizontal,
  "/drum-kits": Drum,
  "/beats#placements": Disc3,
};

interface CategoryCardProps {
  title: string;
  description: string;
  href: keyof typeof icons;
}

export function CategoryCard({ title, description, href }: CategoryCardProps) {
  const { hoverProps } = useHoverSound();
  const Icon = icons[href];
  return (
    <Link href={href} className="category-card music-card" {...hoverProps}>
      <div className="flex items-center justify-between">
        <Icon size={24} strokeWidth={1.8} aria-hidden />
        <ArrowUpRight size={19} aria-hidden />
      </div>
      <h3><T>{title}</T></h3>
      <p className="text-sm leading-relaxed text-muted"><T>{description}</T></p>
    </Link>
  );
}
