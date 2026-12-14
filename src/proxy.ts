import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

/**
 * First gate for /admin: refreshes the Supabase session and sends signed-out visitors to the
 * login page. Pages, Server Actions and the upload route re-check that the user is an admin.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { response, signedIn } = await updateSession(request);

  if (pathname.startsWith("/admin")) {
    const isLogin = pathname === "/admin/login";
    if (!signedIn && !isLogin) {
      const url = new URL("/admin/login", request.url);
      if (pathname !== "/admin") url.searchParams.set("next", pathname);
      return withCookies(NextResponse.redirect(url), response);
    }
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    response.headers.set("Cache-Control", "no-store");
  }
  return response;
}

/** Keep any refreshed session cookies when redirecting. */
function withCookies(target: NextResponse, source: NextResponse) {
  source.cookies.getAll().forEach((c) => target.cookies.set(c));
  return target;
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
