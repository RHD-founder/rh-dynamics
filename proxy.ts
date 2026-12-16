import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { APPS_SUBDOMAIN_URL } from "@/lib/apps-catalog";

export function proxy(request: NextRequest) {
  const rawHost =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    "";
  const host = rawHost.split(":")[0].trim().toLowerCase();
  const { pathname, search } = request.nextUrl;

  const customAppsHost = process.env.NEXT_PUBLIC_APPS_HOST?.trim().toLowerCase();
  const isAppSubdomain =
    host === "app.rhdynamics.in" ||
    host === "app.localhost" ||
    Boolean(customAppsHost && host === customAppsHost);

  const isMainProdHost = host === "rhdynamics.in" || host === "www.rhdynamics.in";

  if (isAppSubdomain) {
    if (pathname === "/robots.txt") {
      const url = request.nextUrl.clone();
      url.pathname = "/apps/robots.txt";
      return NextResponse.rewrite(url);
    }

    if (pathname === "/sitemap.xml") {
      const url = request.nextUrl.clone();
      url.pathname = "/apps/sitemap.xml";
      return NextResponse.rewrite(url);
    }

    if (
      pathname.startsWith("/_next") ||
      pathname.startsWith("/api") ||
      pathname.startsWith("/images") ||
      pathname.startsWith("/icons") ||
      pathname.startsWith("/docs") ||
      pathname.startsWith("/.well-known") ||
      pathname.startsWith("/opengraph-image") ||
      /\.[^/]+$/.test(pathname)
    ) {
      return NextResponse.next();
    }

    if (pathname === "/apps" || pathname.startsWith("/apps/")) {
      const strippedPath = pathname.replace(/^\/apps/, "") || "/";
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = strippedPath;
      return NextResponse.redirect(redirectUrl, 308);
    }

    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = pathname === "/" ? "/apps" : `/apps${pathname}`;
    return NextResponse.rewrite(rewriteUrl);
  }

  if (
    isMainProdHost &&
    process.env.NEXT_PUBLIC_APPS_SUBDOMAIN_LIVE === "true" &&
    (pathname === "/apps" || pathname.startsWith("/apps/"))
  ) {
    const strippedPath = pathname.replace(/^\/apps/, "") || "/";
    return NextResponse.redirect(`${APPS_SUBDOMAIN_URL}${strippedPath}${search}`, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|api/|images/|icons/|docs/|favicon.ico|favicon.png|apple-touch-icon.png|android-touch-icon.png).*)",
  ],
};
