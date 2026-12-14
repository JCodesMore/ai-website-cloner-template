import { createServerClient } from "@supabase/ssr";
import { createClient as createPlainClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = () => Boolean(supabaseUrl && supabaseKey);

function config() {
  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.");
  }
  return { url: supabaseUrl, key: supabaseKey };
}

/** Client acting as the signed-in admin (session from cookies). For admin pages, Server Actions and route handlers. */
export async function createClient() {
  const { url, key } = config();
  const cookieStore = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component: the proxy refreshes sessions, so this can be ignored.
        }
      },
    },
  });
}

/**
 * Anonymous client for the public website: no cookies, so pages that use it can still be
 * prerendered. Row Level Security limits it to published content and the public functions.
 */
export function createPublicClient() {
  const { url, key } = config();
  return createPlainClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
