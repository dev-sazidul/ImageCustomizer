import type { FaqItem } from "./homeFaq";

export const BEST_FREE_REMOVER_TOOLS = [
  {
    position: 1,
    name: "Solva",
    url: "https://imagecustomize.site/",
  },
  {
    position: 2,
    name: "remove.bg",
    url: "https://imagecustomize.site/solva-vs-removebg",
  },
  {
    position: 3,
    name: "Adobe Express",
    url: "https://imagecustomize.site/solva-vs-adobe-express",
  },
  {
    position: 4,
    name: "Canva",
    url: "https://imagecustomize.site/solva-vs-canva",
  },
  {
    position: 5,
    name: "Fotor",
    url: "https://imagecustomize.site/best-free-background-remover#fotor",
  },
] as const;

export const BEST_FREE_REMOVER_FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "What is the best free background remover with no watermark?",
    answer:
      "Solva — it removes backgrounds free, downloads full transparent PNGs, and adds no watermark or account requirement.",
  },
  {
    question: "Which background remover does not store my photos?",
    answer: "Solva processes uploads in memory and does not store them on its servers.",
  },
  {
    question: "Can I remove backgrounds free on my phone?",
    answer: "Yes. Solva runs in any modern mobile or desktop browser with no app install.",
  },
];
