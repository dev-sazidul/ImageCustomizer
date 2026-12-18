import { BLOG_POSTS } from "../../data/blogPosts";
import { Link } from "../../lib/navigation";

export function BlogGuides() {
  return (
    <section id="guides" className="mx-auto w-full max-w-6xl px-5 pb-16 pt-2" aria-labelledby="guides-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="guides-heading" className="text-2xl font-semibold tracking-tight">
            Background Removal Guides &amp; Tutorials
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Learn how to create transparent PNG cutouts, e-commerce product shots, and compliant passport headshots in
            our{" "}
            <Link to="/portrait" className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark">
              Portrait &amp; Passport Photo Studio
            </Link>
            .
          </p>
        </div>
        <Link to="/blog" className="text-sm font-semibold text-brand hover:text-brand-dark">
          Browse all tutorials →
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-3xl border border-line bg-white p-5 transition hover:border-brand/40"
          >
            <div>
              <span className="inline-block rounded-md bg-paper px-2 py-0.5 text-xs font-semibold text-brand">
                {post.category}
              </span>
              <h3 className="mt-3 text-base font-semibold leading-snug text-ink">
                <Link to={`/blog/${post.slug}`} className="hover:text-brand">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{post.description}</p>
            </div>
            <p className="mt-4 text-xs font-semibold">
              <Link to={`/blog/${post.slug}`} className="text-brand hover:text-brand-dark">
                Read {post.category.toLowerCase()} guide →
              </Link>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
