import { BLOG_POSTS } from "../data/blogPosts";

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
  description: string;
  index: boolean;
  sitemap?: boolean;
  lastModified?: string;
};

const SITE = "Solva";
const CORE_LAST_MODIFIED = "2026-12-08";

export const HOME_DOCUMENT_TITLE = "Free Background Remover — Remove Image Background | Solva";
export const ABOUT_DOCUMENT_TITLE = "About Solva — Privacy-First Free Background Remover";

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
};

for (const post of BLOG_POSTS) {
  ROUTES[`/blog/${post.slug}`] = {
    pageTitle: post.title,
    description: post.description,
    index: true,
    sitemap: true,
    lastModified: post.publishedAt,
  };
}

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
  return `${pageTitle} — Solva`;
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
  const title = formatDocumentTitle(pageTitle);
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
