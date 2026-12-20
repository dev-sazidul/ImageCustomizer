import {
  BEST_FREE_REMOVER_FAQ_ITEMS,
  BEST_FREE_REMOVER_TOOLS,
} from "../data/bestFreeBackgroundRemoverFaq";
import { BLOG_POSTS } from "../data/blogPosts";
import { HOME_FAQ_ITEMS } from "../data/homeFaq";
import { HOME_HOW_TO, PORTRAIT_HOW_TO, type HowToGuide } from "../data/howToSteps";
import { PORTRAIT_FAQ_ITEMS } from "../data/portraitFaq";
import { SOLVA_IN_NUMBERS_FAQ_ITEMS } from "../data/solvaInNumbersFaq";
import { SOLVA_VS_ADOBE_EXPRESS_FAQ_ITEMS } from "../data/solvaVsAdobeExpressFaq";
import { SOLVA_VS_CANVA_FAQ_ITEMS } from "../data/solvaVsCanvaFaq";
import { SOLVA_VS_REMOVEBG_FAQ_ITEMS } from "../data/solvaVsRemovebgFaq";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  canonical: string;
  robots: string;
  status: number;
  jsonLd: Record<string, unknown>[];
};

type RouteSeo = {
  pageTitle: string;
  documentTitle?: string;
  description: string;
  index: boolean;
  sitemap?: boolean;
  lastModified?: string;
};

const SITE = "Solva";
const CORE_LAST_MODIFIED = "2026-12-08";

export const HOME_DOCUMENT_TITLE = "Free Background Remover — Remove Image Background | Solva";
export const ABOUT_DOCUMENT_TITLE = "About Solva — Privacy-First Free Background Remover";
export const SOLVA_VS_REMOVEBG_TITLE = "Solva vs remove.bg — Free Background Remover Comparison";
export const SOLVA_VS_CANVA_TITLE = "Solva vs Canva Background Remover — Free Comparison";
export const SOLVA_VS_ADOBE_EXPRESS_TITLE = "Solva vs Adobe Express Background Remover — Free Comparison";
export const BEST_FREE_REMOVER_TITLE = "Best Free Background Remover Tools Online (2026)";
export const SOLVA_IN_NUMBERS_TITLE = "Solva in Numbers — Free Background Remover Facts";

const LATEST_BLOG_DATE =
  BLOG_POSTS.reduce((latest, post) => (post.publishedAt > latest ? post.publishedAt : latest), "2026-11-10");

