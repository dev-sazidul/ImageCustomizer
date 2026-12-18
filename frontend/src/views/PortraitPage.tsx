"use client";

import { useDocumentTitle } from "../hooks/useObjectUrl";
import { Link } from "../lib/navigation";
import { useAppConfig } from "../shell/ConfigProvider";
import { PortraitTool } from "../components/portrait/PortraitTool";

export function PortraitPage() {
  useDocumentTitle("Portrait and passport photos");
  const { health, config } = useAppConfig();

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-8 sm:py-12">
      <PortraitTool
        maxBytes={config.max_upload_bytes}
        maxDimension={config.max_dimension_px}
        aiReady={health ? health.ai.available : true}
        aiDetail={health && !health.ai.available ? health.ai.detail : null}
      />

      <aside className="mx-auto mt-10 max-w-6xl rounded-3xl border border-line bg-white p-5 sm:p-6">
        <h2 className="text-base font-semibold text-ink">Related Guides &amp; Background Removal Tools</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Need a transparent cutout without document cropping? Use the{" "}
          <Link to="/" className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark">
            Solva Free Background Remover
          </Link>
          . For headshot lighting, attire, and official dimension tips, read our{" "}
          <Link
            to="/blog/professional-profile-picture-passport-photo-design"
            className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
          >
            Professional Profile Picture &amp; Passport Photo Guide
          </Link>{" "}
          or our{" "}
          <Link
            to="/blog/how-to-create-transparent-png-images"
            className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
          >
            Complete Guide to Transparent PNG Cutouts
          </Link>
          .
        </p>
      </aside>
    </section>
  );
}
