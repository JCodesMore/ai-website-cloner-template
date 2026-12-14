"use client";

/* eslint-disable @next/next/no-img-element */
import { createContext, useContext, useMemo, type ComponentProps, type ReactNode } from "react";

/**
 * Image replacements and alt text set in the admin's "Images & alt text" page, keyed by the
 * image's original URL on the site (e.g. /sites/showlanka/uploads/2024/07/x.jpg).
 */
export type MediaOverrides = Record<string, { src: string | null; alt: string | null }>;

const MediaContext = createContext<MediaOverrides>({});

export function MediaProvider({ value, children }: { value: MediaOverrides; children: ReactNode }) {
  return <MediaContext.Provider value={value}>{children}</MediaContext.Provider>;
}

export function useMedia() {
  const overrides = useContext(MediaContext);
  return useMemo(
    () => ({
      src: (url: string) => overrides[url]?.src || url,
      alt: (url: string, fallback: string) => overrides[url]?.alt || fallback,
    }),
    [overrides],
  );
}

/** <img> whose file and alt text can be changed in the admin. `src` is the original URL. */
export function SiteImg({ src, alt, ...props }: ComponentProps<"img"> & { src: string; alt: string }) {
  const media = useMedia();
  return <img {...props} src={media.src(src)} alt={media.alt(src, alt)} />;
}

/** Background-image block whose file and accessible label can be changed in the admin. An empty `url` draws no image. */
export function BgImage({ url, label, style, ...props }: ComponentProps<"div"> & { url: string; label?: string }) {
  const media = useMedia();
  const alt = media.alt(url, label ?? "");
  return (
    <div
      {...props}
      {...(alt ? { role: "img", "aria-label": alt } : {})}
      style={url ? { ...style, backgroundImage: `url('${media.src(url)}')` } : style}
    />
  );
}
