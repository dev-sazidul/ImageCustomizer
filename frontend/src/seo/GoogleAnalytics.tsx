"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { useAdConsent } from "../ads/consent";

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

export function GoogleAnalytics() {
  const pathname = usePathname() || "/";
  const consent = useAdConsent();

  useEffect(() => {
    if (consent.status !== "granted") {
      lastTrackedPath = "";
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      const page = pathname.startsWith("/") ? pathname : `/${pathname}`;
      trackPageView(page);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, consent.status]);

  return null;
}

export function resetPageViewTrackingForTests(): void {
  lastTrackedPath = "";
}
