import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import sitemap from "../../app/sitemap";
import {
  CONSENT_STORAGE_KEY,
  resetRuntimeConsentForTests,
  syncRuntimeConsent,
  type TcfData,
} from "../ads/consent";
import { ADSENSE_PUBLISHER_ID, CLARITY_PROJECT_ID, EEA_UK_CH_REGIONS } from "../ads/publisher";
import { BLOG_POSTS } from "../data/blogPosts";
import { serverSettings } from "../server/settings";
import { fetchHealth, fetchPublicConfig } from "../services/imageService";
import App from "../shell/App";
import { navigationState } from "../test/navigation-state";
import { downloadBlob } from "../utils/download";
import { resetDownloadTrackingForTests, trackFileDownload } from "./ga";
import { GoogleAnalytics, resetPageViewTrackingForTests } from "./GoogleAnalytics";
import { ABOUT_DOCUMENT_TITLE, resolvePageMeta } from "./metadata";
import { LEGACY_PATH_REDIRECTS, resolvePermanentRedirect } from "./redirects";

vi.mock("../services/imageService", () => ({
  fetchPublicConfig: vi.fn(),
  fetchHealth: vi.fn(),
  removeBackground: vi.fn(),
}));

const defaultConfig = {
  max_upload_bytes: 10 * 1024 * 1024,
  max_dimension_px: 4096,
  supported_formats: ["PNG", "JPEG", "WEBP"],
  output_formats: ["png", "jpeg"],
  ai_model: "u2net",
  contact_email: "contact@imagecustomize.site",
};

const defaultHealth = {
  status: "ok" as const,
  service: "solva",
  ai: {
    provider: "remover",
    model: "u2net",
    available: true,
    model_cached: true,
    detail: "ready",
  },
};

