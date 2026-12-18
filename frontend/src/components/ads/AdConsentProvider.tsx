import { useEffect, useMemo, useState, type ReactNode } from "react";

import {
  AdConsentContext,
  clearLegacyStoredConsent,
  mapTcfToConsent,
  openFundingChoicesPrivacySettings,
  setCmpRegionActive,
  syncClarityConsent,
  syncRuntimeConsent,
} from "../../ads/consent";
import type { ConsentStatus } from "../../ads/adConfig";

export function AdConsentProvider({ children }: { children: ReactNode }) {
  // Region-aware Consent Mode v2 defaults to granted outside EEA/UK/CH and denied inside EEA/UK/CH.
  // Funding Choices (__tcfapi) updates this state automatically when GDPR applies.
  const [status, setStatus] = useState<ConsentStatus>("granted");
  const [cmpManaged, setCmpManaged] = useState(false);
  const [cmpApplies, setCmpApplies] = useState(false);

  useEffect(() => {
    clearLegacyStoredConsent();
    if (typeof window === "undefined") return;
    let attached = false;
    let attempts = 0;

    const attachTcf = (): boolean => {
      if (attached || typeof window.__tcfapi !== "function") return false;
      attached = true;
      setCmpManaged(true);
      try {
        window.__tcfapi("addEventListener", 2, (tcData, success) => {
          if (!success || !tcData) return;
          if (tcData.gdprApplies === false) {
            setCmpRegionActive(false);
            setCmpApplies(false);
            setStatus("granted");
            syncClarityConsent("granted", "granted");
            return;
          }
          if (tcData.gdprApplies === true) {
            setCmpRegionActive(true);
            setCmpApplies(true);
            if (tcData.eventStatus === "cmpuishown") {
              setStatus("denied");
              syncClarityConsent("denied", "denied");
              return;
            }
            if (tcData.eventStatus === "useractioncomplete" || tcData.eventStatus === "tcloaded") {
              const mapped = mapTcfToConsent(tcData);
              setStatus(mapped.status);
              syncRuntimeConsent(mapped.status, mapped.granular);
            }
          }
        });
      } catch {
        // Ignore TCF listener errors if a third-party blocker stubs __tcfapi.
      }
      return true;
    };

    if (attachTcf()) return;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (attachTcf() || attempts >= 40) {
        window.clearInterval(timer);
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, []);

  const value = useMemo(
    () => ({
      status,
      cmpManaged,
      cmpApplies,
      openPrivacySettings: (force = false) => openFundingChoicesPrivacySettings(force),
    }),
    [status, cmpManaged, cmpApplies],
  );

  return <AdConsentContext.Provider value={value}>{children}</AdConsentContext.Provider>;
}
