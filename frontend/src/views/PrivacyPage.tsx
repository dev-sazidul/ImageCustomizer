"use client";

import { useAdConsent } from "../ads/consent";
import { Button } from "../components/common/Button";
import { TextPage } from "../components/layout/TextPage";
import { DEFAULT_CONTACT_EMAIL } from "../seo/siteConfig";
import { useAppConfig } from "../shell/ConfigProvider";

export function PrivacyPage() {
  const consent = useAdConsent();
  const { config } = useAppConfig();
  const contactEmail = config.contact_email?.trim() || DEFAULT_CONTACT_EMAIL;

  return (
    <TextPage title="Privacy">
      <p>
        Solva (<span className="font-medium text-ink">imagecustomize.site</span>) does not require an account to remove
        image backgrounds or frame portraits. If you choose to create an account, the server stores only your name,
        email address, and a salted cryptographic hash of your password — never your plain-text password — and never
        links image uploads to your account.
      </p>

      <h2 className="pt-4 text-xl font-semibold tracking-tight text-ink">Image Processing &amp; Zero File Storage</h2>
      <p>
        Uploaded images are processed strictly in volatile server memory by our first-party background segmentation
        service and are not sent to third-party AI providers. Neither your original upload nor the resulting transparent
        PNG cutout is stored on disk after the HTTP response completes. Server operational logs record only the request
        timestamp, output dimensions/byte size, and status code — never the image content itself.
      </p>

      <h2 className="pt-4 text-xl font-semibold tracking-tight text-ink">Essential Cookies &amp; Security</h2>
      <p>
        Signing in sets two strictly necessary first-party cookies: an <code>HttpOnly</code> session cookie that scripts
        on the page cannot read, and a lightweight indicator cookie so the interface knows whether an active session
        exists. Signing out deletes both cookies immediately. Transient IP-based rate limiting is applied to protect the
        service from automated abuse.
      </p>

      <h2 className="pt-4 text-xl font-semibold tracking-tight text-ink">Analytics (Google Analytics 4 &amp; Microsoft Clarity)</h2>
      <p>
        We use <strong>Google Analytics 4</strong> to measure aggregate traffic, page views, and anonymous download
        counts (such as PNG or JPG export format and tool used), and <strong>Microsoft Clarity</strong> to understand
        layout usability through aggregated interaction signals (such as clicks, scroll depth, and rendering errors).
        Neither tool receives your uploaded photos as file uploads. Optional analytics and advertising storage default
        to denied under Google Consent Mode v2 and Clarity Consent v2 until consent is granted.
      </p>

      <h2 className="pt-4 text-xl font-semibold tracking-tight text-ink">Advertising (Google AdSense) &amp; Consent</h2>
      <p>
        This site integrates <strong>Google AdSense</strong> to support free image processing. When permitted by your
        consent settings and regional regulations, Google and its advertising partners may use cookies or web beacons to
        serve and measure personalized or non-personalized ads based on your visits to this and other websites. You can
        review how Google uses data from partner sites in{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-brand underline underline-offset-2"
        >
          Google’s Privacy &amp; Terms
        </a>{" "}
        and manage ad personalization in{" "}
        <a
          href="https://adssettings.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-brand underline underline-offset-2"
        >
          Google Ads Settings
        </a>
        .
      </p>
      <p>
        For visitors in the European Economic Area (EEA), the United Kingdom, and Switzerland, serving regulated ads
        requires a Google-certified IAB TCF v2.2 Consent Management Platform (CMP), such as Google AdSense Privacy &amp;
        Messaging (Funding Choices). When a certified TCF CMP prompt is presented in your region, its consent signals
        govern ad and analytics storage. You can also set or update your browser-level preference below at any time;
        note that this local browser control stores your choice only in this browser and is itself not a standalone
        IAB-certified CMP. Background removal works identically if you decline optional cookies.
      </p>

      <div className="rounded-2xl border border-line bg-white p-4">
        <p className="text-sm font-medium text-ink">
          Current browser preference:{" "}
          <span className="text-brand">
            {consent.status === "granted"
              ? "Optional cookies & ads allowed"
              : consent.status === "denied"
                ? "Optional cookies & ads declined"
                : "Not set (defaults to denied)"}
          </span>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button variant="secondary" onClick={consent.grant}>
            Allow cookies &amp; ads in this browser
          </Button>
          <Button variant="ghost" onClick={consent.deny}>
            Keep optional cookies &amp; ads off
          </Button>
        </div>
      </div>

      <h2 className="pt-4 text-xl font-semibold tracking-tight text-ink">Contact</h2>
      <p>
        For privacy questions, data deletion requests for optional user accounts, or compliance inquiries, contact us at{" "}
        <a className="font-medium text-brand underline underline-offset-2" href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>
        .
      </p>
    </TextPage>
  );
}
