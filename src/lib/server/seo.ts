import type { Metadata } from "next";
import { cache } from "react";
import { newsSeo, STATIC_SEO, staticSeo, tourSeo, type SeoText } from "@/components/sites/showlanka/content/seo";
import { createClient, createPublicClient } from "@/lib/supabase/server";
import { adminNews, adminTours } from "./content";
import { check, toMs } from "./db";

type SeoRow = { path: string; title: string; description: string; updated_at: string };

/** All SEO overrides, read once per render. No database → built-in text only. */
const publicSeo = cache(async () => {
  try {
    const rows = check(await createPublicClient().from("page_seo").select("path, title, description, updated_at"), "seo") as SeoRow[];
    return new Map(rows.map((r) => [r.path, r]));
  } catch (err) {
    console.warn("[seo] database unavailable, using built-in titles:", err);
    return new Map<string, SeoRow>();
  }
});

/** Metadata for a page: the admin's title/description where set, otherwise the built-in text. */
export async function pageMetadata(path: string, defaults: SeoText = staticSeo(path), extra: Metadata = {}): Promise<Metadata> {
  const o = (await publicSeo()).get(path);
  const title = o?.title || defaults.title;
  const description = o?.description || defaults.description;
  return {
    ...extra,
    title,
    ...(description ? { description } : {}),
    openGraph: { title, ...(description ? { description } : {}), ...extra.openGraph },
  };
}

// ---------- Admin ----------

export type SeoEntry = {
  path: string;
  label: string;
  group: "Pages" | "Tours" | "Travel news";
  defaults: SeoText;
  title: string;
  description: string;
  updatedAt: number | null;
  hidden: boolean;
};

export async function adminSeoEntries(): Promise<SeoEntry[]> {
  const supabase = await createClient();
  const [rows, tours, news] = await Promise.all([
    supabase.from("page_seo").select("path, title, description, updated_at"),
    adminTours(),
    adminNews(),
  ]);
  const stored = new Map((check(rows, "seo") as SeoRow[]).map((r) => [r.path, r]));
  const entry = (path: string, label: string, group: SeoEntry["group"], defaults: SeoText, hidden = false): SeoEntry => {
    const o = stored.get(path);
    return { path, label, group, defaults, title: o?.title ?? "", description: o?.description ?? "", updatedAt: o ? toMs(o.updated_at) : null, hidden };
  };
  return [
    ...STATIC_SEO.map((p) => entry(p.path, p.label, "Pages", { title: p.title, description: p.description })),
    ...tours.map((t) => entry(`/${t.item.slug}`, t.item.title, "Tours", tourSeo(t.item), !t.published)),
    ...news.map((n) => entry(`/${n.item.slug}`, n.item.title, "Travel news", newsSeo(n.item), !n.published)),
  ];
}
