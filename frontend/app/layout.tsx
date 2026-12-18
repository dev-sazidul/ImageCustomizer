import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";

import {
  ADSENSE_CLIENT_ID,
  ADSENSE_PUBLISHER_ID,
  CLARITY_PROJECT_ID,
  CONSENT_STORAGE_KEY,
  EEA_UK_CH_REGIONS,
} from "../src/ads/publisher";
import { PwaRuntime } from "../src/pwa/PwaRuntime";
import { GA_MEASUREMENT_ID } from "../src/seo/ga";
import { HOME_DOCUMENT_TITLE, resolvePageMeta } from "../src/seo/metadata";
import { getSiteOrigin } from "../src/seo/siteConfig";
import { Providers } from "../src/shell/Providers";
import { loadPublicState } from "../src/seo/load-public";

import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "../src/styles/index.css";

export const dynamic = "force-dynamic";

const homeMeta = resolvePageMeta("/", getSiteOrigin());

export const metadata: Metadata = {
  metadataBase: new URL(getSiteOrigin()),
  title: { default: HOME_DOCUMENT_TITLE, template: "%s" },
  description: homeMeta.description,
  applicationName: "Solva",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Solva",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0F6E6B",
};

const HEAD_CONSENT_AND_TAGS_SCRIPT = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){window.dataLayer.push(arguments);}
  window.gtag = window.gtag || gtag;

  // 1. Region-aware Google Consent Mode v2 defaults (strictly before any Google tags fire)
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    wait_for_update: 500,
    region: ${JSON.stringify(EEA_UK_CH_REGIONS)}
  });
  window.gtag("consent", "default", {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted"
  });
  window.gtag("set", "ads_data_redaction", true);
  window.gtag("set", "url_passthrough", true);
  try {
    window.localStorage.removeItem(${JSON.stringify(CONSENT_STORAGE_KEY)});
  } catch (e) {}

  // 2. Strip one-time password reset token from URL before GA4 reads location
  try {
    var params = new URLSearchParams(location.search);
    var resetToken = params.get("token");
    if (resetToken && location.pathname === "/reset-password") {
      window.__solvaResetToken = resetToken;
      params.delete("token");
      var query = params.toString();
      history.replaceState(history.state, "", location.pathname + (query ? "?" + query : "") + location.hash);
    }
  } catch (e) {}

  // 3. Configure GA4 with automatic initial page_view (Consent Mode v2 sends cookieless pings when denied)
  window.gtag("js", new Date());
  var page = location.pathname || "/";
  window.gtag("config", ${JSON.stringify(GA_MEASUREMENT_ID)}, {
    send_page_view: true,
    page_path: page,
    page_location: location.origin + page
  });

  // 4. Load Google AdSense Privacy & Messaging (Funding Choices IAB TCF v2.2 CMP) after consent defaults
  (function() {
    var fcSrc = "https://fundingchoicesmessages.google.com/i/${ADSENSE_PUBLISHER_ID}?ers=1";
    if (!document.querySelector('script[src*="fundingchoicesmessages.google.com"]')) {
      var fc = document.createElement("script");
      fc.async = true;
      fc.src = fcSrc;
      (document.head || document.documentElement).appendChild(fc);
    }
    function signalGooglefcPresent() {
      if (!window.frames["googlefcPresent"]) {
        if (document.body) {
          var iframe = document.createElement("iframe");
          iframe.style.cssText = "width:0;height:0;border:none;z-index:-1000;left:-1000px;top:-1000px;display:none;";
          iframe.name = "googlefcPresent";
          document.body.appendChild(iframe);
        } else {
          setTimeout(signalGooglefcPresent, 0);
        }
      }
    }
    signalGooglefcPresent();
  })();

  // 5. Load Microsoft Clarity (deduplicated; synced with TCF v2.2 in EEA/UK/CH)
  (function(c,l,a,r,i,t,y){
    if (c.__solvaClarityInitialized) return;
    c.__solvaClarityInitialized = true;
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    if (!l.querySelector('script[src*="clarity.ms/tag/"]')) {
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];
      if (y && y.parentNode) y.parentNode.insertBefore(t,y);
      else (l.head || l.documentElement).appendChild(t);
    }
  })(window, document, "clarity", "script", ${JSON.stringify(CLARITY_PROJECT_ID)});
`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const initial = await loadPublicState();
  return (
    <html lang="en">
      <head>
        <script
          id="solva-consent-mode"
          type="text/javascript"
          dangerouslySetInnerHTML={{ __html: HEAD_CONSENT_AND_TAGS_SCRIPT }}
        />
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
          crossOrigin="anonymous"
        />
        <link
          rel="apple-touch-startup-image"
          href="/icons/splash-1170x2532.png"
          media="(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3)"
        />
        <link
          rel="apple-touch-startup-image"
          href="/icons/splash-1284x2778.png"
          media="(device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3)"
        />
        <link
          rel="apple-touch-startup-image"
          href="/icons/splash-2048x2732.png"
          media="(device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2)"
        />
      </head>
      <body>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Providers initial={initial}>{children}</Providers>
        <PwaRuntime />
      </body>
    </html>
  );
}
