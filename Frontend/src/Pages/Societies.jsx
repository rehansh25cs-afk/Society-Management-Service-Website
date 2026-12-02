import buildingsImage from '../assets/images/service-conveyance.jpg';
import AnimatedIcon from '../components/AnimatedIcon';
import PageIntro from '../components/PageIntro';
import SafeImage from '../components/SafeImage';
import { operationalHubsData } from '../data/hubs';
import { societiesServedData } from '../data/societies';

const societyProfiles = [
  {
    title: 'Small and mid-sized societies',
    icon: 'home_work',
    description: 'Volunteer committees can get help with recurring work such as applying maintenance payments, organizing vouchers and registers, and preparing meeting notices and minutes.',
  },
  {
    title: 'Large societies and complexes',
    icon: 'domain',
    description: 'Committees and on-site managers can bring in additional support for audits, general body meetings, and issues that require document review or coordination across buildings.',
  },
];

export default function Societies() {
  return (
    <>
      <PageIntro
        heading="Societies"
        accent="we serve"
        description="We work with cooperative housing societies across Thane, Mumbai, and Navi Mumbai, from single-building societies run by volunteers to larger complexes with their own managers."
        action={{ to: '/book-appointment', label: 'Discuss your society’s needs' }}
        secondaryAction={{ to: '/services', label: 'Explore our services' }}
      >
        <div className="rounded-[12px] border border-outline-variant/25 bg-surface p-space-xs shadow-md">
          <div className="aspect-[16/9] overflow-hidden rounded-[8px] bg-surface-container">
            <SafeImage src={buildingsImage} alt="" loading="eager" className="h-full w-full" />
          </div>
        </div>
      </PageIntro>

      <section aria-labelledby="society-types-title" className="bg-surface px-gutter-mobile py-space-xl sm:px-gutter">
        <div className="mx-auto flex max-w-container flex-col gap-space-md">
          <h2 id="society-types-title" className="font-headline-xl text-headline-xl text-primary">Support for different society sizes</h2>
          <div className="grid gap-space-md md:grid-cols-2">
            {societyProfiles.map(({ title, icon, description }) => (
              <article key={title} className="rounded-[12px] border border-outline-variant/35 bg-surface-container-low p-space-md shadow-sm sm:p-space-lg">
                <span className="mb-space-md inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-secondary-fixed text-on-secondary-fixed">
                  <AnimatedIcon name={icon} size={22} />
                </span>
                <h3 className="font-headline-md text-headline-md text-primary">{title}</h3>
                <p className="mt-space-sm max-w-xl font-body-lg text-body-lg text-on-surface-variant">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="selected-societies" className="bg-surface-container-low px-gutter-mobile py-space-xl sm:px-gutter">
        <div className="mx-auto grid max-w-container gap-space-xl lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 id="selected-societies" className="font-headline-lg text-headline-lg text-primary">Some of the societies we serve</h2>
            <ul className="mt-space-md grid gap-space-sm sm:grid-cols-2">
              {societiesServedData.map(({ name, location }) => (
                <li key={name} className="flex items-center gap-space-sm rounded-[8px] border border-outline-variant/35 bg-surface p-space-sm">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-surface-container text-secondary">
                    <AnimatedIcon name="apartment" size={20} />
                  </span>
                  <div>
                    <p className="font-label-lg text-label-lg text-primary">{name}</p>
                    <p className="font-body-md text-body-md text-on-surface-variant">{location}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <aside aria-labelledby="service-areas" className="lg:col-span-4">
            <h2 id="service-areas" className="font-headline-lg text-headline-lg text-primary">Areas we cover</h2>
            <ul className="mt-space-md flex flex-wrap gap-space-sm">
              {operationalHubsData.map((hub) => (
                <li key={hub} className="rounded-[8px] border border-outline-variant/35 bg-surface px-3 py-2 font-label-lg text-label-lg text-primary">
                  {hub}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
