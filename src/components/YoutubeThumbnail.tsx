"use client";

// YouTube can return a tiny placeholder for a missing high-resolution thumbnail.
function showThumbnail(image: HTMLImageElement | null) {
  if (!image?.complete) return;
  if (image.naturalWidth >= 200) image.style.opacity = "1";
  else if (!image.src.endsWith("/mqdefault.jpg")) {
    image.src = new URL("mqdefault.jpg", image.src).href;
  }
}

export function YoutubeThumbnail({ id, highRes = false }: { id: string; highRes?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={id}
      src={`https://i.ytimg.com/vi/${id}/${highRes ? "maxresdefault" : "hqdefault"}.jpg`}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
      className="relative h-full w-full object-cover opacity-0"
      ref={showThumbnail}
      onLoad={e => showThumbnail(e.currentTarget)}
      onError={e => showThumbnail(e.currentTarget)}
    />
  );
}
