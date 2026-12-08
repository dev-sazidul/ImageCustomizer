"use client";

import { useState } from "react";

import { Button } from "../components/common/Button";
import { TextPage } from "../components/layout/TextPage";
import { DEFAULT_CONTACT_EMAIL } from "../seo/siteConfig";
import { useAppConfig } from "../shell/ConfigProvider";

export function ContactPage() {
  const { config } = useAppConfig();
  const [copied, setCopied] = useState(false);
  const email = config.contact_email?.trim() || DEFAULT_CONTACT_EMAIL;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <TextPage title="Contact">
      <p>
        For product support, feedback, privacy inquiries, or legal notices regarding Solva and ImageCustomize, email our
        team at{" "}
        <a className="font-medium text-brand underline underline-offset-2" href={`mailto:${email}`}>
          {email}
        </a>
        .
      </p>
      <div className="pt-1">
        <Button variant="secondary" onClick={() => void copyEmail()}>
          {copied ? "Copied" : "Copy email"}
        </Button>
      </div>
      <p>
        Solva (<span className="font-medium text-ink">imagecustomize.site</span>) is developed and operated by{" "}
        <a
          className="font-medium text-brand underline underline-offset-2"
          href="https://futuresolutionai.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          FutureSolutionAI
        </a>
        . Please do not attach confidential documents or images you do not have permission to share.
      </p>
    </TextPage>
  );
}
