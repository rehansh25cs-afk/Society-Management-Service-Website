import { Link } from 'react-router';
import meetingImage from '../assets/images/service-agm.jpg';
import AnimatedIcon from '../components/AnimatedIcon';
import PageIntro from '../components/PageIntro';
import SafeImage from '../components/SafeImage';
import { contactDetails } from '../data/contact';

const advisoryApproach = [
  {
    icon: 'chat',
    title: 'Start with the committee’s concern',
    description: 'Tell us what your committee is working through, when a decision is due, and which records are available.',
  },
  {
    icon: 'fact_check',
    title: 'Review the records',
    description: 'Together we identify the relevant documents, the gaps that need attention, and the next steps your committee can take.',
  },
  {
    icon: 'assignment_turned_in',
    title: 'Put the next steps into practice',
    description: 'We can support a specific project, such as preparing for an audit or a meeting, or help with recurring administration and accounts.',
  },
];

export default function About() {
  return (
    <>
      <PageIntro
        heading="About"
        accent="Puranik & Associates"
        description="We help cooperative housing society committees in Thane, Mumbai, and Navi Mumbai manage their accounts, meetings, records, and compliance."
        action={{ to: '/services', label: 'Explore our services' }}
        secondaryAction={{ to: '/contact', label: 'Contact the team' }}
      >
        <div className="rounded-[12px] border border-outline-variant/25 bg-surface p-space-xs shadow-md">
          <div className="aspect-[16/9] overflow-hidden rounded-[8px] bg-surface-container">
            <SafeImage src={meetingImage} alt="" loading="eager" className="h-full w-full" />
          </div>
        </div>
      </PageIntro>

      <section aria-labelledby="advisory-approach" className="bg-surface px-gutter-mobile py-space-xl sm:px-gutter">
        <div className="mx-auto grid max-w-container gap-space-xl lg:grid-cols-12">
          <div className="flex flex-col gap-space-sm lg:col-span-5">
            <h2 id="advisory-approach" className="font-headline-xl text-headline-xl text-primary">How we work with committees</h2>
            <p className="max-w-lg font-body-lg text-body-lg text-on-surface-variant">
              Committee members balance day-to-day requests with decisions about budgets, records, and upkeep.
              We help them gather the information they need, work through those decisions, and document what happens next.
            </p>
          </div>
          <ol className="flex flex-col gap-space-sm lg:col-span-7">
            {advisoryApproach.map(({ icon, title, description }) => (
              <li key={title} className="flex items-start gap-space-md rounded-[12px] border border-outline-variant/35 bg-surface-container-low p-space-md sm:p-space-lg">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-secondary-fixed text-on-secondary-fixed">
                  <AnimatedIcon name={icon} size={20} />
                </span>
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-primary">{title}</h3>
                  <p className="mt-1 font-body-lg text-body-lg text-on-surface-variant">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="thane-office" className="bg-surface-container-low px-gutter-mobile py-space-xl sm:px-gutter">
        <div className="mx-auto flex max-w-container flex-wrap items-center justify-between gap-space-md">
          <div>
            <h2 id="thane-office" className="font-headline-lg text-headline-lg text-primary">Our Thane West office</h2>
            <address className="mt-space-xs font-body-lg text-body-lg not-italic text-on-surface-variant">
              {contactDetails.address}
            </address>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-[44px] items-center font-label-lg text-label-lg text-secondary underline underline-offset-4 hover:text-primary"
          >
            See office hours and directions
          </Link>
        </div>
      </section>
    </>
  );
}