const ROUTES: Record<string, RouteSeo> = {
  "/": {
    pageTitle: "Home",
    description:
      "Remove background from images in seconds with Solva's free background remover. Upload PNG, JPG, or WebP to remove image background as a transparent PNG.",
    index: true,
    sitemap: true,
    lastModified: CORE_LAST_MODIFIED,
  },
  "/portrait": {
    pageTitle: "Portrait and passport photos",
    description:
      "Remove photo backgrounds and frame portraits or passport and ID dimensions online. Official sizes stay linked to their source, with custom colors and print sheets.",
    index: true,
    sitemap: true,
    lastModified: CORE_LAST_MODIFIED,
  },
  "/blog": {
    pageTitle: "Blog & Tutorials",
    description:
      "Actionable tutorials and guides on background removal, transparent PNGs, e-commerce product clipping, passport photos, and creator workflows.",
    index: true,
    sitemap: true,
    lastModified: LATEST_BLOG_DATE,
  },
  "/about": {
    pageTitle: "About Solva",
    description:
      "Learn how Solva's free background remover isolates subjects in memory with AI, keeps uploads private without storing files, and delivers crisp transparent PNGs.",
    index: true,
    sitemap: true,
    lastModified: CORE_LAST_MODIFIED,
  },
  "/contact": {
    pageTitle: "Contact",
    description:
      "Contact the Solva and ImageCustomize team at contact@imagecustomize.site for product support, privacy inquiries, or technical feedback.",
    index: true,
    sitemap: true,
    lastModified: CORE_LAST_MODIFIED,
  },
  "/privacy": {
    pageTitle: "Privacy",
    description:
      "Read the Solva Privacy Policy covering in-memory background removal, optional accounts, cookies, Google Analytics, Microsoft Clarity, and Google AdSense.",
    index: true,
    sitemap: true,
    lastModified: CORE_LAST_MODIFIED,
  },
  "/terms": {
    pageTitle: "Terms of Service",
    description:
      "Terms of Service for using Solva's free online image background remover, portrait framing studio, and optional user accounts.",
    index: true,
    sitemap: true,
    lastModified: CORE_LAST_MODIFIED,
  },
  "/copyright": {
    pageTitle: "Copyright & DMCA",
    description:
      "Read Solva's Copyright & DMCA policy covering user upload rights, in-memory processing with no storage or public hosting, takedown reporting, and site ownership.",
    index: true,
    sitemap: true,
    lastModified: "2026-12-20",
  },
  "/sign-in": {
    pageTitle: "Sign in to Solva",
    description: "Sign in to a Solva account. An account is optional. Guests can still remove a background and download it.",
    index: false,
    sitemap: false,
  },
  "/register": {
    pageTitle: "Create a Solva account",
    description: "Create a Solva account. You can remove a background, preview it, and download it without signing in.",
    index: false,
    sitemap: false,
  },
  "/forgot-password": {
    pageTitle: "Forgot password",
    description: "Email a password reset link if an account exists for that address.",
    index: false,
    sitemap: false,
  },
  "/reset-password": {
    pageTitle: "Choose a new password",
    description: "Choose a new password from a one-time reset link.",
    index: false,
    sitemap: false,
  },
  "/profile": {
    pageTitle: "Profile",
    description: "Your Solva profile. An account is optional.",
    index: false,
    sitemap: false,
  },
  "/account": {
    pageTitle: "Account settings",
    description: "Update your name, change your password, or delete your Solva account.",
    index: false,
    sitemap: false,
  },
  "/apps": {
    pageTitle: "Install Solva",
    description: "Install Solva on Android, iPhone, iPad, Windows, and macOS from the browser. No app store file is required.",
    index: true,
    sitemap: true,
    lastModified: CORE_LAST_MODIFIED,
  },
  "/solva-vs-removebg": {
    pageTitle: "Solva vs remove.bg",
    description:
      "remove.bg shut down its standalone site on Dec 1, 2026 and moved into Canva Pro. Compare Solva ($0, no account, no watermark) as a free remove.bg alternative.",
    index: true,
    sitemap: true,
    lastModified: "2026-12-20",
  },
  "/solva-vs-canva": {
    pageTitle: "Solva vs Canva Background Remover",
    description:
      "Solva vs Canva background remover compared: Canva's background remover needs Canva Pro, Solva is free with no account and no watermark. See price, formats, and privacy.",
    index: true,
    sitemap: true,
    lastModified: "2026-12-18",
  },
  "/solva-vs-adobe-express": {
    pageTitle: "Solva vs Adobe Express Background Remover",
    description:
      "Solva vs Adobe Express background remover compared: account, price, watermark, formats, and privacy. Solva is free with no account and no watermark.",
    index: true,
    sitemap: true,
    lastModified: "2026-12-18",
  },
  "/best-free-background-remover": {
    pageTitle: "Best Free Background Remover Tools Online",
    description:
      "The best free background remover tools online compared: Solva, remove.bg, Canva, Adobe Express, and Fotor — price, watermark, account, and privacy.",
    index: true,
    sitemap: true,
    lastModified: "2026-12-18",
  },
  "/solva-in-numbers": {
    pageTitle: "Solva in Numbers",
    description:
      "Solva facts: 100% free, no account, no watermark, PNG/JPG/WebP up to 10 MB, transparent PNG download, uploads processed in memory and not stored.",
    index: true,
    sitemap: true,
    lastModified: "2026-12-18",
  },
};

for (const post of BLOG_POSTS) {
  ROUTES[`/blog/${post.slug}`] = {
    pageTitle: post.title,
    documentTitle: post.seoTitle,
    description: post.description,
    index: true,
    sitemap: true,
    lastModified: post.publishedAt,
  };
}

const CUSTOM_BLOG_TITLES = new Set(
  BLOG_POSTS.map((post) => post.seoTitle).filter((title): title is string => Boolean(title)),
);

export const SITEMAP_PATHS = Object.entries(ROUTES)
  .filter(([, route]) => route.index && route.sitemap !== false)
  .map(([path]) => path);

export function getRouteLastModified(pathname: string): string {
  const path = normalizePath(pathname);
  return ROUTES[path]?.lastModified ?? CORE_LAST_MODIFIED;
}

export function formatDocumentTitle(pageTitle: string): string {
  if (pageTitle === "Home") return HOME_DOCUMENT_TITLE;
  if (pageTitle === "About Solva" || pageTitle === "About") return ABOUT_DOCUMENT_TITLE;
  if (pageTitle === "Solva vs remove.bg") return SOLVA_VS_REMOVEBG_TITLE;
  if (pageTitle === "Solva vs Canva Background Remover") return SOLVA_VS_CANVA_TITLE;
  if (pageTitle === "Solva vs Adobe Express Background Remover") return SOLVA_VS_ADOBE_EXPRESS_TITLE;
  if (pageTitle === "Best Free Background Remover Tools Online") return BEST_FREE_REMOVER_TITLE;
  if (pageTitle === "Solva in Numbers") return SOLVA_IN_NUMBERS_TITLE;
  if (CUSTOM_BLOG_TITLES.has(pageTitle)) return pageTitle;
  return `${pageTitle} — Solva`;
}

