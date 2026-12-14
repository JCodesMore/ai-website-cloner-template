"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { draftToNews, draftToTour, type NewsDraft, type TourDraft } from "@/components/admin/models";
import { adminNews, adminTours, builtinNewsItem, builtinTour, isBuiltinNews, isBuiltinTour, slugInUse } from "@/lib/server/content";
import { check } from "@/lib/server/db";
import { deleteEnquiry, ENQUIRY_STATUSES, setEnquiryStatus, type EnquiryStatus } from "@/lib/server/enquiries";
import { clearLoginFailures, clientIp, loginLockedFor, recordLoginFailure, requireAdmin } from "@/lib/server/session";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export type FormState = { errors: string[] } | undefined;

// ---------- Session ----------

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!isSupabaseConfigured()) {
    return { errors: ["The admin login is not set up on this server (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)."] };
  }
  const ip = await clientIp();
  const locked = loginLockedFor(ip);
  if (locked) return { errors: [`Too many failed attempts. Try again in ${Math.ceil(locked / 60000)} minutes.`] };

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    recordLoginFailure(ip);
    return { errors: ["Incorrect email or password."] };
  }
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (isAdmin !== true) {
    await supabase.auth.signOut();
    recordLoginFailure(ip);
    return { errors: ["This account does not have access to the admin panel."] };
  }
  clearLoginFailures(ip);
  const next = String(formData.get("next") ?? "");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ---------- Shared ----------

type Table = "tours" | "news";

async function upsert(table: Table, slug: string, data: unknown, published: boolean) {
  const supabase = await createClient();
  check(
    await supabase.from(table).upsert({ slug, data, published, updated_at: new Date().toISOString() }, { onConflict: "slug" }),
    `save ${table}`,
  );
}

async function rename(table: Table, from: string, to: string) {
  const supabase = await createClient();
  check(await supabase.from(table).update({ slug: to }).eq("slug", from), `rename ${table}`);
}

async function removeRow(table: Table, slug: string) {
  const supabase = await createClient();
  check(await supabase.from(table).delete().eq("slug", slug), `delete ${table}`);
}

/** Rebuilds every public page (they are cached), so changes show on the next visit. */
function refreshSite() {
  revalidatePath("/", "layout");
}

function parseDraft<T>(formData: FormData): T | null {
  try {
    return JSON.parse(String(formData.get("draft") ?? "")) as T;
  } catch {
    return null;
  }
}

const failed = (err: unknown): FormState => {
  console.error(err);
  return { errors: ["The database could not be updated. Please try again."] };
};

/** Check a new or changed slug; built-in items keep theirs so existing links never break. */
async function slugError(slug: string, original: string, builtin: boolean) {
  if (builtin && slug !== original) return "Built-in pages keep their original web address.";
  if (slug !== original && (await slugInUse(slug))) return `The web address "/${slug}" is already used by another page.`;
  return null;
}

// ---------- Tours (prices, discounts, images, itinerary) ----------

export async function saveTour(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const draft = parseDraft<TourDraft>(formData);
  if (!draft) return { errors: ["The form could not be read. Please try again."] };
  const original = String(formData.get("original") ?? "");
  const result = draftToTour(draft);
  if (!result.ok) return { errors: result.errors };
  const tour = result.value;

  const builtin = !!original && isBuiltinTour(original);
  const err = await slugError(tour.slug, original, builtin);
  if (err) return { errors: [err] };

  try {
    if (original && original !== tour.slug) await rename("tours", original, tour.slug);
    await upsert("tours", tour.slug, tour, draft.published);
  } catch (e) {
    return failed(e);
  }
  refreshSite();
  redirect(`/admin/tours?saved=${encodeURIComponent(tour.slug)}`);
}

export async function setTourPublished(slug: string, published: boolean) {
  await requireAdmin();
  const entry = (await adminTours()).find((e) => e.item.slug === slug);
  if (!entry) return;
  await upsert("tours", slug, entry.item, published);
  refreshSite();
}

