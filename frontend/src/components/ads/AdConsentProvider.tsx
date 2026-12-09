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
    if (typeof window === "undefined") return;
    let attached = false;
    let attempts = 0;

    const attachTcf = (): boolean => {
      if (attached || typeof window.__tcfapi !== "function") return false;
      attached = true;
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