function buildHowToJsonLd(guide: HowToGuide): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: guide.name,
    totalTime: guide.totalTime,
    step: guide.steps.map((step) => ({
      "@type": "HowToStep",
      position: step.position,
      name: step.name,
      text: step.text,
    })),
  };
}

function normalizePath(pathname: string): string {
  const path = pathname.split("?")[0]?.split("#")[0] || "/";
  if (path.length > 1 && path.endsWith("/")) return path.replace(/\/+$/, "");
  return path || "/";
}

export function resolvePageMeta(pathname: string, origin: string): PageMeta {
  const path = normalizePath(pathname);
  const route = ROUTES[path];
  const pageTitle = route?.pageTitle ?? "Page not found";
  const description = route?.description ?? "That page is not part of Solva.";
  const index = route?.index ?? false;
  const base = origin.replace(/\/$/, "");
  const canonical = `${base}${path}`;
  const title = route?.documentTitle ?? formatDocumentTitle(pageTitle);
  const pageUrl = canonical;

  const webPage: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: pageUrl,
    isPartOf: {
      "@type": "WebSite",
      name: SITE,
      url: `${base}/`,
    },
  };

  const jsonLd: Record<string, unknown>[] = [webPage];

  if (route) {
    jsonLd.push(
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: "FutureSolutionAI",
        url: `${base}/`,
        logo: `${base}/icons/icon-512.png`,
        email: "contact@imagecustomize.site",
        founder: { "@type": "Person", name: "Md. Sazidul islam" },
        foundingDate: "2026",
        address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
        sameAs: ["https://www.producthunt.com/products/solva-background-remover"],
      },
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "@id": `${base}/#webapp`,
        name: "Solva — Free Background Remover",
        url: `${base}/`,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Any (web browser)",
        browserRequirements: "Requires JavaScript",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        featureList: [
          "AI background removal",
          "Transparent PNG download",
          "Background color editor",
          "Portrait and passport photo sizes",
          "No account required",
          "Uploads processed in memory, not stored",
        ],
        publisher: { "@id": `${base}/#organization` },
      },
    );
  }

  if (path === "/") {
    jsonLd.unshift(
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE,
        url: `${base}/`,
        description: ROUTES["/"]?.description,
      },
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: SITE,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web",
        url: `${base}/`,
        description: ROUTES["/"]?.description,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
    );
    jsonLd.push(
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: HOME_FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      buildHowToJsonLd(HOME_HOW_TO),
    );
  } else if (path === "/portrait") {
    jsonLd.push(
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Solva Portrait & Passport Photo Studio",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web",
        url: pageUrl,
        description,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${base}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: pageTitle,
            item: pageUrl,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: PORTRAIT_FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      buildHowToJsonLd(PORTRAIT_HOW_TO),
    );
  } else if (path === "/solva-vs-removebg") {
    jsonLd.push(
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${base}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: pageTitle,
            item: pageUrl,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: SOLVA_VS_REMOVEBG_FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    );
  } else if (path === "/solva-vs-canva") {
    jsonLd.push(
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${base}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: pageTitle,
            item: pageUrl,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: SOLVA_VS_CANVA_FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    );
  } else if (path === "/solva-vs-adobe-express") {
    jsonLd.push(
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${base}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: pageTitle,
            item: pageUrl,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: SOLVA_VS_ADOBE_EXPRESS_FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    );
  } else if (path === "/best-free-background-remover") {
    jsonLd.push(
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${base}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: pageTitle,
            item: pageUrl,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: BEST_FREE_REMOVER_TITLE,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: BEST_FREE_REMOVER_TOOLS.length,
        itemListElement: BEST_FREE_REMOVER_TOOLS.map((tool) => ({
          "@type": "ListItem",
          position: tool.position,
          name: tool.name,
          url: tool.url,
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: BEST_FREE_REMOVER_FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    );
  } else if (path === "/solva-in-numbers") {
    jsonLd.push(
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${base}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: pageTitle,
            item: pageUrl,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: SOLVA_IN_NUMBERS_FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    );
  } else if (path.startsWith("/blog/")) {
    const post = BLOG_POSTS.find((item) => `/blog/${item.slug}` === path);
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: pageTitle,
      description,
      url: pageUrl,
      ...(post ? { datePublished: post.publishedAt, dateModified: post.publishedAt } : {}),
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      publisher: {
        "@type": "Organization",
        name: "FutureSolutionAI",
        url: "https://futuresolutionai.com",
      },
    });
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${base}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${base}/blog`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: pageTitle,
          item: pageUrl,
        },
      ],
    });
    if (post?.faqs?.length) {
      jsonLd.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      });
    }
  } else if (route) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${base}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: pageTitle,
          item: pageUrl,
        },
      ],
    });
  }

  return {
    title,
    description,
    path,
    canonical,
    robots: index ? "index,follow" : "noindex,nofollow",
    status: route ? 200 : 404,
    jsonLd,
  };
}
