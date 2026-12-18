import Link from "next/link";

import { FaqSection } from "../../src/components/home/FaqSection";
import { SOLVA_VS_REMOVEBG_FAQ_ITEMS } from "../../src/data/solvaVsRemovebgFaq";
import { JsonLd } from "../../src/seo/JsonLd";
import { metadataFor } from "../../src/seo/next-metadata";

export const metadata = metadataFor("/solva-vs-removebg");

const COMPARISON_ROWS: Array<{ feature: string; solva: string; removeBg: string }> = [
  {
    feature: "Price",
    solva: "Free",
    removeBg: "Free tier + paid credits/subscription",
  },
  {
    feature: "Free download",
    solva: "Full-resolution transparent PNG",
    removeBg: "Free preview-size download; paid credits/subscription for full size",
  },
  {
    feature: "Watermark",
    solva: "No watermark",
    removeBg: "No watermark",
  },
  {
    feature: "Account required",
    solva: "No (optional)",
    removeBg: "Account required for full features",
  },
  {
    feature: "Supported formats",
    solva: "PNG, JPG, WebP up to 10 MB",
    removeBg: "Standard web image formats (PNG, JPG)",
  },
  {
    feature: "Output",
    solva: "Transparent PNG (plus JPG/WebP in editor)",
    removeBg: "Transparent PNG",
  },
  {
    feature: "Background editor",
    solva: "Built-in solid color, photo & crop editor",
    removeBg: "Built-in background editor",
  },
  {
    feature: "Portrait & passport sizes",
    solva: "Dedicated Portrait & Passport studio with official sizes & print sheets",
    removeBg: "No dedicated passport photo studio",
  },
  {
    feature: "Image storage",
    solva: "Processed in memory, not stored",
    removeBg: "Processed on remove.bg servers",
  },
  {
    feature: "Install needed",
    solva: "No — browser-based",
    removeBg: "No — browser-based",
  },
];

export default function SolvaVsRemoveBgPage() {
  return (
    <>
      <JsonLd path="/solva-vs-removebg" />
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
              Solva vs remove.bg
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">Solva vs remove.bg</h1>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
            Both Solva and remove.bg remove image backgrounds automatically with AI in your browser. The key difference
            is access to full downloads: remove.bg&apos;s free plan limits download resolution and requires paid
            credits/subscription for full-size files, while Solva is completely free with no account and no watermark.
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
                    remove.bg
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
                    <td className="px-4 py-3.5 text-muted">{row.removeBg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section
            aria-labelledby="choose-solva-heading"
            className="rounded-3xl border border-line bg-white p-6"
          >
            <h2 id="choose-solva-heading" className="text-xl font-semibold tracking-tight text-ink">
              When to choose Solva
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-6 text-muted">
              <li>You want a free full transparent PNG download without paying for credits.</li>
              <li>You prefer not to create an account, sign in, or add a credit card.</li>
              <li>Privacy matters: uploads are processed in memory and are not stored on our servers.</li>
              <li>
                You need official passport, visa, or LinkedIn headshot sizes in the{" "}
                <Link href="/portrait" className="font-medium text-brand underline underline-offset-2">
                  Portrait &amp; Passport studio
                </Link>
                .
              </li>
              <li>You want fast, one-off background removal and solid-color edits directly in your browser.</li>
            </ul>
          </section>

          <section
            aria-labelledby="choose-removebg-heading"
            className="rounded-3xl border border-line bg-white p-6"
          >
            <h2 id="choose-removebg-heading" className="text-xl font-semibold tracking-tight text-ink">
              When remove.bg may fit better
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-6 text-muted">
              <li>You want an established commercial brand with paid support plans.</li>
              <li>Your team relies on paid API access or third-party plugin integrations.</li>
              <li>You run large-scale bulk processing workflows for commercial teams on paid credits/subscription.</li>
            </ul>
          </section>
        </div>

        <section className="mt-10 rounded-3xl border border-brand/30 bg-brand/5 p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Try Solva Free in Your Browser</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Upload a PNG, JPG, or WebP image up to 10 MB and download a clean transparent PNG in seconds — no account
            and no watermark.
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
            Want cleaner edges around hair and glass? Read our step-by-step guide:{" "}
            <Link
              href="/blog/how-to-create-transparent-png-images"
              className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
            >
              How to Create Transparent PNG Images
            </Link>
            .
          </p>
        </section>
      </article>

      <FaqSection items={SOLVA_VS_REMOVEBG_FAQ_ITEMS} />
    </>
  );
}
