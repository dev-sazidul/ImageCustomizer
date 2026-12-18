export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "How do I remove the background from an image for free?",
    answer:
      "Upload your image to Solva, wait a few seconds for the AI to remove the background, then download the transparent PNG. It is completely free and needs no account.",
  },
  {
    question: "Is Solva's background remover really free?",
    answer: "Yes. Solva is free to use with no account, no watermark, and no credit card required.",
  },
  {
    question: "What image formats does Solva support?",
    answer:
      "Solva supports PNG, JPG, and WebP images up to 10 MB, and downloads the result as a transparent PNG.",
  },
  {
    question: "How do I make a PNG transparent online?",
    answer:
      "Upload the PNG to Solva and the AI removes the background automatically, leaving a transparent background you can download and place on any design.",
  },
  {
    question: "Does Solva store my uploaded images?",
    answer:
      "No. Uploads are processed in memory to remove the background and are not stored on Solva's servers.",
  },
  {
    question: "Can I change the background color after removing it?",
    answer:
      "Yes. After removal you can keep the transparent background or apply a solid color background in the built-in editor before downloading.",
  },
  {
    question: "Can Solva make passport or portrait photos?",
    answer:
      "Yes. The Portrait & Passport studio at imagecustomize.site/portrait frames your photo in official passport and ID sizes with custom background colors and print sheets.",
  },
  {
    question: "Do I need to install software or create an account?",
    answer: "No. Solva runs entirely in your browser — no installation and no sign-up.",
  },
];
