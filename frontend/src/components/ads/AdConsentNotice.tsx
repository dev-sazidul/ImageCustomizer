import { Link } from "../../lib/navigation";
import { readAdSettings } from "../../ads/adConfig";
import { useAdConsent } from "../../ads/consent";
import { Button } from "../common/Button";

export function AdConsentNotice() {
  const settings = readAdSettings();
  const consent = useAdConsent();

  if (
    consent.cmpManaged ||
    !settings.active ||
    !settings.clientValid ||
    !settings.requireConsent ||
    consent.status !== "unknown"
  ) {
    return null;
  }

  return (
    <section
      className="mx-auto w-full min-w-0 max-w-6xl px-5 pt-4"
      aria-label="Cookie and advertising consent"
    >
      <div className="rounded-2xl border border-line bg-white px-4 py-3 text-sm leading-6 text-muted">
        <p>
          Solva uses optional cookies for Google AdSense, Google Analytics, and Microsoft Clarity only when you allow
          them. Background removal works either way. Read our{" "}
          <Link to="/privacy" className="font-medium text-brand underline underline-offset-2">
            Privacy Policy
          </Link>{" "}
          for details.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button variant="secondary" onClick={consent.grant}>
            Allow cookies & ads
          </Button>
          <Button variant="ghost" onClick={consent.deny}>
            Decline optional cookies
          </Button>
        </div>
      </div>
    </section>
  );
}
