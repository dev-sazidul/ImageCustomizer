import Link from "next/link";

import { FaqSection } from "../../src/components/home/FaqSection";
import { BEST_FREE_REMOVER_FAQ_ITEMS } from "../../src/data/bestFreeBackgroundRemoverFaq";
import { JsonLd } from "../../src/seo/JsonLd";
import { metadataFor } from "../../src/seo/next-metadata";

export const metadata = metadataFor("/best-free-background-remover");

type ToolEntry = {
  id: string;
  rank: number;
  name: string;
  tagline: string;
  summary: string;
  pros: string[];
  cons: string[];
  comparisonHref?: string;
  comparisonLabel?: string;
};

const RANKED_TOOLS: ToolEntry[] = [
  {
    id: "solva",
    rank: 1,
    name: "Solva",
    tagline: "Best overall free background remover with no account and no watermark",
    summary:
      "Solva is a single-purpose, privacy-first AI background remover that runs directly in your browser. You upload a PNG, JPG, or WebP image up to 10 MB and download the full transparent PNG in seconds with no watermark and no sign-up. Uploads are processed strictly in memory and are not stored on disk. It also includes a built-in background color/photo editor and a dedicated Portrait & Passport studio with official document sizes and print sheets.",
    pros: [
      "Completely free full transparent PNG downloads with no watermark",
      "No account, credit card, or app installation required",
      "Uploads processed in memory and not stored on servers",
      "Includes a dedicated Portrait & Passport studio with print sheets",
    ],
    cons: [
      "Processes one image at a time rather than enterprise bulk queues",
      "Not a full multi-page graphic design suite",
    ],
  },
  {
    id: "removebg",
    rank: 2,
    name: "remove.bg",
    tagline: "Standalone site closed Dec 1, 2026 — background removal moved into Canva",
    summary:
      "remove.bg was a widely known standalone AI background remover, but its standalone website and self-service credits closed on December 1, 2026. Its background removal now lives inside Canva, where Canva Background Remover is a paid Canva Pro feature requiring a Canva account. Former remove.bg users looking for a free standalone tool without an account can use Solva instead.",
    pros: [
      "Well-known AI cutout technology now integrated into Canva",
      "Convenient if you already have a Canva Pro subscription",
      "Works alongside Canva's templates and full design editor",
    ],
    cons: [
      "Standalone website and self-service credits shut down on December 1, 2026",
      "Background removal inside Canva requires a paid Canva Pro plan and account",
      "No dedicated free passport photo print-sheet studio",
    ],
    comparisonHref: "/solva-vs-removebg",
    comparisonLabel: "Read full Solva vs remove.bg comparison →",
  },
  {
    id: "adobe-express",
    rank: 3,
    name: "Adobe Express",
    tagline: "Free background remover inside Adobe's account-based design editor",
    summary:
      "Adobe Express includes a free AI background removal tool connected to Adobe's web design suite. It produces transparent PNG cutouts and lets you jump straight into social templates and layouts. However, you must create or sign into an Adobe account to use the tool, and advanced design capabilities require a paid plan. It is a convenient fit if you already work inside Adobe Creative Cloud.",
    pros: [
      "Free background removal tier with no watermark",
      "Direct transition into Adobe Express templates and brand assets",
      "Familiar ecosystem for existing Adobe users",
    ],
    cons: [
      "Requires an Adobe account to remove and download images",
      "Heavier design workspace when you only need a single quick cutout",
      "Premium design features require a paid subscription",
    ],
    comparisonHref: "/solva-vs-adobe-express",
    comparisonLabel: "Read full Solva vs Adobe Express comparison →",
  },
  {
    id: "canva",
    rank: 4,
    name: "Canva",
    tagline: "Full graphic design platform with background removal gated behind Canva Pro",
    summary:
      "Canva is one of the most popular browser-based graphic design tools for social graphics, presentations, and marketing templates. Its built-in Background Remover works smoothly inside the design canvas, letting you combine cutouts with text, graphics, and brand kits immediately. The major catch is that Background Remover is a Canva Pro feature, so it requires a paid subscription as well as a Canva account. If you only need background removal, paying for a full design suite is unnecessary.",
    pros: [
      "Massive library of templates, fonts, and stock design elements",
      "Seamless editing once you are already paying for Canva Pro",
      "Strong team collaboration and Brand Kit tools",
    ],
    cons: [
      "Background Remover is not free — requires a paid Canva Pro subscription",
      "Account sign-in required and uploads are stored in your account library",
      "Slower workflow for a quick one-off transparent PNG",
    ],
    comparisonHref: "/solva-vs-canva",
    comparisonLabel: "Read full Solva vs Canva comparison →",
  },
  {
    id: "fotor",
    rank: 5,
    name: "Fotor",
    tagline: "Online photo editor with a limited free tier and paid upgrades",
    summary:
      "Fotor is a browser-based online photo editor offering retouching, collage tools, and an AI background remover. A free tier exists so users can try basic edits online, while full resolution, ad-free workflows, and advanced features require a paid upgrade. Because it is built as a general photo suite, it includes more menus and prompts than a focused single-purpose remover. It can be useful if you also want general photo filters in the same interface.",
    pros: [
      "Browser-based photo editor with extra retouching and filter tools",
      "Free tier lets you test basic functionality online",
      "Works without installing desktop software",
    ],
    cons: [
      "Free tier has limits; full features require a paid plan",
      "More cluttered workflow than a dedicated free background remover",
      "Account prompts for full access",
    ],
  },
];

