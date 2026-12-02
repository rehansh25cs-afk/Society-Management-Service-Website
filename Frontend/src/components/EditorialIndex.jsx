import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import CTABanner from './CTABanner';
import EditorialCard from './EditorialCard';

export default function EditorialIndex({ posts, basePath, copy }) {
  const [featuredPost, ...latestPosts] = posts;
  const categories = [...new Set(posts.map((post) => post.category))].sort();
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('q') ?? '';
  const requestedCategory = searchParams.get('category');
  const category = categories.includes(requestedCategory) ? requestedCategory : '';
  const query = search.trim().toLowerCase();
  const hasFilters = Boolean(query || category);

  // Filter the full collection so the featured post can be found by topic too.
  const visiblePosts = hasFilters
    ? posts.filter((post) => {
      const matchesCategory = !category || post.category === category;
      const searchableText = `${post.title} ${post.summary} ${post.category}`.toLowerCase();
      return matchesCategory && searchableText.includes(query);
    })
    : latestPosts;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  function updateFilter(name, value) {
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set(name, value);
    } else {
      nextParams.delete(name);
    }
    setSearchParams(nextParams, { replace: true });
  }

  return (
    <>
      <section className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface-container-low">
        <div className="max-w-[1360px] mx-auto grid gap-space-xl lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 min-w-0 flex flex-col items-start gap-space-md">
            <span className="rounded-[8px] bg-secondary-fixed text-on-secondary-fixed px-3 py-1 font-label-md text-label-md">
              {copy.eyebrow}
            </span>
            <h1 className="font-display-lg text-display-lg text-primary tracking-tight max-w-2xl">
              {copy.heading}{' '}
              <span className="text-secondary italic font-serif">{copy.accent}</span>
            </h1>
            <p className="font-body-xl text-body-xl text-on-surface-variant max-w-xl">
              {copy.intro}
            </p>
            <a
              href={`#${copy.sectionId}`}
              className="inline-flex items-center justify-center min-h-[44px] rounded-[8px] bg-primary hover:bg-primary-container text-on-primary px-space-md py-3 font-label-lg text-label-lg shadow-sm transition-colors"
            >
              Browse {copy.plural}
            </a>
            <p className="font-body-sm text-body-sm text-on-surface-variant">{copy.preview}</p>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <EditorialCard post={featuredPost} basePath={basePath} itemLabel={copy.singular} featured />
          </div>
        </div>
      </section>

      <section
        id={copy.sectionId}
        aria-labelledby={`${copy.sectionId}-title`}
        className="w-full scroll-mt-20 px-gutter-mobile sm:px-gutter py-space-xl bg-surface"
      >
        <div className="max-w-[1360px] mx-auto flex flex-col gap-space-md">
          <div className="flex flex-wrap items-end justify-between gap-space-md">
            <h2 id={`${copy.sectionId}-title`} className="font-headline-xl text-headline-xl text-primary">
              Latest {copy.plural}
            </h2>
            <label className="flex flex-col gap-1 w-full sm:w-80 font-label-md text-label-md text-primary">
              Search {copy.plural}
              <input
                type="search"
                value={search}
                onChange={(event) => updateFilter('q', event.target.value)}
                placeholder={copy.searchPlaceholder}
                className="min-h-[44px] rounded-[8px] border border-outline-variant bg-surface-container-low px-3 font-body-lg text-body-lg placeholder:text-on-surface-variant"
              />
            </label>
          </div>

          <fieldset className="flex min-w-0 flex-wrap gap-space-sm">
            <legend className="sr-only">Filter by topic</legend>
            {['', ...categories].map((topic) => (
              <button
                key={topic}
                type="button"
                aria-pressed={category === topic}
                onClick={() => updateFilter('category', topic)}
                className={`min-h-[44px] rounded-[8px] border px-3 py-2 font-label-lg text-label-lg transition-colors ${
                  category === topic
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-outline-variant bg-surface-container-low text-primary hover:bg-surface-container'
                }`}
              >
                {topic || 'All topics'}
              </button>
            ))}
          </fieldset>

          {hasFilters && (
            <div className="flex flex-wrap items-center justify-between gap-space-sm">
              <p role="status" className="font-body-lg text-body-lg text-on-surface-variant">
                {visiblePosts.length === 0
                  ? `No ${copy.plural} match. Try another search or topic.`
                  : `${visiblePosts.length} ${visiblePosts.length === 1 ? copy.singular : copy.plural} found`}
              </p>
              <button
                type="button"
                onClick={() => setSearchParams({}, { replace: true })}
                className="min-h-[44px] font-label-lg text-label-lg text-secondary underline underline-offset-4 hover:text-primary"
              >
                Clear filters
              </button>
            </div>
          )}

          {visiblePosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
              {visiblePosts.map((post) => (
                <EditorialCard key={post.slug} post={post} basePath={basePath} itemLabel={copy.singular} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
