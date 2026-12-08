import { NextResponse, type NextRequest } from "next/server";

import { resolvePermanentRedirect } from "./src/seo/redirects";

export function middleware(request: NextRequest) {
  const destination = resolvePermanentRedirect({
    requestUrl: request.url,
    hostHeader: request.headers.get("host"),
    forwardedHostHeader: request.headers.get("x-forwarded-host"),
    forwardedProtoHeader: request.headers.get("x-forwarded-proto"),
  });

  if (destination) {
    return NextResponse.redirect(destination, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
