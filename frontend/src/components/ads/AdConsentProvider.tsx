import { useEffect, useMemo, useState, type ReactNode } from "react";

import { AdConsentContext, readStoredConsent, syncRuntimeConsent, writeStoredConsent } from "../../ads/consent";
import type { ConsentStatus } from "../../ads/adConfig";
import { useIsomorphicLayoutEffect } from "../../utils/isomorphicLayoutEffect";

export function AdConsentProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<ConsentStatus>("unknown");
  const [cmpManaged, setCmpManaged] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const initial = readStoredConsent();
    setStatus(initial);
    if (initial !== "unknown") {
      syncRuntimeConsent(initial);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.__tcfapi !== "function") {
      return;
    }
    setCmpManaged(true);
    window.__tcfapi("addEventListener", 2, (tcData, success) => {
      if (!success || !tcData) return;
      if (tcData.gdprApplies === false) return;
      if (tcData.eventStatus === "useractioncomplete" || tcData.eventStatus === "tcloaded") {
        const purposeOne = Boolean(tcData.purpose?.consents?.["1"]);
        const nextStatus: ConsentStatus = purposeOne ? "granted" : "denied";
        setStatus(nextStatus);
        syncRuntimeConsent(nextStatus);
      }
    });
  }, []);

  const value = useMemo(
    () => ({
      status,
      cmpManaged,
      grant: () => {
        writeStoredConsent("granted");
        setStatus("granted");
        syncRuntimeConsent("granted");
      },
      deny: () => {
        writeStoredConsent("denied");
        setStatus("denied");
        syncRuntimeConsent("denied");
      },
    }),
    [status, cmpManaged],
  );

  return <AdConsentContext.Provider value={value}>{children}</AdConsentContext.Provider>;
}
