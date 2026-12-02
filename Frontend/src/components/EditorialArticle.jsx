import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router';
import { EditorialMeta } from './EditorialCard';
import SafeImage from './SafeImage';

export default function EditorialArticle({ posts, basePath, copy }) {
  const { slug } = useParams();
  const post = posts.find((entry) => entry.slug === slug);
  const headingRef = useRef(null);

  useEffect(() => {
    // Article links sit below the fold, so start the new view at its title.
    window.scrollTo({ top: 0, behavior: 'instant' });
    headingRef.current?.focus({ preventScroll: true });
  }, [slug]);

  return (
    <div className="w-full min-h-[60vh] px-gutter-mobile sm:px-gutter py-space-xl bg-surface-container-low">
      <div className="max-w-3xl mx-auto">
        <Link
          to={basePath}
          className="inline-flex items-center min-h-[44px] mb-space-md font-label-lg text-label-lg text-secondary underline underline-offset-4 hover:text-primary"
        >
          {copy.backLabel}
        </Link>

        <article className="rounded-[16px] border border-outline-variant/25 bg-surface p-space-md sm:p-space-xl shadow-sm flex flex-col gap-space-lg">
          <header className="flex flex-col gap-space-sm">
            {post && <EditorialMeta post={post} />}
            <h1 ref={headingRef} tabIndex={-1} className="font-headline-xl text-headline-xl text-primary">
              {post?.title ?? copy.missingTitle}
            </h1>
            <p className="font-body-xl text-body-xl text-on-surface-variant">
              {post?.summary ?? copy.missingDescription}
            </p>
          </header>

          {post && (
            <>
              <div className="aspect-[16/9] overflow-hidden rounded-[8px] bg-surface-container">
                <SafeImage src={post.image} alt="" loading="eager" className="w-full h-full" />
              </div>

              {post.sections.map(({ heading, body }) => (
                <section key={heading} className="flex flex-col gap-space-xs">
                  <h2 className="font-headline-sm text-headline-sm text-primary">{heading}</h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">{body}</p>
                </section>
              ))}

              <p className="font-body-sm text-body-sm text-on-surface-variant border-t border-outline-variant/40 pt-space-md">
                {copy.preview}
              </p>
            </>
          )}
        </article>
      </div>
    </div>
  );
}
