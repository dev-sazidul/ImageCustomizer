import Link from "next/link";

import { JsonLd } from "../../src/seo/JsonLd";
import { metadataFor } from "../../src/seo/next-metadata";

export const metadata = metadataFor("/copyright");

export default function CopyrightPage() {
  return (
    <>
      <JsonLd path="/copyright" />
      <article className="mx-auto w-full max-w-3xl px-5 py-16">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs text-muted">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-ink" aria-current="page">
              Copyright &amp; DMCA
            </li>
          </ol>
        </nav>

        <h1 className="text-3xl font-semibold tracking-tight text-ink">Copyright &amp; DMCA</h1>

        <div className="mt-8 space-y-6 text-base leading-7 text-muted">
          <p>
            Solva respects the intellectual property rights of creators, photographers, businesses, and other rights
            holders, and expects every visitor using imagecustomize.site to do the same.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight text-ink">1. User Upload Rights and Responsibility</h2>
            <p>
              You may upload and process only images that you own or have clear permission, a valid license, or another
              lawful right to edit. You remain solely responsible for the files you submit to Solva&apos;s background
              remover and Portrait &amp; Passport studio, as well as how you use or distribute the resulting cutouts.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              2. In-Memory Processing and No Public Hosting
            </h2>
            <p>
              Solva is a real-time image editing tool, not a public media host or image gallery. Uploaded images are
              processed in memory to isolate the subject and return your cutout directly to your browser session. Solva
              does not store uploaded images, does not archive processed files in user accounts, and does not publish,
              share, or host user-submitted images on public URLs.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              3. Reporting Copyright or DMCA Concerns
            </h2>
            <p>
              If you believe that any page, text, graphic, or other material hosted on imagecustomize.site infringes
              your copyright, please send a written notice to{" "}
              <a
                href="mailto:contact@imagecustomize.site"
                className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
              >
                contact@imagecustomize.site
              </a>{" "}
              with the following details so we can review and respond promptly:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong className="font-semibold text-ink">Identification of the copyrighted work:</strong> A clear
                description of the original work you claim has been infringed, or a representative list if multiple
                works are involved.
              </li>
              <li>
                <strong className="font-semibold text-ink">Location of the material:</strong> The specific URL on
                imagecustomize.site (if any) or enough detail to help us locate the material you are reporting.
              </li>
              <li>
                <strong className="font-semibold text-ink">Your contact information:</strong> Your full name, email
                address, and any additional contact details needed to follow up with you.
              </li>
              <li>
                <strong className="font-semibold text-ink">Good-faith belief statement:</strong> A statement that you
                have a good-faith belief that the disputed use is not authorized by the copyright owner, its agent, or
                the law.
              </li>
              <li>
                <strong className="font-semibold text-ink">Accuracy and authority statement:</strong> A statement that
                the information in your notice is accurate and that you are the copyright owner or authorized to act on
                the copyright owner&apos;s behalf, along with your physical or electronic signature.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight text-ink">4. Repeat-Infringer Policy</h2>
            <p>
              In appropriate circumstances, Solva may suspend or terminate optional user accounts or restrict access to
              the service for users who repeatedly infringe the intellectual property rights of others or misuse the
              service in violation of our{" "}
              <Link href="/terms" className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark">
                Terms of Service
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              5. Solva &amp; FutureSolutionAI Site Ownership
            </h2>
            <p>
              All original website copy, tutorials, interface layouts, code, graphics, logos, and Solva branding on
              imagecustomize.site are owned by Solva and FutureSolutionAI, protected by applicable copyright and
              trademark laws. Third-party product names and trademarks mentioned in comparison or educational pages
              belong to their respective owners and are used strictly for identification.
            </p>
          </section>

          <section className="space-y-3 border-t border-line pt-6">
            <h2 className="text-lg font-semibold tracking-tight text-ink">Disclaimer</h2>
            <p className="text-sm leading-6">
              This Copyright &amp; DMCA policy is provided for general informational purposes only and does not
              constitute legal advice. If you have questions about your copyright rights or obligations, please consult
              a qualified attorney. For general support or policy inquiries, visit our{" "}
              <Link
                href="/contact"
                className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
