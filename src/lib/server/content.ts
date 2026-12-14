import { connection } from "next/server";
import { cache } from "react";
import { news as builtinNews } from "@/components/sites/showlanka/content/news";
import { tours as builtinTours } from "@/components/sites/showlanka/content/tours";
import type { NewsItem, Tour } from "@/components/sites/showlanka/content/types";
import { createClient, createPublicClient } from "@/lib/supabase/server";
import { check, toMs } from "./db";

type Table = "tours" | "news";
type Row = { slug: string; data: unknown; published: boolean; created_at: string; updated_at: string };

export type AdminEntry<T> = {
  item: T;
  /** Shipped with the site code (content/*.ts) rather than created in the admin */
  builtin: boolean;
  /** Built-in item that has been edited in the admin */
  edited: boolean;
  published: boolean;
  updatedAt: number | null;
};

const builtinTourSlugs = new Set(builtinTours.map((t) => t.slug));
const builtinNewsSlugs = new Set(builtinNews.map((n) => n.slug));

/** First-level routes a tour or post slug must not shadow. */
export const RESERVED_SLUGS = new Set([
  "about", "admin", "api", "contact", "faqs", "media", "meet-your-travel-gurus", "news-offers",
  "real-traveler-stories", "sites", "sri-lanka-tours", "sweet-bonanza", "terms-and-conditions", "thank-you",
]);

const COLUMNS = "slug, data, published, created_at, updated_at";

/** Built-in items (with stored overrides applied) after the admin-created ones, newest first. */
function merge<T extends { slug: string }>(rows: Row[], builtin: T[], builtinSlugs: Set<string>, hidden = new Set<string>()) {
  const stored = new Map(rows.map((r) => [r.slug, r]));
  const created: AdminEntry<T>[] = [];
  for (const r of rows) {
    if (builtinSlugs.has(r.slug)) continue;
    created.push({ item: r.data as T, builtin: false, edited: false, published: r.published, updatedAt: toMs(r.updated_at) });
  }
  const shipped = builtin.map((item): AdminEntry<T> => {
    const r = stored.get(item.slug);
    if (r) return { item: r.data as T, builtin: true, edited: true, published: r.published, updatedAt: toMs(r.updated_at) };
    return { item, builtin: true, edited: false, published: !hidden.has(item.slug), updatedAt: null };
  });
  return [...created, ...shipped];
}

// ---------- Admin (signed-in client, includes hidden items) ----------

async function adminRows(table: Table) {
  const supabase = await createClient();
  return check(await supabase.from(table).select(COLUMNS).order("created_at", { ascending: false }), `list ${table}`) as Row[];
}

export const adminTours = cache(async () => merge(await adminRows("tours"), builtinTours, builtinTourSlugs));
export const adminNews = cache(async () => sortNews(merge(await adminRows("news"), builtinNews, builtinNewsSlugs), (e) => e.item));

export async function slugInUse(slug: string) {
  if (RESERVED_SLUGS.has(slug)) return true;
  const [tours, news] = await Promise.all([adminTours(), adminNews()]);
  return tours.some((e) => e.item.slug === slug) || news.some((e) => e.item.slug === slug);
}

const newsTime = (n: NewsItem) => Date.parse(n.date) || 0;
function sortNews<T>(list: T[], get: (x: T) => NewsItem) {
  // Stable sort keeps same-day posts in their existing order.
  return [...list].sort((a, b) => newsTime(get(b)) - newsTime(get(a)));
}

// ---------- Public site (published only) ----------

/** One read per request for both tables. No database → built-in content only. */
const publicContent = cache(async () => {
  try {
    const supabase = createPublicClient();
    const [tours, news, hidden] = await Promise.all([
      supabase.from("tours").select(COLUMNS),
      supabase.from("news").select(COLUMNS),
      supabase.rpc("hidden_slugs"),
    ]);
    const hiddenRows = (check(hidden, "hidden slugs") ?? []) as { kind: string; slug: string }[];
    const hiddenOf = (kind: string) => new Set(hiddenRows.filter((h) => h.kind === kind).map((h) => h.slug));
    return {
      tours: merge(check(tours, "tours") as Row[], builtinTours, builtinTourSlugs, hiddenOf("tour")),
      news: sortNews(merge(check(news, "news") as Row[], builtinNews, builtinNewsSlugs, hiddenOf("news")), (e) => e.item),
    };
  } catch (err) {
    console.warn("[content] database unavailable, using built-in content:", err);
    return {
      tours: merge([], builtinTours, builtinTourSlugs),
      news: sortNews(merge([], builtinNews, builtinNewsSlugs), (e) => e.item),
    };
  }
});

// connection() keeps these pages request-time so admin edits show immediately.
export async function getTours(): Promise<Tour[]> {
  await connection();
  return (await publicContent()).tours.filter((e) => e.published).map((e) => e.item);
}

export async function getNews(): Promise<NewsItem[]> {
  await connection();
  return (await publicContent()).news.filter((e) => e.published).map((e) => e.item);
}

export async function getTour(slug: string) {
  return (await getTours()).find((t) => t.slug === slug);
}

export async function getNewsItem(slug: string) {
  return (await getNews()).find((n) => n.slug === slug);
}

export function isBuiltinTour(slug: string) {
  return builtinTourSlugs.has(slug);
}
export function isBuiltinNews(slug: string) {
  return builtinNewsSlugs.has(slug);
}
export const builtinTour = (slug: string) => builtinTours.find((t) => t.slug === slug);
export const builtinNewsItem = (slug: string) => builtinNews.find((n) => n.slug === slug);
