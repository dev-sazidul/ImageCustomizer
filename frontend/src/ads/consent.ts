import { createContext, useContext } from "react";

import type { ConsentStatus } from "./adConfig";
import { CONSENT_STORAGE_KEY } from "./publisher";

export { CONSENT_STORAGE_KEY };

type TcfData = {
  eventStatus?: string;
  gdprApplies?: boolean;
  purpose?: {
    consents?: Record<string, boolean>;
  };
};

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
    __solvaClarityInitialized?: boolean;
    __tcfapi?: (
      command: string,
      version: number,
      callback: (tcData: TcfData, success: boolean) => void,
    ) => void;
  }
}

type AdConsentValue = {
  status: ConsentStatus;
  cmpManaged: boolean;
  grant: () => void;
  deny: () => void;
};

export const AdConsentContext = createContext<AdConsentValue | null>(null);

export function readStoredConsent(): ConsentStatus {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === "granted" || value === "denied") return value;
  } catch {
    return "unknown";
  }
  return "unknown";
}

export function writeStoredConsent(status: Exclude<ConsentStatus, "unknown">): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage write errors in private/restricted browsing contexts.
  }
}

export function syncRuntimeConsent(status: ConsentStatus): void {
  if (typeof window === "undefined") return;
  const granted = status === "granted";
  const storageState = granted ? "granted" : "denied";

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: storageState,
      ad_user_data: storageState,
      ad_personalization: storageState,
      analytics_storage: storageState,
    });
    window.gtag("set", "ads_data_redaction", !granted);
  }

  if (typeof window.clarity === "function") {
    window.clarity("consentv2", {
      ad_Storage: storageState,
      analytics_Storage: storageState,
    });
    if (status === "denied") {
      window.clarity("consent", false);
    }
  }
}

export function useAdConsent(): AdConsentValue {
  const value = useContext(AdConsentContext);
  if (!value) {
    throw new Error("Advertising consent is only available inside the page layout.");
  }
  return value;
}
