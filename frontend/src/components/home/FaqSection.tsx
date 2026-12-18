import { HOME_FAQ_ITEMS, type FaqItem } from "../../data/homeFaq";

export function FaqSection({ items = HOME_FAQ_ITEMS }: { items?: readonly FaqItem[] }) {
  return (
    <section id="faq" className="mx-auto w-full max-w-6xl px-5 pb-16 pt-2" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight">
        Frequently Asked Questions
      </h2>
      <dl className="mt-6 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.question} className="rounded-3xl border border-line bg-white p-5">
            <dt className="text-base font-semibold leading-snug text-ink">{item.question}</dt>
            <dd className="mt-2 text-sm leading-6 text-muted">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
