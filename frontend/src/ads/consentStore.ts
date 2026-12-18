import type { ConsentStatus } from "./adConfig";
import { CONSENT_STORAGE_KEY } from "./publisher";

export type TcfData = {
  eventStatus?: string;
  gdprApplies?: boolean;
  purpose?: {
    consents?: Record<string, boolean>;
  };
};

type GoogleFc = {
  callbackQueue?: Array<() => void>;
  showRevocationMessage?: () => void;
};

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
    __solvaClarityInitialized?: boolean;
    googlefc?: GoogleFc;
    __tcfapi?: (
      command: string,
      version: number,
      callback: (tcData: TcfData, success: boolean) => void,
    ) => void;
  }
}

export type GranularConsentUpdate = {
  adStorage: "granted" | "denied";
  adUserData: "granted" | "denied";
  adPersonalization: "granted" | "denied";
  analyticsStorage: "granted" | "denied";
};

let runtimeConsentStatus: ConsentStatus = "granted";
let runtimeCmpApplies = false;

export function clearLegacyStoredConsent(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export function readRuntimeConsent(): ConsentStatus {
  return runtimeConsentStatus;
}

export function isCmpRegionActive(): boolean {
  return runtimeCmpApplies;
}

export function setCmpRegionActive(applies: boolean): void {
  runtimeCmpApplies = applies;
}

export function syncClarityConsent(adStorage: "granted" | "denied", analyticsStorage: "granted" | "denied"): void {
  if (typeof window === "undefined" || typeof window.clarity !== "function") return;
  window.clarity("consentv2", {
    ad_Storage: adStorage,
    analytics_Storage: analyticsStorage,
  });
  if (analyticsStorage === "denied" && adStorage === "denied") {
    window.clarity("consent", false);
  }
}

export function syncRuntimeConsent(status: ConsentStatus, granular?: GranularConsentUpdate): void {
  runtimeConsentStatus = status;
  if (typeof window === "undefined") return;
  const fallbackState: "granted" | "denied" = status === "denied" ? "denied" : "granted";
  const resolved: GranularConsentUpdate = granular ?? {
    adStorage: fallbackState,
    adUserData: fallbackState,
    adPersonalization: fallbackState,
    analyticsStorage: fallbackState,
  };

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: resolved.adStorage,
      ad_user_data: resolved.adUserData,
      ad_personalization: resolved.adPersonalization,
      analytics_storage: resolved.analyticsStorage,
    });
  }

  syncClarityConsent(resolved.adStorage, resolved.analyticsStorage);
}

export function mapTcfToConsent(tcData: TcfData): { status: ConsentStatus; granular: GranularConsentUpdate } {
  const consents = tcData.purpose?.consents;
  const purpose1 = Boolean(consents?.["1"]);
  const hasPurpose3 = consents !== undefined && "3" in consents;
  const hasPurpose4 = consents !== undefined && "4" in consents;
  const hasPurpose7 = consents !== undefined && "7" in consents;

  const adStorage = purpose1 ? "granted" : "denied";
  const analyticsStorage = purpose1 ? "granted" : "denied";
  const adPersonalization =
    purpose1 && (!hasPurpose3 || Boolean(consents?.["3"])) && (!hasPurpose4 || Boolean(consents?.["4"]))
      ? "granted"
      : "denied";
  const adUserData = purpose1 && (!hasPurpose7 || Boolean(consents?.["7"])) ? "granted" : "denied";

  return {
    status: purpose1 ? "granted" : "denied",
    granular: {
      adStorage,
      adUserData,
      adPersonalization,
      analyticsStorage,
    },
  };
}

/**
 * Reopens the Google AdSense Privacy & Messaging (Funding Choices) CMP dialog when applicable
 * (EEA, UK, and Switzerland visitors). Returns true if the CMP revocation UI was queued/invoked.
 */
export function openFundingChoicesPrivacySettings(force = false): boolean {
  if (typeof window === "undefined") return false;
  if (!force && !runtimeCmpApplies) return false;

  const fc = window.googlefc;
  if (fc && typeof fc.showRevocationMessage === "function") {
    try {
      fc.callbackQueue = fc.callbackQueue || [];
      fc.callbackQueue.push(fc.showRevocationMessage);
      return true;
    } catch {
      return false;
    }
  }

  if (typeof window.__tcfapi === "function") {
    try {
      window.__tcfapi("displayConsentUi", 2, () => undefined);
      return true;
    } catch {
      return false;
    }
  }

  return false;
}

export function resetRuntimeConsentForTests(): void {
  runtimeConsentStatus = "granted";
  runtimeCmpApplies = false;
}
