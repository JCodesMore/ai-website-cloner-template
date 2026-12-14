import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

/** The signed-in Supabase user, if they are listed in admin_users (checked once per request). */
export const getAdmin = cache(async () => {
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (!data.user) return null;
    const { data: ok } = await supabase.rpc("is_admin");
    return ok === true ? data.user : null;
  } catch {
    return null;
  }
});

export async function isAdmin() {
  return (await getAdmin()) !== null;
}

/** Call at the top of every admin page and Server Action; the proxy is only the first gate. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function clientIp() {
  const h = await headers();
  return h.get("cf-connecting-ip") || h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

// Failed-login throttle on top of Supabase's own limits: 5 failures per IP locks it out
// for 15 minutes (per server process).
const LOCK_AFTER = 5;
const LOCK_MS = 15 * 60 * 1000;
const globalForAuth = globalThis as unknown as { loginFailures?: Map<string, { count: number; until: number }> };
const failures = (globalForAuth.loginFailures ??= new Map<string, { count: number; until: number }>());

export function loginLockedFor(ip: string) {
  const entry = failures.get(ip);
  if (!entry || entry.count < LOCK_AFTER) return 0;
  const left = entry.until - Date.now();
  if (left <= 0) {
    failures.delete(ip);
    return 0;
  }
  return left;
}

export function recordLoginFailure(ip: string) {
  const entry = failures.get(ip) ?? { count: 0, until: 0 };
  entry.count += 1;
  entry.until = Date.now() + LOCK_MS;
  failures.set(ip, entry);
}

export function clearLoginFailures(ip: string) {
  failures.delete(ip);
}
