import { Link } from "../../lib/navigation";
import { DEFAULT_CONTACT_EMAIL } from "../../seo/siteConfig";
import { useAppConfig } from "../../shell/ConfigProvider";
import { EcosystemSection } from "./EcosystemSection";

export function Footer() {
  const { config } = useAppConfig();
  const contactEmail = config.contact_email?.trim() || DEFAULT_CONTACT_EMAIL;

  return (
    <footer className="mt-auto border-t border-line bg-paper/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10">
        <EcosystemSection compact />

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
            <Link to="/terms" className="transition-colors hover:text-ink">
              Terms of Service
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
