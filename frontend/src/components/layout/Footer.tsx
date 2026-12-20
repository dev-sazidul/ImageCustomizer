import { useAdConsent } from "../../ads/consent";
import { Link, useNavigate } from "../../lib/navigation";
import { DEFAULT_CONTACT_EMAIL } from "../../seo/siteConfig";
import { useAppConfig } from "../../shell/ConfigProvider";
import { EcosystemSection } from "./EcosystemSection";

export function Footer() {
  const { config } = useAppConfig();
  const consent = useAdConsent();
  const navigate = useNavigate();
  const contactEmail = config.contact_email?.trim() || DEFAULT_CONTACT_EMAIL;

  function handlePrivacySettings() {
    if (!consent.openPrivacySettings()) {
      navigate("/privacy#privacy-settings");
    }
  }

  return (
    <footer className="mt-auto border-t border-line bg-paper/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10">
        <EcosystemSection compact />

        <div className="flex flex-col gap-2 border-t border-line/60 pt-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs font-semibold uppercase tracking-wide text-ink/75">Compare &amp; Guides</span>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Compare & Guides">
            <Link to="/solva-vs-removebg" className="transition-colors hover:text-ink">
              Solva vs remove.bg
            </Link>
            <Link to="/solva-vs-canva" className="transition-colors hover:text-ink">
              Solva vs Canva
            </Link>
            <Link to="/solva-vs-adobe-express" className="transition-colors hover:text-ink">
              Solva vs Adobe Express
            </Link>
            <Link to="/best-free-background-remover" className="transition-colors hover:text-ink">
              Best free background remover
            </Link>
            <Link to="/solva-in-numbers" className="transition-colors hover:text-ink">
              Solva in numbers
            </Link>
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-line/60 pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p>Solva removes backgrounds from one image at a time. Fast, free, and private.</p>
            <p className="mt-1 text-xs">
              Support:{" "}
              <a
                href={`mailto:${contactEmail}`}
                className="font-medium text-ink/80 underline decoration-line underline-offset-2 transition-colors hover:text-brand"
              >
                {contactEmail}
              </a>
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer">
            <Link to="/portrait" className="transition-colors hover:text-ink">
              Portrait & Passport
            </Link>
            <Link to="/about" className="transition-colors hover:text-ink">
              About
            </Link>
            <Link to="/blog" className="transition-colors hover:text-ink">
              Blog
            </Link>
            <Link to="/contact" className="transition-colors hover:text-ink">
              Contact
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-ink">
              Privacy Policy
            </Link>
            <button
              type="button"
              onClick={handlePrivacySettings}
              className="cursor-pointer bg-transparent p-0 text-left text-sm text-muted transition-colors hover:text-ink"
            >
              Privacy settings
            </button>
            <Link to="/terms" className="transition-colors hover:text-ink">
              Terms of Service
            </Link>
            <Link to="/copyright" className="transition-colors hover:text-ink">
              Copyright
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
