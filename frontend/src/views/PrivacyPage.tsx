"use client";

import { useState } from "react";

import { useAdConsent } from "../ads/consent";
import { Button } from "../components/common/Button";
import { TextPage } from "../components/layout/TextPage";
import { DEFAULT_CONTACT_EMAIL } from "../seo/siteConfig";
import { useAppConfig } from "../shell/ConfigProvider";

export function PrivacyPage() {
  const consent = useAdConsent();
  const { config } = useAppConfig();
  const [cmpNotice, setCmpNotice] = useState<string | null>(null);
  const contactEmail = config.contact_email?.trim() || DEFAULT_CONTACT_EMAIL;

  function handleOpenConsentDialog() {
    const opened = consent.openPrivacySettings(true);
    if (opened) {
      setCmpNotice(null);
    } else {
      setCmpNotice(
        "The regional consent dialog applies to visitors in the EEA, UK, and Switzerland when Google Funding Choices is active. Outside those regions, you can manage ad and analytics preferences using the Google opt-out links below.",
      );
    }
  }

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
        counts (such as PNG or JPG export format), and <strong>Microsoft Clarity</strong> to understand layout usability
        through aggregated interaction signals (such as clicks, scroll depth, and rendering errors). Neither tool
        receives your uploaded photos as file uploads.
      </p>

      <h2 className="pt-4 text-xl font-semibold tracking-tight text-ink">
        Advertising (Google AdSense), Funding Choices CMP &amp; Consent Mode v2
      </h2>
      <p>
        This site uses <strong>Google AdSense</strong> to support free image processing and integrates{" "}
        <strong>Google AdSense Privacy &amp; Messaging (Funding Choices)</strong>, a Google-certified IAB TCF v2.2
        Consent Management Platform (CMP), together with <strong>Google Consent Mode v2</strong>.
      </p>
      <p>
        Consent defaults are region-aware: for visitors in the European Economic Area (EEA), the United Kingdom, and
        Switzerland, <code>ad_storage</code>, <code>ad_user_data</code>, <code>ad_personalization</code>, and{" "}
        <code>analytics_storage</code> default to <strong>denied</strong> until you make a choice in the Funding Choices
        prompt. While denied, Google tags send only cookieless Consent Mode pings without setting analytics or
        advertising cookies, and Microsoft Clarity Consent Mode v2 is kept denied. For visitors outside those regulated
        regions, analytics and advertising storage default to granted so standard site measurement and ads operate
        normally. Background removal works identically regardless of your cookie preference.
      </p>
      <p>
        You can review how Google uses data from partner sites in{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-brand underline underline-offset-2"
        >
          Google’s Privacy &amp; Terms
        </a>
        , manage ad personalization in{" "}
        <a
          href="https://adssettings.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-brand underline underline-offset-2"
        >
          Google Ads Settings
        </a>
        , or opt out of Google Analytics across sites with the{" "}
        <a
          href="https://tools.google.com/dlpage/gaoptout"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-brand underline underline-offset-2"
        >
          Google Analytics Opt-out Browser Add-on
        </a>
        .
      </p>

      <div id="privacy-settings" className="scroll-mt-24 rounded-2xl border border-line bg-white p-4">
        <h3 className="text-base font-semibold text-ink">Change Your Privacy &amp; Consent Preferences</h3>
        <p className="mt-1 text-sm text-muted">
          Visitors in the EEA, the UK, and Switzerland can reopen the Google Funding Choices consent dialog at any time
          using the button below or the <strong>Privacy settings</strong> link in the footer.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button variant="secondary" onClick={handleOpenConsentDialog}>
            Open Privacy settings
          </Button>
        </div>
        {cmpNotice ? <p className="mt-3 text-xs leading-5 text-muted">{cmpNotice}</p> : null}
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
