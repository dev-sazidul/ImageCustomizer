import Link from "next/link";

import { FaqSection } from "../../src/components/home/FaqSection";
import { SOLVA_VS_ADOBE_EXPRESS_FAQ_ITEMS } from "../../src/data/solvaVsAdobeExpressFaq";
import { JsonLd } from "../../src/seo/JsonLd";
import { metadataFor } from "../../src/seo/next-metadata";

export const metadata = metadataFor("/solva-vs-adobe-express");

const COMPARISON_ROWS: Array<{ feature: string; solva: string; adobe: string }> = [
  {
    feature: "Price",
    solva: "Free",
    adobe: "Free tier available; premium features require a paid plan",
  },
  {
    feature: "Account required",
    solva: "No (optional)",
    adobe: "Yes (Adobe account required)",
  },
  {
    feature: "Watermark",
    solva: "No watermark",
    adobe: "No watermark",
  },
  {
    feature: "Formats",
    solva: "PNG, JPG, WebP up to 10 MB",
    adobe: "Standard image formats supported in Adobe Express",
  },
  {
    feature: "Output transparent PNG",
    solva: "Yes (plus JPG/WebP in editor)",
    adobe: "Yes",
  },
  {
    feature: "Full design editor & templates",
    solva: "Focused cutout & background editor",
    adobe: "Yes — part of Adobe Express design suite with templates",
  },
  {
    feature: "Portrait & passport sizes",
    solva: "Dedicated Portrait & Passport studio with official sizes & print sheets",
    adobe: "General templates / manual resizing",
  },
  {
    feature: "Image storage",
    solva: "Processed in memory, not stored",
    adobe: "Processed on Adobe servers (account-based workspace)",
  },
  {
    feature: "Install needed",
    solva: "No — browser-based",
    adobe: "No — browser-based (optional mobile app)",
  },
];

export default function SolvaVsAdobeExpressPage() {
  return (
    <>
      <JsonLd path="/solva-vs-adobe-express" />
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
              Solva vs Adobe Express Background Remover
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            Solva vs Adobe Express Background Remover
          </h1>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
            Adobe Express offers a free background remover inside Adobe&apos;s online design editor, but it requires
            signing in with an Adobe account. Solva needs no account, adds no watermark, and processes your uploads in
            memory without storing them — making it faster and more private when you just want a clean transparent PNG.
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
                    Adobe Express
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
                    <td className="px-4 py-3.5 text-muted">{row.adobe}</td>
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
              <li>You want instant background removal without creating or signing into an Adobe account.</li>
              <li>Privacy is a priority: Solva processes images in memory and does not store uploads on disk.</li>
              <li>You need a clean transparent PNG with no watermark and no paywall.</li>
              <li>
                You want official passport and ID photo dimensions in the{" "}
                <Link href="/portrait" className="font-medium text-brand underline underline-offset-2">
                  Portrait &amp; Passport studio
                </Link>
                .
              </li>
            </ul>
          </section>

          <section aria-labelledby="choose-adobe-heading" className="rounded-3xl border border-line bg-white p-6">
            <h2 id="choose-adobe-heading" className="text-xl font-semibold tracking-tight text-ink">
              When Adobe Express may fit better
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-6 text-muted">
              <li>You already work inside the Adobe Creative Cloud ecosystem and have an Adobe account.</li>
              <li>You need social templates, typography tools, and multi-layer design workflows.</li>
              <li>Your team shares Adobe brand libraries and creative assets across projects.</li>
            </ul>
          </section>
        </div>

        <section className="mt-10 rounded-3xl border border-brand/30 bg-brand/5 p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Remove Backgrounds Free — No Sign-Up Required</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Upload a PNG, JPG, or WebP photo up to 10 MB and download a crisp transparent PNG right in your browser.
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
            Comparing more options? See our full roundup of the{" "}
            <Link
              href="/best-free-background-remover"
              className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
            >
              Best Free Background Remover Tools Online
            </Link>
            .
          </p>
        </section>
      </article>

      <FaqSection items={SOLVA_VS_ADOBE_EXPRESS_FAQ_ITEMS} />
    </>
  );
}
