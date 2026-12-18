import { createContext, useContext } from "react";

import type { ConsentStatus } from "./adConfig";
import { CONSENT_STORAGE_KEY } from "./publisher";
import {
  clearLegacyStoredConsent,
  isCmpRegionActive,
  mapTcfToConsent,
  openFundingChoicesPrivacySettings,
  readRuntimeConsent,
  resetRuntimeConsentForTests,
  setCmpRegionActive,
  syncClarityConsent,
  syncRuntimeConsent,
  type GranularConsentUpdate,
  type TcfData,
} from "./consentStore";

export {
  CONSENT_STORAGE_KEY,
  clearLegacyStoredConsent,
  isCmpRegionActive,
  mapTcfToConsent,
  openFundingChoicesPrivacySettings,
  readRuntimeConsent,
  resetRuntimeConsentForTests,
  setCmpRegionActive,
  syncClarityConsent,
  syncRuntimeConsent,
  type GranularConsentUpdate,
  type TcfData,
};

type AdConsentValue = {
  status: ConsentStatus;
  cmpManaged: boolean;
  cmpApplies: boolean;
  openPrivacySettings: (force?: boolean) => boolean;
};

export const AdConsentContext = createContext<AdConsentValue | null>(null);

export function useAdConsent(): AdConsentValue {
  const value = useContext(AdConsentContext);
  if (!value) {
    throw new Error("Advertising consent is only available inside the page layout.");
  }
  return value;
}