const SUMMARY_ROWS = [
  {
    tool: "Solva",
    freeFull: "Yes (free transparent PNG)",
    watermark: "No",
    account: "No (optional)",
    privacy: "Processed in memory, not stored",
  },
  {
    tool: "remove.bg",
    freeFull: "Standalone site closed Dec 1, 2026 (moved to Canva Pro)",
    watermark: "None on Canva Pro exports",
    account: "Yes (Canva account required)",
    privacy: "Uploads saved in Canva account library",
  },
  {
    tool: "Adobe Express",
    freeFull: "Free tier available",
    watermark: "No",
    account: "Yes (Adobe account required)",
    privacy: "Account-based Adobe workspace",
  },
  {
    tool: "Canva",
    freeFull: "No (requires paid Canva Pro)",
    watermark: "No (Pro exports)",
    account: "Yes (Canva account required)",
    privacy: "Saved in your Canva uploads library",
  },
  {
    tool: "Fotor",
    freeFull: "Limited free tier; full features paid",
    watermark: "Varies by free/paid tier",
    account: "Required for full features",
    privacy: "Processed on Fotor servers",
  },
];

export default function BestFreeBackgroundRemoverPage() {
  return (
    <>
      <JsonLd path="/best-free-background-remover" />
      <article className="mx-auto w-full max-w-4xl px-5 py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs text-muted">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-ink" aria-current="page">
              Best Free Background Remover Tools Online
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            Best Free Background Remover Tools Online
          </h1>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
            <strong>Solva</strong> is the best fully free online background remover if you want a clean transparent PNG
            with no account, no watermark, and no stored uploads. Other popular tools either restrict free downloads to
            low-resolution previews, lock background removal behind a paid subscription, or require an account before
            you can export.
          </p>
        </header>

        <section aria-labelledby="ranked-list-heading" className="mt-10 space-y-6">
          <h2 id="ranked-list-heading" className="text-2xl font-semibold tracking-tight text-ink">
            Top 5 Background Remover Tools Compared
          </h2>
          <ol className="space-y-6">
            {RANKED_TOOLS.map((tool) => (
              <li
                key={tool.id}
                id={tool.id}
                className="scroll-mt-24 rounded-3xl border border-line bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold text-ink">
                    {tool.rank}. {tool.name}
                  </h3>
                  <span className="text-xs font-semibold text-brand">{tool.tagline}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{tool.summary}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-paper/70 p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-brand">Pros</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-ink/85">
                      {tool.pros.map((pro) => (
                        <li key={pro}>{pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-paper/70 p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Cons</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-muted">
                      {tool.cons.map((con) => (
                        <li key={con}>{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                {tool.comparisonHref && tool.comparisonLabel ? (
                  <p className="mt-4 text-xs font-semibold">
                    <Link href={tool.comparisonHref} className="text-brand hover:text-brand-dark">
                      {tool.comparisonLabel}
                    </Link>
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="summary-table-heading" className="mt-12">
          <h2 id="summary-table-heading" className="text-2xl font-semibold tracking-tight text-ink">
            Quick Summary Comparison
          </h2>
          <div className="mt-5 overflow-x-auto rounded-3xl border border-line bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-paper text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Tool
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Free full download
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Watermark
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Account
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Privacy note
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/70">
                {SUMMARY_ROWS.map((row) => (
                  <tr key={row.tool} className="align-top hover:bg-paper/40">
                    <th scope="row" className="px-4 py-3.5 font-semibold text-ink">
                      {row.tool}
                    </th>
                    <td className="px-4 py-3.5 text-ink/90">{row.freeFull}</td>
                    <td className="px-4 py-3.5 text-muted">{row.watermark}</td>
                    <td className="px-4 py-3.5 text-muted">{row.account}</td>
                    <td className="px-4 py-3.5 text-muted">{row.privacy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-brand/30 bg-brand/5 p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Start Removing Backgrounds Free with Solva</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Upload a PNG, JPG, or WebP photo up to 10 MB and download a transparent PNG in seconds — no account, no
            watermark, and no stored files.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="https://imagecustomize.site/"
              className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Remove background free with Solva
            </a>
            <Link
              href="/portrait"
              className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-brand/40"
            >
              Try Portrait &amp; Passport Studio
            </Link>
          </div>
          <p className="mt-4 text-xs leading-5 text-muted">
            Head-to-head comparisons:{" "}
            <Link href="/solva-vs-removebg" className="font-medium text-brand underline underline-offset-2">
              Solva vs remove.bg
            </Link>
            ,{" "}
            <Link href="/solva-vs-canva" className="font-medium text-brand underline underline-offset-2">
              Solva vs Canva
            </Link>
            , and{" "}
            <Link href="/solva-vs-adobe-express" className="font-medium text-brand underline underline-offset-2">
              Solva vs Adobe Express
            </Link>
            .
          </p>
        </section>
      </article>

      <FaqSection items={BEST_FREE_REMOVER_FAQ_ITEMS} />
    </>
  );
}
