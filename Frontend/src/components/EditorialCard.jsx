import { Link } from 'react-router';
import SafeImage from './SafeImage';

const postDateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function EditorialMeta({ post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-label-md text-label-md">
      <span className="text-secondary font-semibold">{post.category}</span>
      <time dateTime={post.date} className="text-on-surface-variant">
        {postDateFormatter.format(new Date(post.date))}
      </time>
    </div>
  );
}

export default function EditorialCard({ post, basePath, itemLabel, featured = false }) {
  const Heading = featured ? 'h2' : 'h3';

  return (
    <article className="group rounded-[12px] border border-outline-variant/25 bg-surface shadow-sm hover:shadow-lg transition-shadow flex flex-col h-full min-w-0">
      <div className="p-space-xs pb-0">
        <div className={`relative overflow-hidden rounded-[8px] bg-surface-container ${featured ? 'aspect-[16/8]' : 'aspect-[16/9]'}`}>
          <SafeImage
            src={post.image}
            alt=""
            loading={featured ? 'eager' : 'lazy'}
            className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]"
          />
          {featured && (
            <span className="absolute top-3 left-3 rounded-[8px] bg-secondary-fixed text-on-secondary-fixed px-3 py-1 font-label-md text-label-md">
              Featured {itemLabel}
            </span>
          )}
        </div>
      </div>

      <div className={`flex flex-col flex-1 gap-space-sm ${featured ? 'p-space-md sm:p-space-lg' : 'p-space-md'}`}>
        <EditorialMeta post={post} />
        <Heading className={`text-primary ${featured ? 'font-headline-md text-headline-md' : 'font-headline-sm text-headline-sm'}`}>
          {post.title}
        </Heading>
        <p className="font-body-lg text-body-lg text-on-surface-variant">{post.summary}</p>
        <Link
          to={`${basePath}/${post.slug}`}
          aria-label={`Read ${itemLabel}: ${post.title}`}
          className="inline-flex self-start items-center mt-auto min-h-[44px] font-label-lg text-label-lg text-secondary underline underline-offset-4 hover:text-primary transition-colors"
        >
          Read {itemLabel}
        </Link>
      </div>
    </article>
  );
}
