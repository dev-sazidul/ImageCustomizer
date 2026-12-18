"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

let lastTrackedPath = "";

function trackPageView(pathname: string) {
  if (typeof window.gtag !== "function") return;
  const page = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (page === lastTrackedPath) return;
  lastTrackedPath = page;
  window.gtag("event", "page_view", {
    page_path: page,
    page_location: `${window.location.origin}${page}`,
    page_title: document.title,
  });
}

/**
 * Tracks client-side App Router navigations in GA4.
 * Initial page load is sent directly by `gtag('config', ..., { send_page_view: true })`
 * in app/layout.tsx so Consent Mode v2 handles both non-EEA hits and EEA cookieless pings.
 */
export function GoogleAnalytics() {
  const pathname = usePathname() || "/";
  const initialPath = useRef<string | null>(null);

  useEffect(() => {
    const page = pathname.startsWith("/") ? pathname : `/${pathname}`;
    if (initialPath.current === null) {
      initialPath.current = page;
      lastTrackedPath = page;
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      trackPageView(page);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}

export function resetPageViewTrackingForTests(): void {
  lastTrackedPath = "";
}
