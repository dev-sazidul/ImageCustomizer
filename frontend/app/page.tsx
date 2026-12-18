import Link from "next/link";

import { FaqSection } from "../src/components/home/FaqSection";
import { HomePage } from "../src/views/HomePage";
import { JsonLd } from "../src/seo/JsonLd";
import { metadataFor } from "../src/seo/next-metadata";

export const metadata = metadataFor("/");

export default function Page() {
  return (
    <>
      <JsonLd path="/" />
      <HomePage />
      <FaqSection />
      <section aria-labelledby="compare-solva-heading" className="mx-auto w-full max-w-6xl px-5 pb-12">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-3xl border border-line bg-white px-5 py-4 text-sm">
          <h2 id="compare-solva-heading" className="text-xs font-semibold uppercase tracking-wide text-ink/75">
            Compare Solva
          </h2>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Compare Solva">
            <Link href="/solva-vs-removebg" className="font-medium text-brand hover:text-brand-dark">
              Solva vs remove.bg
            </Link>
            <Link href="/solva-vs-canva" className="font-medium text-brand hover:text-brand-dark">
              Solva vs Canva
            </Link>
            <Link href="/solva-vs-adobe-express" className="font-medium text-brand hover:text-brand-dark">
              Solva vs Adobe Express
            </Link>
            <Link href="/best-free-background-remover" className="font-medium text-brand hover:text-brand-dark">
              Best free background remover
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}
