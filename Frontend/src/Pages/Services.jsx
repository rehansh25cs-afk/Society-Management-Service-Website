import AnimatedIcon from '../components/AnimatedIcon';
import PageContents from '../components/PageContents';
import PageIntro from '../components/PageIntro';
import SafeImage from '../components/SafeImage';
import { servicesData } from '../data/services';

const serviceLinks = servicesData.map(({ id, title }) => ({ id, label: title }));

export default function Services() {
  return (
    <>
      <PageIntro
        heading="Specialist housing"
        accent="society services"
        description="Get help with a specific task, such as preparing for an annual general meeting, or arrange ongoing support for your committee’s accounts, records, and administration."
        action={{ to: '/book-appointment', label: 'Discuss your society’s needs' }}
        secondaryAction={{ to: '/contact', label: 'Contact the office' }}
      >
        <PageContents title="Jump to a service" items={serviceLinks} />
      </PageIntro>

      <section aria-labelledby="service-list-title" className="bg-surface px-gutter-mobile py-space-xl sm:px-gutter">
        <div className="mx-auto flex max-w-container flex-col gap-space-lg">
          <h2 id="service-list-title" className="font-headline-xl text-headline-xl text-primary">What we can help with</h2>
          <div className="grid gap-space-md md:grid-cols-2 xl:grid-cols-3">
            {servicesData.map((service) => (
              <article
                key={service.id}
                id={service.id}
                tabIndex={-1}
                aria-labelledby={`${service.id}-title`}
                className="flex min-w-0 scroll-mt-24 flex-col rounded-[12px] border border-outline-variant/35 bg-surface-container-low shadow-sm"
              >
                <div className="m-space-xs aspect-[16/9] overflow-hidden rounded-[8px] bg-surface-container">
                  <SafeImage src={service.image} alt="" className="h-full w-full" />
                </div>
                <div className="flex flex-1 flex-col gap-space-sm p-space-md">
                  <h3 id={`${service.id}-title`} className="font-headline-md text-headline-md text-primary">{service.title}</h3>
                  <ul className="list-disc space-y-1 pl-5 font-body-lg text-body-lg text-on-surface-variant marker:text-secondary">
                    {service.support.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <a
                    href={service.href}
                    aria-label={`${service.ctaLabel} by phone`}
                    className="mt-auto inline-flex min-h-[44px] self-start items-center gap-2 font-label-lg text-label-lg text-secondary underline underline-offset-4 hover:text-primary"
                  >
                    <AnimatedIcon name="call" size={17} />
                    {service.ctaLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
