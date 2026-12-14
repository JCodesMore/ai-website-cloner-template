/** Admin time zone for dates and daily totals. */
export const TIME_ZONE = process.env.ADMIN_TIMEZONE || "Asia/Colombo";

/** Supabase returns timestamps as ISO strings; the admin UI works in epoch milliseconds. */
export const toMs = (iso: string | null | undefined) => (iso ? Date.parse(iso) : 0);

/** Throw Supabase errors so callers can catch them like any other failure. */
export function check<T>(result: { data: T; error: { message: string } | null }, what: string): T {
  if (result.error) throw new Error(`[supabase] ${what}: ${result.error.message}`);
  return result.data;
}
