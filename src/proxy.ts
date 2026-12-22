import { homePath } from "./pathname";

import acceptLanguage from "accept-language";
import { NextRequest, NextResponse } from "next/server";

import { cookieName, fallbackLng, languages } from "@/i18n/settings";

acceptLanguage.languages(languages);

/**
 * Limits the proxy to page requests. API routes, Next.js files and static
 * assets do not pass through it.
 */
export const config = {
  // matcher: '/:lng*'
  matcher: ["/((?!api|_next/static|_next/image|assets|favicon.ico|sw.js).*)"],
};

/**
 * Adds the language segment to a path that has none, and redirects the language
 * root to {@link homePath}. The language comes from the cookie, then from the
 * `Accept-Language` header, then from {@link fallbackLng}.
 */
export function proxy(req: NextRequest) {
  let lng;
  if (req.cookies.has(cookieName)) {
    lng = acceptLanguage.get(req.cookies.get(cookieName)!.value);
  }
  if (!lng) lng = acceptLanguage.get(req.headers.get("Accept-Language"));
  if (!lng) lng = fallbackLng;

  // Redirect if lng in path is not supported
  if (
    !languages.some((loc) => req.nextUrl.pathname.startsWith(`/${loc}`)) &&
    !req.nextUrl.pathname.startsWith("/_next")
  ) {
    return NextResponse.redirect(
      new URL(`/${lng}${req.nextUrl.pathname}`, req.url),
    );
  }

  // Redirect if not at home path
  if (
    languages.some((loc) => req.nextUrl.pathname.endsWith(`/${loc}`))
  ) {
    return NextResponse.redirect(
      new URL(`/${lng}${homePath}`, req.url),
    );
  }

  if (req.headers.has("referer")) {
    const refererUrl = new URL(req.headers.get("referer")!);
    const lngInReferer = languages.find((l) =>
      refererUrl.pathname.startsWith(`/${l}`)
    );
    const response = NextResponse.next();
    if (lngInReferer) {
      response.cookies.set(cookieName, lngInReferer, {
        secure: true,
        sameSite: "none",
      });
    }
    return response;
  }

  return NextResponse.next();
}
