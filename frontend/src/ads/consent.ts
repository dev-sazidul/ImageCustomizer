import { createContext, useContext } from "react";

import type { ConsentStatus } from "./adConfig";
import { CONSENT_STORAGE_KEY } from "./publisher";
import {
  readRuntimeConsent,
  readStoredConsent,
  resetRuntimeConsentForTests,
  syncRuntimeConsent,
  writeStoredConsent,
} from "./consentStore";

export {
  CONSENT_STORAGE_KEY,
  readRuntimeConsent,
  readStoredConsent,
  resetRuntimeConsentForTests,
  syncRuntimeConsent,
  writeStoredConsent,
};

type AdConsentValue = {
  status: ConsentStatus;
  cmpManaged: boolean;
  grant: () => void;
  deny: () => void;
};

export const AdConsentContext = createContext<AdConsentValue | null>(null);

export function useAdConsent(): AdConsentValue {
  const value = useContext(AdConsentContext);
  if (!value) {
    throw new Error("Advertising consent is only available inside the page layout.");
  }
  return value;
}
