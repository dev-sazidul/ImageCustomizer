import Link from "next/link";

import { FaqSection } from "../../src/components/home/FaqSection";
import { SOLVA_IN_NUMBERS_FAQ_ITEMS } from "../../src/data/solvaInNumbersFaq";
import { JsonLd } from "../../src/seo/JsonLd";
import { metadataFor } from "../../src/seo/next-metadata";

export const metadata = metadataFor("/solva-in-numbers");

const FACT_ROWS: Array<{ label: string; value: string }> = [
  { label: "Price", value: "$0, fully free" },
  { label: "Account required", value: "No" },
  { label: "Watermark", value: "None" },
  { label: "Accepted formats", value: "PNG, JPG, WebP" },
  { label: "Max upload size", value: "10 MB" },
  { label: "Output", value: "Transparent PNG" },
  { label: "Image storage", value: "Processed in memory, not stored" },
  { label: "Install", value: "None, runs in browser (mobile + desktop)" },
  { label: "Extra tool", value: "Portrait & Passport studio with official sizes and print sheets" },
  { label: "Made by", value: "FutureSolutionAI, Dhaka, Bangladesh" },
];

export default function SolvaInNumbersPage() {
  return (
    <>
      <JsonLd path="/solva-in-numbers" />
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
              Solva in Numbers
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">Solva in Numbers</h1>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
            Key verifiable facts about Solva: $0 price, no account required, no watermark, PNG, JPG, and WebP uploads
            up to 10 MB, transparent PNG output, and in-memory processing with no server storage.
          </p>
        </header>

        <section aria-labelledby="facts-table-heading" className="mt-10">
          <h2 id="facts-table-heading" className="text-2xl font-semibold tracking-tight text-ink">
            Solva at a Glance
          </h2>
          <div className="mt-5 overflow-x-auto rounded-3xl border border-line bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-paper text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Fact
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold text-brand">
                    Solva
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/70">
                {FACT_ROWS.map((row) => (
                  <tr key={row.label} className="align-top hover:bg-paper/40">
                    <th scope="row" className="px-4 py-3.5 font-semibold text-ink">
                      {row.label}
                    </th>
                    <td className="px-4 py-3.5 text-ink/90">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-base leading-7 text-muted">
            Solva is a free, browser-based AI background remover built for fast, everyday image cutouts without
            sign-up friction or stored uploads. It is designed for online sellers preparing clean product photos,
            students creating slides and assignments, job applicants framing passport or profile headshots in the{" "}
            <Link href="/portrait" className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark">
              Portrait &amp; Passport studio
            </Link>
            , and creators assembling thumbnails, graphics, and transparent PNG cutouts.
          </p>
        </section>

        <section className="mt-10 rounded-3xl border border-brand/30 bg-brand/5 p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Try Solva Free in Your Browser</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Upload a PNG, JPG, or WebP image up to 10 MB and download a clean transparent PNG — no account and no
            watermark.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Remove background free with Solva
            </Link>
            <Link
              href="/portrait"
              className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-brand/40"
            >
              Try Portrait &amp; Passport Studio
            </Link>
          </div>
          <p className="mt-4 text-xs leading-5 text-muted">
            Comparing options? See our guide to the{" "}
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

      <FaqSection items={SOLVA_IN_NUMBERS_FAQ_ITEMS} />
    </>
  );
}