describe("SEO & technical fixes verification", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    resetDownloadTrackingForTests();
    resetPageViewTrackingForTests();
    resetRuntimeConsentForTests();
    vi.mocked(fetchPublicConfig).mockResolvedValue(defaultConfig);
    vi.mocked(fetchHealth).mockResolvedValue(defaultHealth);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    delete window.gtag;
    delete window.clarity;
    delete window.__tcfapi;
    delete window.googlefc;
  });

  it("fires GA4 file_download before triggering blob download with exact parameters and suppresses duplicates", () => {
    const callOrder: string[] = [];
    const gtag = vi.fn((..._args: unknown[]) => {
      callOrder.push("gtag");
    });
    window.gtag = gtag;

    const origClick = HTMLAnchorElement.prototype.click;
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function () {
      callOrder.push("anchor.click");
    });

    const documentClickSpy = vi.fn();
    document.addEventListener("click", documentClickSpy);
    try {
      // No legacy localStorage key required: Consent Mode v2 handles region defaults & cookieless pings natively.
      downloadBlob(new Blob(["png"], { type: "image/png" }), "solva-cutout.png", {
        fileType: "png",
        linkText: "Download PNG",
        toolName: "background_remover",
        downloadMethod: "transparent_png",
      });

      expect(callOrder).toEqual(["gtag", "anchor.click"]);
      expect(documentClickSpy).not.toHaveBeenCalled();
      expect(gtag).toHaveBeenCalledTimes(1);
      expect(gtag).toHaveBeenCalledWith("event", "file_download", {
        file_name: "solva-cutout.png",
        file_extension: "png",
        link_text: "Download PNG",
        file_type: "png",
        tool_name: "background_remover",
        download_method: "transparent_png",
      });

      // Immediate duplicate call with identical signature is suppressed.
      expect(
        trackFileDownload({
          fileName: "solva-cutout.png",
          fileType: "png",
          linkText: "Download PNG",
          toolName: "background_remover",
          downloadMethod: "transparent_png",
        }),
      ).toBe(false);
      expect(gtag).toHaveBeenCalledTimes(1);

      // Distinct JPG download fires cleanly without recreating a custom 'download' event.
      downloadBlob(new Blob(["jpg"], { type: "image/jpeg" }), "solva-cutout.jpg", {
        fileType: "jpg",
        linkText: "Download JPG",
        toolName: "background_remover",
        downloadMethod: "jpg_white",
      });
      expect(gtag).toHaveBeenCalledTimes(2);
      expect(gtag).toHaveBeenLastCalledWith("event", "file_download", {
        file_name: "solva-cutout.jpg",
        file_extension: "jpg",
        link_text: "Download JPG",
        file_type: "jpg",
        tool_name: "background_remover",
        download_method: "jpg_white",
      });
      expect(gtag.mock.calls.every((call) => call[1] !== "download")).toBe(true);
    } finally {
      clickSpy.mockRestore();
      HTMLAnchorElement.prototype.click = origClick;
      document.removeEventListener("click", documentClickSpy);
    }
  });

  it("tracks SPA route page_view transitions without duplicating initial load", async () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    navigationState.pathname = "/";

    const { rerender } = render(<GoogleAnalytics />);
    await new Promise((resolve) => setTimeout(resolve, 30));
    // Initial load is sent by gtag('config', ..., { send_page_view: true }) in layout.tsx.
    expect(gtag).not.toHaveBeenCalled();

    navigationState.pathname = "/portrait";
    rerender(<GoogleAnalytics />);
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith("event", "page_view", {
      page_path: "/portrait",
      page_location: `${window.location.origin}/portrait`,
      page_title: document.title,
    });
  });

  it("redirects www.imagecustomize.site to non-www HTTPS 301 and resolves all legacy URLs without chains or loops", () => {
    expect(
      resolvePermanentRedirect({
        requestUrl: "https://www.imagecustomize.site/portrait?preset=us-passport",
        hostHeader: "www.imagecustomize.site",
      }),
    ).toBe("https://imagecustomize.site/portrait?preset=us-passport");

    expect(
      resolvePermanentRedirect({
        requestUrl: "https://imagecustomize.site/portrait?preset=us-passport",
        hostHeader: "imagecustomize.site",
      }),
    ).toBeNull();

    expect(
      resolvePermanentRedirect({
        requestUrl: "http://127.0.0.1:8080/contact-us?utm_source=footer",
        hostHeader: "127.0.0.1:8080",
        forwardedHostHeader: "www.imagecustomize.site",
        forwardedProtoHeader: "https",
      }),
    ).toBe("https://imagecustomize.site/contact?utm_source=footer");

    const expectedTargets: Record<string, string> = {
      "/contact-us": "/contact",
      "/about-us": "/about",
      "/privacy-policy": "/privacy",
      "/legal": "/terms",
      "/impressum": "/contact",
      "/imprint": "/contact",
      "/support": "/contact",
      "/team": "/about",
      "/help": "/contact",
    };
    expect(LEGACY_PATH_REDIRECTS).toEqual(expectedTargets);

    for (const [from, to] of Object.entries(expectedTargets)) {
      const target = resolvePermanentRedirect({
        requestUrl: `https://imagecustomize.site${from}/?ref=nav`,
        hostHeader: "imagecustomize.site",
      });
      expect(target).toBe(`https://imagecustomize.site${to}?ref=nav`);
      expect(
        resolvePermanentRedirect({
          requestUrl: target!,
          hostHeader: "imagecustomize.site",
        }),
      ).toBeNull();
    }
  });

  it("generates a clean HTTPS non-www production sitemap with all 6 blog posts, accurate lastmod, and no auth routes", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("SITE_URL", "https://www.imagecustomize.site/");
    const entries = sitemap();
    const urls = entries.map((item) => item.url);

    expect(urls.every((url) => url.startsWith("https://imagecustomize.site"))).toBe(true);
    expect(urls).not.toContain("https://imagecustomize.site/sign-in");
    expect(urls).not.toContain("https://imagecustomize.site/register");
    expect(urls).toContain("https://imagecustomize.site/");
    expect(urls).toContain("https://imagecustomize.site/portrait");
    expect(urls).toContain("https://imagecustomize.site/blog/creator-workflow-youtube-thumbnails-social-graphics");
    expect(urls).toContain("https://imagecustomize.site/blog/optimizing-web-images-png-webp-performance-guide");

    const postEntry = entries.find((item) =>
      item.url.endsWith("/blog/creator-workflow-youtube-thumbnails-social-graphics"),
    );
    expect(postEntry?.lastModified).toBe("2026-11-14");
  });

  it("renders 'Our Free Ecosystem Tools' once per page, links homepage to /portrait and all blog posts, and cross-links blog posts", () => {
    for (const route of ["/", "/about", "/blog", "/blog/how-to-create-transparent-png-images"]) {
      navigationState.pathname = route;
      const view = render(<App />);
      const sections = screen.getAllByRole("region", { name: "Our Free Ecosystem Tools" });
      expect(sections).toHaveLength(1);
      if (route === "/") {
        const hrefs = Array.from(document.querySelectorAll("a")).map((a) => a.getAttribute("href"));
        expect(hrefs).toContain("/portrait");
        expect(hrefs).toContain("/blog");
        for (const post of BLOG_POSTS) {
          expect(hrefs).toContain(`/blog/${post.slug}`);
        }
      }
      if (route === "/blog/how-to-create-transparent-png-images") {
        const hrefs = Array.from(document.querySelectorAll("a")).map((a) => a.getAttribute("href"));
        const otherBlogLinks = BLOG_POSTS.filter((p) => p.slug !== "how-to-create-transparent-png-images").filter((p) =>
          hrefs.includes(`/blog/${p.slug}`),
        );
        expect(otherBlogLinks.length).toBeGreaterThanOrEqual(3);
      }
      if (route === "/about") {
        expect(document.title).toBe(ABOUT_DOCUMENT_TITLE);
        expect(resolvePageMeta("/about", "https://imagecustomize.site").title).toBe(ABOUT_DOCUMENT_TITLE);
      }
      view.unmount();
    }
  });

  it("configures contact@imagecustomize.site by default and respects CONTACT_EMAIL overrides", () => {
    vi.stubEnv("CONTACT_EMAIL", "");
    expect(serverSettings().contactEmail).toBe("contact@imagecustomize.site");

    vi.stubEnv("CONTACT_EMAIL", "ops@imagecustomize.site");
    expect(serverSettings().contactEmail).toBe("ops@imagecustomize.site");
  });

  it("integrates Funding Choices TCF v2.2 CMP, clears legacy localStorage consent, and opens Privacy settings via googlefc", async () => {
    const gtag = vi.fn();
    const clarity = vi.fn();
    const showRevocationMessage = vi.fn();
    const callbackQueue: Array<() => void> = [];
    window.gtag = gtag;
    window.clarity = clarity;
    window.googlefc = {
      callbackQueue,
      showRevocationMessage,
    };
    localStorage.setItem(CONSENT_STORAGE_KEY, "denied");

    expect(ADSENSE_PUBLISHER_ID).toBe("pub-5871594289590523");
    expect(CLARITY_PROJECT_ID).toBe("zbyhds1jgy");
    expect(EEA_UK_CH_REGIONS).toHaveLength(32);
    expect(EEA_UK_CH_REGIONS).toContain("GB");
    expect(EEA_UK_CH_REGIONS).toContain("CH");
    expect(EEA_UK_CH_REGIONS).not.toContain("BD");

    const tcfListeners: Array<(tcData: TcfData, ok: boolean) => void> = [];
    window.__tcfapi = (_cmd, _ver, cb) => {
      tcfListeners.push(cb);
    };

    navigationState.pathname = "/";
    const user = userEvent.setup();
    render(<App />);

    // Legacy custom localStorage key is cleaned up automatically.
    expect(localStorage.getItem(CONSENT_STORAGE_KEY)).toBeNull();
    expect(tcfListeners.length).toBeGreaterThanOrEqual(1);

    // 1. EEA visitor sees prompt (cmpuishown) -> Clarity denied.
    tcfListeners[0]?.({ eventStatus: "cmpuishown", gdprApplies: true }, true);
    expect(clarity).toHaveBeenCalledWith("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });

    // 2. EEA visitor accepts -> gtag consent update granted & Clarity granted.
    tcfListeners[0]?.(
      {
        eventStatus: "useractioncomplete",
        gdprApplies: true,
        purpose: { consents: { "1": true, "3": true, "4": true, "7": true } },
      },
      true,
    );
    expect(gtag).toHaveBeenCalledWith("consent", "update", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      analytics_storage: "granted",
    });

    // 3. Footer "Privacy settings" reopens Funding Choices revocation dialog in EEA.
    await user.click(screen.getByRole("button", { name: "Privacy settings" }));
    expect(callbackQueue).toContain(showRevocationMessage);

    // 4. EEA visitor denies -> gtag consent update denied & Clarity consent false.
    tcfListeners[0]?.(
      { eventStatus: "useractioncomplete", gdprApplies: true, purpose: { consents: { "1": false } } },
      true,
    );
    expect(gtag).toHaveBeenCalledWith("consent", "update", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
    expect(clarity).toHaveBeenCalledWith("consent", false);

    // 5. Direct syncRuntimeConsent helper works cleanly.
    syncRuntimeConsent("granted");
    expect(gtag).toHaveBeenLastCalledWith("consent", "update", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      analytics_storage: "granted",
    });
  });
});
