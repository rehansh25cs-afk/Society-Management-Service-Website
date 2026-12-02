import { Link } from 'react-router';
import PageContents from '../components/PageContents';
import PageIntro from '../components/PageIntro';
import { knowledgeGuidesData } from '../data/news';

export default function Knowledge() {
  return (
    <>
      <PageIntro
        heading="Housing society"
        accent="knowledge center"
        description="Checklists for managing committee work, from preparing an annual general meeting to explaining a maintenance bill and handing over records."
        action={{ to: '/blog', label: 'Browse the blog' }}
        secondaryAction={{ to: '/news', label: 'Visit the news desk' }}
      >
        <PageContents title="Jump to a guide" items={knowledgeGuidesData} />
      </PageIntro>

      <section aria-labelledby="committee-guides" className="bg-surface px-gutter-mobile py-space-xl sm:px-gutter">
        <div className="mx-auto flex max-w-container flex-col gap-space-lg">
          <h2 id="committee-guides" className="font-headline-xl text-headline-xl text-primary">Committee guides and checklists</h2>
          <div className="flex flex-col gap-space-md">
            {knowledgeGuidesData.map((guide) => (
              <article
                key={guide.id}
                id={guide.id}
                tabIndex={-1}
                aria-labelledby={`${guide.id}-title`}
                className="grid scroll-mt-24 gap-space-md rounded-[12px] border border-outline-variant/35 bg-surface-container-low p-space-md shadow-sm sm:p-space-lg lg:grid-cols-12 lg:gap-space-xl"
              >
                <div className="min-w-0 lg:col-span-5">
                  <p className="mb-space-xs font-label-lg text-label-lg text-secondary">{guide.category}</p>
                  <h3 id={`${guide.id}-title`} className="font-headline-md text-headline-md text-primary">{guide.title}</h3>
                  <p className="mt-space-sm font-body-lg text-body-lg text-on-surface-variant">{guide.summary}</p>
                </div>
                <div className="border-t border-outline-variant/45 pt-space-md lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-space-lg lg:pt-0">
                  <ol className="list-decimal space-y-2 pl-5 font-body-lg text-body-lg text-on-surface-variant marker:font-semibold marker:text-secondary">
                    {guide.checklist.map((item) => <li key={item}>{item}</li>)}
                  </ol>
                  <Link
                    to={`/blog/${guide.articleSlug}`}
                    className="mt-space-sm inline-flex min-h-[44px] items-center font-label-lg text-label-lg text-secondary underline underline-offset-4 hover:text-primary"
                  >
                    {guide.label} on the blog
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