/** Custom tours are deleted; built-in ones go back to their original content. */
export async function deleteTour(slug: string) {
  await requireAdmin();
  await removeRow("tours", slug);
  refreshSite();
  redirect(builtinTour(slug) ? "/admin/tours?reset=1" : "/admin/tours?deleted=1");
}

// ---------- News ----------

export async function saveNews(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const draft = parseDraft<NewsDraft>(formData);
  if (!draft) return { errors: ["The form could not be read. Please try again."] };
  const original = String(formData.get("original") ?? "");
  const builtin = !!original && isBuiltinNews(original);
  // Only built-in posts can link to an original article on showlanka.com.
  const result = draftToNews({ ...draft, linkOriginal: builtin && draft.linkOriginal });
  if (!result.ok) return { errors: result.errors };
  const item = result.value;

  const err = await slugError(item.slug, original, builtin);
  if (err) return { errors: [err] };

  try {
    if (original && original !== item.slug) await rename("news", original, item.slug);
    await upsert("news", item.slug, item, draft.published);
  } catch (e) {
    return failed(e);
  }
  refreshSite();
  redirect(`/admin/news?saved=${encodeURIComponent(item.slug)}`);
}

export async function setNewsPublished(slug: string, published: boolean) {
  await requireAdmin();
  const entry = (await adminNews()).find((e) => e.item.slug === slug);
  if (!entry) return;
  await upsert("news", slug, entry.item, published);
  refreshSite();
}

export async function deleteNews(slug: string) {
  await requireAdmin();
  await removeRow("news", slug);
  refreshSite();
  redirect(builtinNewsItem(slug) ? "/admin/news?reset=1" : "/admin/news?deleted=1");
}

// ---------- Enquiries ----------

export async function updateEnquiryStatus(id: number, status: string) {
  await requireAdmin();
  if (!(ENQUIRY_STATUSES as readonly string[]).includes(status)) return;
  await setEnquiryStatus(id, status as EnquiryStatus);
  revalidatePath("/admin", "layout");
}

export async function removeEnquiry(id: number) {
  await requireAdmin();
  await deleteEnquiry(id);
  revalidatePath("/admin", "layout");
  redirect("/admin/enquiries?deleted=1");
}

// ---------- SEO (meta title + description) ----------

export type SaveResult = { ok: true } | { ok: false; error: string };

const validPath = (p: string) => /^\/[a-z0-9\-/]*$/i.test(p) && p.length <= 300;

/** Empty title and description remove the override, so the built-in text is used again. */
export async function saveSeo(path: string, title: string, description: string): Promise<SaveResult> {
  await requireAdmin();
  if (!validPath(path)) return { ok: false, error: "Unknown page." };
  const t = title.trim().slice(0, 300);
  const d = description.trim().slice(0, 1000);
  try {
    const supabase = await createClient();
    if (!t && !d) check(await supabase.from("page_seo").delete().eq("path", path), "reset seo");
    else
      check(
        await supabase.from("page_seo").upsert({ path, title: t, description: d, updated_at: new Date().toISOString() }, { onConflict: "path" }),
        "save seo",
      );
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Could not save. Please try again." };
  }
  refreshSite();
  revalidatePath("/admin/seo");
  return { ok: true };
}

// ---------- Images (replacement + alt text) ----------

const imageUrl = (s: string) => s === "" || /^(\/[^/]|https:\/\/)/.test(s);

/** Empty src and alt remove the override, so the original image and alt are used again. */
export async function saveMedia(path: string, src: string, alt: string): Promise<SaveResult> {
  await requireAdmin();
  const s = src.trim();
  const a = alt.replace(/\s+/g, " ").trim().slice(0, 300);
  if (!path.startsWith("/") || path.length > 500 || !imageUrl(s) || s.length > 1000) return { ok: false, error: "Invalid image." };
  try {
    const supabase = await createClient();
    if (!s && !a) check(await supabase.from("media").delete().eq("path", path), "reset media");
    else
      check(
        await supabase
          .from("media")
          .upsert({ path, src: s || null, alt: a || null, updated_at: new Date().toISOString() }, { onConflict: "path" }),
        "save media",
      );
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Could not save. Please try again." };
  }
  refreshSite();
  revalidatePath("/admin/images");
  return { ok: true };
}
