import { createHmac, createHash } from "node:crypto";
import { createClient, createPublicClient } from "@/lib/supabase/server";
import { check, TIME_ZONE } from "./db";

// Cookieless analytics: a visitor is a hash of IP + user agent with a salt that changes
// daily, so nothing is stored on the visitor's device and raw IPs are never saved.

const BOT_UA = /bot|crawl|spider|slurp|preview|headless|lighthouse|pingdom|monitor|curl|wget|python|axios|node-fetch/i;

export const dayKey = (ms: number) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(ms);

export function visitorId(ip: string, ua: string, now = Date.now()) {
  const salt = createHmac("sha256", process.env.ADMIN_SESSION_SECRET || "showlanka").update(dayKey(now)).digest("hex");
  return createHash("sha256").update(`${salt}|${ip}|${ua}`).digest("hex").slice(0, 24);
}

export const isBot = (ua: string) => !ua || BOT_UA.test(ua);

export function deviceOf(ua: string) {
  if (/ipad|tablet|(android(?!.*mobile))/i.test(ua)) return "Tablet";
  if (/mobi|iphone|ipod|android/i.test(ua)) return "Mobile";
  return "Desktop";
}

export function browserOf(ua: string) {
  if (/edg\//i.test(ua)) return "Edge";
  if (/opr\/|opera/i.test(ua)) return "Opera";
  if (/samsungbrowser/i.test(ua)) return "Samsung Internet";
  if (/firefox|fxios/i.test(ua)) return "Firefox";
  if (/chrome|crios/i.test(ua)) return "Chrome";
  if (/safari/i.test(ua)) return "Safari";
  return "Other";
}

const SOURCES: [RegExp, string][] = [
  [/(^|\.)google\./, "Google"],
  [/(^|\.)bing\.com$/, "Bing"],
  [/duckduckgo\.com$/, "DuckDuckGo"],
  [/(^|\.)yahoo\./, "Yahoo"],
  [/(facebook\.com|fb\.com|fb\.me)$/, "Facebook"],
  [/instagram\.com$/, "Instagram"],
  [/(t\.co|twitter\.com|x\.com)$/, "X / Twitter"],
  [/(youtube\.com|youtu\.be)$/, "YouTube"],
  [/tripadvisor\./, "Tripadvisor"],
  [/(chatgpt\.com|openai\.com)$/, "ChatGPT"],
  [/perplexity\.ai$/, "Perplexity"],
  [/(whatsapp\.com|wa\.me)$/, "WhatsApp"],
  [/linkedin\.com$/, "LinkedIn"],
  [/pinterest\./, "Pinterest"],
];

export function sourceOf(referrerHost: string, utmSource: string) {
  if (utmSource) {
    const s = utmSource.toLowerCase();
    const known = SOURCES.find(([re]) => re.test(`${s}.com`) || re.test(s));
    return known ? known[1] : utmSource.slice(0, 60);
  }
  if (!referrerHost) return "Direct";
  return SOURCES.find(([re]) => re.test(referrerHost))?.[1] ?? referrerHost.replace(/^www\./, "");
}

export type PageviewInput = {
  path: string;
  referrerHost: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  country: string;
  ua: string;
  ip: string;
};

/** Sessions (30 minutes of inactivity ends one) are worked out by the database function. */
export async function recordPageview(v: PageviewInput) {
  const res = await createPublicClient().rpc("record_pageview", {
    p_visitor: visitorId(v.ip, v.ua),
    p_path: v.path.slice(0, 300),
    p_referrer_host: v.referrerHost,
    p_source: sourceOf(v.referrerHost, v.utmSource),
    p_utm_source: v.utmSource.slice(0, 100),
    p_utm_medium: v.utmMedium.slice(0, 100),
    p_utm_campaign: v.utmCampaign.slice(0, 100),
    p_country: v.country.slice(0, 2).toUpperCase(),
    p_device: deviceOf(v.ua),
    p_browser: browserOf(v.ua),
  });
  check(res, "record pageview");
}

/** Where this visitor's current session began (for attributing an enquiry). */
export async function sessionOrigin(ip: string, ua: string) {
  const visitor = visitorId(ip, ua);
  const rows = check(await createPublicClient().rpc("session_origin", { p_visitor: visitor }), "session origin") as
    | { source: string; referrer_host: string; path: string }[]
    | null;
  const entry = rows?.[0];
  return { visitor, source: entry?.source ?? "", referrer: entry?.referrer_host ?? "", landingPage: entry?.path ?? "" };
}

// ---------- Dashboard queries ----------

export type Totals = { views: number; visitors: number; sessions: number; bounceRate: number; enquiries: number };
export type Ranked = { label: string; value: number };
export type DailyPoint = { day: string; views: number; visitors: number };

/** Admin time zone's offset from UTC at an instant, in ms (local − UTC). */
function tzOffset(ms: number) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric",
    hour: "numeric", minute: "numeric", second: "numeric",
  }).formatToParts(ms);
  const n = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return Date.UTC(n("year"), n("month") - 1, n("day"), n("hour"), n("minute"), n("second")) - Math.floor(ms / 1000) * 1000;
}

/** Midnight (admin time zone) of the first day of a `days`-long range ending today. */
export function rangeStart(days: number, now = Date.now()) {
  const utcMidnight = Date.parse(`${dayKey(now)}T00:00:00Z`);
  return utcMidnight - tzOffset(utcMidnight) - (days - 1) * 86400000;
}

const iso = (ms: number) => new Date(ms).toISOString();

export async function totals(from: number, to = Date.now()): Promise<Totals> {
  const supabase = await createClient();
  const rows = check(await supabase.rpc("analytics_totals", { p_from: iso(from), p_to: iso(to) }), "analytics totals") as
    | { views: number; visitors: number; sessions: number; single_sessions: number; enquiries: number }[]
    | null;
  const t = rows?.[0] ?? { views: 0, visitors: 0, sessions: 0, single_sessions: 0, enquiries: 0 };
  const sessions = Number(t.sessions);
  return {
    views: Number(t.views),
    visitors: Number(t.visitors),
    sessions,
    bounceRate: sessions ? Number(t.single_sessions) / sessions : 0,
    enquiries: Number(t.enquiries),
  };
}

export async function daily(days: number): Promise<DailyPoint[]> {
  const from = rangeStart(days);
  const supabase = await createClient();
  const rows = (check(await supabase.rpc("analytics_daily", { p_from: iso(from), p_tz: TIME_ZONE }), "analytics daily") ?? []) as {
    day: string;
    views: number;
    visitors: number;
  }[];
  const byDay = new Map(rows.map((r) => [r.day, r]));
  return Array.from({ length: days }, (_, i) => {
    const day = dayKey(from + i * 86400000 + 43200000);
    const r = byDay.get(day);
    return { day, views: Number(r?.views ?? 0), visitors: Number(r?.visitors ?? 0) };
  });
}

type Dimension = "path" | "source" | "country" | "device" | "browser";

/** Top values of a dimension. Sources count sessions (entry pageviews); the rest count views. */
export async function top(dimension: Dimension, from: number, limit = 8): Promise<Ranked[]> {
  const supabase = await createClient();
  const rows = (check(await supabase.rpc("analytics_top", { p_dimension: dimension, p_from: iso(from), p_limit: limit }), "analytics top") ?? []) as {
    label: string | null;
    value: number;
  }[];
  return rows.map((r) => ({ label: r.label ?? "", value: Number(r.value) }));
}

export async function liveVisitors() {
  return (await totals(Date.now() - 5 * 60 * 1000)).visitors;
}
