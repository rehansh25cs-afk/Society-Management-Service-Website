import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';

export default function PageIntro({ heading, accent, description, action, secondaryAction, children }) {
  const { hash, key } = useLocation();

  useEffect(() => {
    const section = document.getElementById(hash.slice(1));
    if (section) {
      section.focus({ preventScroll: true });
      section.scrollIntoView({ block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [hash, key]);

  return (
    <section className="w-full bg-surface-container-low px-gutter-mobile py-space-xl sm:px-gutter">
      <div className="mx-auto grid max-w-container items-center gap-space-xl lg:grid-cols-12">
        <div className="flex min-w-0 flex-col items-start gap-space-md lg:col-span-7">
          <h1 className="max-w-2xl font-display-lg text-display-lg tracking-tight text-primary">
            {heading}{' '}
            <span className="font-serif italic text-secondary">{accent}</span>
          </h1>
          <p className="max-w-xl font-body-xl text-body-xl text-on-surface-variant">{description}</p>
          <div className="flex flex-wrap items-center gap-x-space-md gap-y-space-sm">
            <Link
              to={action.to}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-primary px-space-md py-3 font-label-lg text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary-container"
            >
              {action.label}
            </Link>
            {secondaryAction && (
              <Link
                to={secondaryAction.to}
                className="inline-flex min-h-[44px] items-center font-label-lg text-label-lg text-secondary underline underline-offset-4 hover:text-primary"
              >
                {secondaryAction.label}
              </Link>
            )}
          </div>
        </div>
        <div className="min-w-0 lg:col-span-5">{children}</div>
      </div>
    </section>
  );
}
