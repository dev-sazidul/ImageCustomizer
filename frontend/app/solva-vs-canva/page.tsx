import Link from "next/link";

import { FaqSection } from "../../src/components/home/FaqSection";
import { SOLVA_VS_CANVA_FAQ_ITEMS } from "../../src/data/solvaVsCanvaFaq";
import { JsonLd } from "../../src/seo/JsonLd";
import { metadataFor } from "../../src/seo/next-metadata";

export const metadata = metadataFor("/solva-vs-canva");

const COMPARISON_ROWS: Array<{ feature: string; solva: string; canva: string }> = [
  {
    feature: "Price",
    solva: "Free",
    canva: "Free plan for design; Canva Pro subscription for Background Remover",
  },
  {
    feature: "Background remover free or paid",
    solva: "Free",
    canva: "Paid (requires Canva Pro subscription)",
  },
  {
    feature: "Account required",
    solva: "No (optional)",
    canva: "Yes (Canva account required)",
  },
  {
    feature: "Watermark",
    solva: "No watermark",
    canva: "No watermark on Pro exports",
  },
  {
    feature: "Supported formats",
    solva: "PNG, JPG, WebP up to 10 MB",
    canva: "Standard image formats inside Canva designs",
  },
  {
    feature: "Output",
    solva: "Transparent PNG (plus JPG/WebP in editor)",
    canva: "Transparent PNG (Canva Pro)",
  },
  {
    feature: "Full design editor",
    solva: "Focused cutout & background editor",
    canva: "Yes — full graphic design suite",
  },
  {
    feature: "Templates",
    solva: "Natural photo backgrounds & portrait/passport presets",
    canva: "Large design and social media template library",
  },
  {
    feature: "Portrait & passport sizes",
    solva: "Dedicated Portrait & Passport studio with official sizes & print sheets",
    canva: "Manual canvas sizing or general templates",
  },
  {
    feature: "Image storage",
    solva: "Processed in memory, not stored",
    canva: "Uploads saved in your Canva account library",
  },
  {
    feature: "Install needed",
    solva: "No — browser-based",
    canva: "No — browser-based",
  },
];

export default function SolvaVsCanvaPage() {
  return (
    <>
      <JsonLd path="/solva-vs-canva" />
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
              Solva vs Canva Background Remover
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            Solva vs Canva Background Remover
          </h1>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
            Canva&apos;s Background Remover is a paid Canva Pro feature built inside a full graphic design editor and
            requires a Canva account. Solva is a free, single-purpose AI background remover with no account and no
            watermark — best when you just need the background removed fast as a clean transparent PNG.
          </p>
        </header>

        <section aria-labelledby="comparison-table-heading" className="mt-10">
          <h2 id="comparison-table-heading" className="text-2xl font-semibold tracking-tight text-ink">
            Feature-by-Feature Comparison
          </h2>
          <div className="mt-5 overflow-x-auto rounded-3xl border border-line bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-paper text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Feature
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold text-brand">
                    Solva
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Canva
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/70">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="align-top hover:bg-paper/40">
                    <th scope="row" className="px-4 py-3.5 font-semibold text-ink">
                      {row.feature}
                    </th>
                    <td className="px-4 py-3.5 text-ink/90">{row.solva}</td>
                    <td className="px-4 py-3.5 text-muted">{row.canva}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section aria-labelledby="choose-solva-heading" className="rounded-3xl border border-line bg-white p-6">
            <h2 id="choose-solva-heading" className="text-xl font-semibold tracking-tight text-ink">
              When to choose Solva
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-6 text-muted">
              <li>You want free background removal without upgrading to a paid Canva Pro subscription.</li>
              <li>You want to skip account creation and get a one-click transparent PNG immediately.</li>
              <li>Privacy matters: uploads are processed in memory and are not stored on our servers.</li>
              <li>
                You need official passport, visa, or profile sizes in the{" "}
                <Link href="/portrait" className="font-medium text-brand underline underline-offset-2">
                  Portrait &amp; Passport studio
                </Link>
                .
              </li>
              <li>You want a clean cutout ready to drop into any editor, store listing, or thumbnail workflow.</li>
            </ul>
          </section>

          <section aria-labelledby="choose-canva-heading" className="rounded-3xl border border-line bg-white p-6">
            <h2 id="choose-canva-heading" className="text-xl font-semibold tracking-tight text-ink">
              When Canva may fit better
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-6 text-muted">
              <li>You need a full multi-page design editor for presentations, flyers, and social posts.</li>
              <li>You rely on a large library of ready-made design templates and stock assets.</li>
              <li>Your organization uses shared Brand Kits and real-time team collaboration features.</li>
            </ul>
          </section>
        </div>

        <section className="mt-10 rounded-3xl border border-brand/30 bg-brand/5 p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Remove Your Background Free — No Pro Plan Needed</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Upload a PNG, JPG, or WebP photo up to 10 MB and download a crisp transparent PNG in seconds with no
            account and no watermark.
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
            Related comparisons and guides:{" "}
            <Link
              href="/solva-vs-removebg"
              className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
            >
              Solva vs remove.bg
            </Link>{" "}
            and{" "}
            <Link
              href="/blog/creator-workflow-youtube-thumbnails-social-graphics"
              className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
            >
              Creator Workflow: YouTube Thumbnails &amp; Social Graphics
            </Link>
            .
          </p>
        </section>
      </article>

      <FaqSection items={SOLVA_VS_CANVA_FAQ_ITEMS} />
    </>
  );
}
