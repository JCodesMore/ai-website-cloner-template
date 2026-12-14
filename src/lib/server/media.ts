import { cache } from "react";
import { newsHero } from "@/components/sites/showlanka/content/news";
import {
  aboutPage,
  bonanzaPage,
  contactPage,
  coupons,
  faqPage,
  guides,
  gurusPage,
  storiesPage,
  team,
  termsPage,
  toursPage,
} from "@/components/sites/showlanka/content/pages";
import { ASSETS, heroImages, packages } from "@/components/sites/showlanka/data";
import type { MediaOverrides } from "@/components/sites/showlanka/media";
import { upload } from "@/components/sites/showlanka/site-link";
import { createClient, createPublicClient } from "@/lib/supabase/server";
import { adminNews, adminTours } from "./content";
import { check, toMs } from "./db";

type MediaRow = { path: string; src: string | null; alt: string | null; updated_at: string };

/** Overrides for the public site, read once per render. No database → original images. */
export const getMediaOverrides = cache(async (): Promise<MediaOverrides> => {
  try {
    const rows = check(await createPublicClient().from("media").select("path, src, alt"), "media") as MediaRow[];
    return Object.fromEntries(rows.map((r) => [r.path, { src: r.src, alt: r.alt }]));
  } catch (err) {
    console.warn("[media] database unavailable, using original images:", err);
    return {};
  }
});

// ---------- Admin catalogue ----------

export type MediaItem = {
  /** Original URL: the key for overrides */
  path: string;
  /** Alt text the site uses when none is set here */
  defaultAlt: string;
  src: string;
  alt: string;
  updatedAt: number | null;
  /** Where the image appears */
  usedOn: string[];
};

export type MediaGroup = { title: string; items: MediaItem[] };

type Slot = { url: string; alt: string; where: string };

/** Every editable image on the site, grouped by page. Images used in several places are listed once. */
export async function adminMediaCatalog(): Promise<MediaGroup[]> {
  const supabase = await createClient();
  const [rowsRes, tours, news] = await Promise.all([supabase.from("media").select("path, src, alt, updated_at"), adminTours(), adminNews()]);
  const stored = new Map((check(rowsRes, "media") as MediaRow[]).map((r) => [r.path, r]));

  const hero = (h: { image: string; alt: string }, where: string): Slot => ({ url: upload(h.image), alt: h.alt, where });
  const groups: { title: string; slots: Slot[] }[] = [
    {
      title: "Home page",
      slots: [
        ...heroImages.map((h, i) => ({ url: h.src, alt: h.alt, where: `Home: slideshow ${i + 1}` })),
        ...packages.map((p) => ({ url: `${ASSETS}/packages/${p.image}`, alt: p.title, where: `Home: ${p.title}` })),
        { url: `${ASSETS}/images/lotus-tower.jpg`, alt: "Tour of the month", where: "Home: Tour of the month" },
        { url: `${ASSETS}/images/review-pic.png`, alt: "Happy customer", where: "Home: review video" },
      ],
    },
    { title: "Sri Lanka tours page", slots: [hero(toursPage.hero, "Tours page: header")] },
    {
      title: "About page",
      slots: [hero(aboutPage.hero, "About: header"), { url: upload(aboutPage.story.image), alt: aboutPage.story.title, where: "About: Our story" }],
    },
    { title: "Team", slots: team.map((m) => ({ url: upload(m.image), alt: m.name, where: `Team: ${m.name}` })) },
    {
      title: "Meet your travel gurus page",
      slots: [hero(gurusPage.hero, "Gurus: header"), ...guides.map((g) => ({ url: upload(g.image), alt: g.name, where: `Guide: ${g.name}` }))],
    },
    {
      title: "Real traveler stories page",
      slots: [hero(storiesPage.hero, "Stories: header"), ...storiesPage.videos.map((v) => ({ url: upload(v.image), alt: v.label, where: `Video: ${v.label}` }))],
    },
    { title: "News & offers page", slots: [hero(newsHero, "News: header")] },
    {
      title: "Sweet bonanza page",
      slots: [hero(bonanzaPage.hero, "Bonanza: header"), ...coupons.map((c, i) => ({ url: upload(c), alt: "Our coupons", where: `Coupon ${i + 1}` }))],
    },
    { title: "FAQs page", slots: [hero(faqPage.hero, "FAQs: header")] },
    { title: "Contact page", slots: [hero(contactPage.hero, "Contact: header")] },
    { title: "Terms and conditions page", slots: [hero(termsPage.hero, "Terms: header")] },
    ...tours.map(({ item: t }) => ({
      title: `Tour: ${t.title}`,
      slots: [
        { url: upload(t.card), alt: t.title, where: `${t.title}: listing card` },
        { url: upload(t.hero), alt: t.title, where: `${t.title}: main image` },
        ...t.gallery.map((g, i) => ({ url: upload(g), alt: "", where: `${t.title}: gallery ${i + 1}` })),
      ],
    })),
    ...news
      .filter(({ item: n }) => n.card || n.hero)
      .map(({ item: n }) => ({
        title: `News: ${n.title}`,
        slots: [
          ...(n.card ? [{ url: upload(n.card), alt: n.title, where: `${n.title}: thumbnail` }] : []),
          ...(n.hero ? [{ url: upload(n.hero), alt: n.title, where: `${n.title}: main image` }] : []),
        ],
      })),
  ];

  const seen = new Map<string, MediaItem>();
  const result: MediaGroup[] = [];
  for (const g of groups) {
    const items: MediaItem[] = [];
    for (const s of g.slots) {
      if (!s.url || s.url === upload("")) continue;
      const existing = seen.get(s.url);
      if (existing) {
        existing.usedOn.push(s.where);
        if (!existing.defaultAlt) existing.defaultAlt = s.alt;
        continue;
      }
      const o = stored.get(s.url);
      const item: MediaItem = {
        path: s.url,
        defaultAlt: s.alt,
        src: o?.src ?? "",
        alt: o?.alt ?? "",
        updatedAt: o ? toMs(o.updated_at) : null,
        usedOn: [s.where],
      };
      seen.set(s.url, item);
      items.push(item);
    }
    if (items.length) result.push({ title: g.title, items });
  }
  return result;
}
