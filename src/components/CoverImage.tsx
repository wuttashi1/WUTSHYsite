import type { CSSProperties } from "react";

// The build only indexes public uploads. A newly published cover can appear
// immediately via its original URL, even before the next deployment.
const covers: Record<string, Record<string, string>> = JSON.parse(process.env.COVER_INDEX || "{}");

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
};

export function CoverImage({ src, alt, sizes, className, style, priority }: Props) {
  const variants = covers[src];
  const srcSet = variants && Object.entries(variants)
    .map(([width, path]) => `${path} ${width}w`).join(", ");
  const fallback = variants ? Object.values(variants).at(-1) : src;

  return (
    // eslint-disable-next-line @next/next/no-img-element -- Pre-encoded, content-addressed WebP sources.
    <img
      alt={alt}
      className={className}
      style={{ position: "absolute", inset: 0, height: "100%", width: "100%", ...style }}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      sizes={srcSet ? sizes : undefined}
      srcSet={srcSet}
      src={fallback}
    />
  );
}
