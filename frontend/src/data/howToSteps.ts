export interface HowToStepItem {
  position: number;
  name: string;
  text: string;
}

export interface HowToGuide {
  name: string;
  totalTime: string;
  steps: readonly HowToStepItem[];
}

export const HOME_HOW_TO: HowToGuide = {
  name: "How to remove an image background free with Solva",
  totalTime: "PT1M",
  steps: [
    {
      position: 1,
      name: "Upload your image",
      text: "Upload your image — PNG, JPG, or WebP up to 10 MB.",
    },
    {
      position: 2,
      name: "Wait for automatic background removal",
      text: "Wait a few seconds while Solva removes the background automatically.",
    },
    {
      position: 3,
      name: "Preview and adjust the background",
      text: "Preview the result and adjust the background if needed.",
    },
    {
      position: 4,
      name: "Download your transparent PNG",
      text: "Download your transparent PNG — free, no account, no watermark.",
    },
  ],
};

export const PORTRAIT_HOW_TO: HowToGuide = {
  name: "How to make a passport photo free with Solva",
  totalTime: "PT2M",
  steps: [
    {
      position: 1,
      name: "Upload a clear front-facing photo",
      text: "Upload a clear front-facing photo.",
    },
    {
      position: 2,
      name: "Choose your country or official passport size",
      text: "Choose your country / official passport size.",
    },
    {
      position: 3,
      name: "Check the crop and background",
      text: "Check the crop and background.",
    },
    {
      position: 4,
      name: "Download the sized photo or print sheet",
      text: "Download the sized photo or print sheet.",
    },
  ],
};
