import { FaqSection } from "../../src/components/home/FaqSection";
import { PORTRAIT_HOW_TO } from "../../src/data/howToSteps";
import { PORTRAIT_FAQ_ITEMS } from "../../src/data/portraitFaq";
import { PortraitPage } from "../../src/views/PortraitPage";
import { JsonLd } from "../../src/seo/JsonLd";
import { metadataFor } from "../../src/seo/next-metadata";

export const metadata = metadataFor("/portrait");

export default function Page() {
  return (
    <>
      <JsonLd path="/portrait" />
      <PortraitPage />
      <section id="how-to" className="mx-auto w-full max-w-6xl px-5 pb-12 pt-2" aria-labelledby="portrait-howto-heading">
        <h2 id="portrait-howto-heading" className="text-2xl font-semibold tracking-tight">
          {PORTRAIT_HOW_TO.name}
        </h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PORTRAIT_HOW_TO.steps.map((step) => (
            <li key={step.position} className="rounded-3xl border border-line bg-white p-5">
              <span className="text-sm font-semibold text-brand">0{step.position}</span>
              <h3 className="mt-3 font-semibold text-ink">{step.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <FaqSection items={PORTRAIT_FAQ_ITEMS} />
    </>
  );
}
