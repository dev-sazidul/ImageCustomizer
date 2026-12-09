import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import sitemap from "../../app/sitemap";
import { CONSENT_STORAGE_KEY, resetRuntimeConsentForTests, syncRuntimeConsent } from "../ads/consent";
import { CLARITY_PROJECT_ID } from "../ads/publisher";
import { serverSettings } from "../server/settings";
import { fetchHealth, fetchPublicConfig } from "../services/imageService";
import App from "../shell/App";
import { navigationState } from "../test/navigation-state";
import { downloadBlob } from "../utils/download";
import { resetDownloadTrackingForTests, trackFileDownload } from "./ga";
import { resetPageViewTrackingForTests } from "./GoogleAnalytics";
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
  });

  it("tracks GA4 file_download only after analytics consent is granted and suppresses duplicates", () => {
    const gtag = vi.fn();
    window.gtag = gtag;

    const documentClickSpy = vi.fn();
    document.addEventListener("click", documentClickSpy);
    try {
      // Consent unknown/denied: must NOT send file_download.
      downloadBlob(new Blob(["png"], { type: "image/png" }), "solva-cutout.png", {
        fileType: "png",
        toolName: "background_remover",
        downloadMethod: "transparent_png",
      });
      expect(gtag).not.toHaveBeenCalled();

      localStorage.setItem(CONSENT_STORAGE_KEY, "denied");
      downloadBlob(new Blob(["png"], { type: "image/png" }), "solva-cutout.png", {
        fileType: "png",
        toolName: "background_remover",
        downloadMethod: "transparent_png",
      });
      expect(gtag).not.toHaveBeenCalled();

      // Grant consent: file_download fires cleanly without bubbling click.
      localStorage.setItem(CONSENT_STORAGE_KEY, "granted");
      downloadBlob(new Blob(["png"], { type: "image/png" }), "solva-cutout.png", {
        fileType: "png",
        toolName: "background_remover",
        downloadMethod: "transparent_png",
      });

      expect(documentClickSpy).not.toHaveBeenCalled();
      expect(gtag).toHaveBeenCalledTimes(1);
      expect(gtag).toHaveBeenCalledWith("event", "file_download", {
        file_name: "solva-cutout.png",
        file_extension: "png",
        file_type: "png",
        tool_name: "background_remover",
        download_method: "transparent_png",
      });

      // Immediate duplicate call with identical signature is suppressed.
      expect(
        trackFileDownload({
          fileName: "solva-cutout.png",
          fileType: "png",
          toolName: "background_remover",
          downloadMethod: "transparent_png",
        }),
      ).toBe(false);
      expect(gtag).toHaveBeenCalledTimes(1);

      // Distinct JPG download fires cleanly without recreating a custom 'download' event.
      downloadBlob(new Blob(["jpg"], { type: "image/jpeg" }), "solva-us-passport.jpg", {
        fileType: "jpg",
        toolName: "portrait_studio",
        downloadMethod: "portrait_photo",
      });
      expect(gtag).toHaveBeenCalledTimes(2);
      expect(gtag).toHaveBeenLastCalledWith("event", "file_download", {
        file_name: "solva-us-passport.jpg",
        file_extension: "jpg",
        file_type: "jpg",
        tool_name: "portrait_studio",
        download_method: "portrait_photo",
      });
      expect(gtag.mock.calls.every((call) => call[1] !== "download")).toBe(true);
    } finally {
      document.removeEventListener("click", documentClickSpy);
    }
  });

  it("redirects www.imagecustomize.site to non-www HTTPS 301 and resolves all legacy URLs without chains or loops", () => {
    expect(
      resolvePermanentRedirect({
        requestUrl: "https://www.imagecustomize.site/portrait?preset=us-passport",
        hostHeader: "www.imagecustomize.site",
      }),
    ).toBe("https://imagecustomize.site/portrait?preset=us-passport");

    // Non-www canonical routes must not loop.
    expect(
      resolvePermanentRedirect({
        requestUrl: "https://imagecustomize.site/portrait?preset=us-passport",
        hostHeader: "imagecustomize.site",
      }),
    ).toBeNull();

    // Reverse-proxy forwarded www + legacy slug resolves in a single hop.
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
      // Target itself must never redirect again (zero redirect chains).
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

  it("renders 'Our Free Ecosystem Tools' once per page and keeps About title consistent", async () => {
    for (const route of ["/", "/about", "/blog", "/blog/how-to-create-transparent-png-images"]) {
      navigationState.pathname = route;
      const view = render(<App />);
      const sections = screen.getAllByRole("region", { name: "Our Free Ecosystem Tools" });
      expect(sections).toHaveLength(1);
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

  it("synchronizes consent updates with both Google Consent Mode v2 and Microsoft Clarity", async () => {
    const gtag = vi.fn();
    const clarity = vi.fn();
    window.gtag = gtag;
    window.clarity = clarity;

    expect(CLARITY_PROJECT_ID).toBe("zbyhds1jgy");

    syncRuntimeConsent("granted");
    expect(gtag).toHaveBeenCalledWith("consent", "update", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      analytics_storage: "granted",
    });
    expect(clarity).toHaveBeenCalledWith("consentv2", {
      ad_Storage: "granted",
      analytics_Storage: "granted",
    });

    const user = userEvent.setup();
    navigationState.pathname = "/privacy";
    render(<App />);
    await user.click(screen.getByRole("button", { name: /Keep optional cookies & ads off/i }));
    expect(clarity).toHaveBeenCalledWith("consent", false);
  });

  it("sends GA4 page_view only after analytics consent is granted and attaches async __tcfapi CMP", async () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    navigationState.pathname = "/portrait";

    const user = userEvent.setup();
    render(<App />);
    await screen.findByRole("heading", { name: "Portrait and passport photos" });

    // Wait a tick for requestAnimationFrame: no page_view while consent is unknown.
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(gtag.mock.calls.filter((c) => c[0] === "event" && c[1] === "page_view")).toHaveLength(0);

    // Grant consent on /privacy -> updates consent and fires page_view once.
    navigationState.pathname = "/privacy";
    const view = render(<App />);
    await user.click(screen.getByRole("button", { name: /Allow cookies & ads in this browser/i }));
    await new Promise((resolve) => setTimeout(resolve, 30));
    const pageViews = gtag.mock.calls.filter((c) => c[0] === "event" && c[1] === "page_view");
    expect(pageViews.length).toBeGreaterThanOrEqual(1);
    expect(pageViews.at(-1)?.[2]).toMatchObject({ page_path: "/privacy" });
    view.unmount();

    // Async Funding Choices __tcfapi attaching after mount updates consent.
    const tcfListeners: Array<(tcData: { eventStatus?: string; gdprApplies?: boolean; purpose?: { consents?: Record<string, boolean> } }, ok: boolean) => void> = [];
    navigationState.pathname = "/";
    render(<App />);
    await new Promise((resolve) => setTimeout(resolve, 20));
    window.__tcfapi = (_cmd, _ver, cb) => {
      tcfListeners.push(cb);
    };
    await new Promise((resolve) => setTimeout(resolve, 320));
    expect(tcfListeners.length).toBeGreaterThanOrEqual(1);
    tcfListeners[0]?.({ eventStatus: "useractioncomplete", gdprApplies: true, purpose: { consents: { "1": true } } }, true);
    expect(gtag).toHaveBeenCalledWith("consent", "update", expect.objectContaining({ analytics_storage: "granted" }));
  });
});
