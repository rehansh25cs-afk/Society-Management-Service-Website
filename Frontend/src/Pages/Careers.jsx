import { useEffect } from 'react';
import teamImage from '../assets/images/service-agm.jpg';
import AnimatedIcon from '../components/AnimatedIcon';
import CareerRoleCard from '../components/CareerRoleCard';
import SafeImage from '../components/SafeImage';
import { careerRolesData } from '../data/careers';

export default function Careers() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <>
      <section className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface-container-low">
        <div className="max-w-[1360px] mx-auto grid gap-space-xl lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 min-w-0 flex flex-col items-start gap-space-md">
            <span className="rounded-[8px] bg-secondary-fixed text-on-secondary-fixed px-3 py-1 font-label-md text-label-md">
              Careers at Puranik &amp; Associates
            </span>
            <h1 className="font-display-lg text-display-lg text-primary tracking-tight max-w-2xl">
              Build a career in{' '}
              <span className="text-secondary italic font-serif">housing society consultancy</span>
            </h1>
            <p className="font-body-xl text-body-xl text-on-surface-variant max-w-xl">
              Help housing society committees across Thane, Mumbai, and Navi Mumbai keep their
              accounts in order, communicate with residents, and manage the work that keeps buildings running.
            </p>
            <a
              href="#career-roles"
              className="inline-flex items-center justify-center min-h-[44px] rounded-[8px] bg-primary hover:bg-primary-container text-on-primary px-space-md py-3 font-label-lg text-label-lg shadow-sm transition-colors"
            >
              Explore sample roles
            </a>
          </div>

          <div className="lg:col-span-5 min-w-0 rounded-[12px] border border-outline-variant/25 bg-surface p-space-xs shadow-md">
            <div className="aspect-[16/10] overflow-hidden rounded-[8px] bg-surface-container">
              <SafeImage src={teamImage} alt="" loading="eager" className="h-full w-full" />
            </div>
          </div>
        </div>
      </section>

      <section
        id="career-roles"
        aria-labelledby="career-roles-title"
        className="w-full scroll-mt-20 px-gutter-mobile sm:px-gutter py-space-xl bg-surface"
      >
        <div className="max-w-[1360px] mx-auto flex flex-col gap-space-lg">
          <header className="flex flex-col gap-space-xs">
            <h2 id="career-roles-title" className="font-headline-xl text-headline-xl text-primary">
              Explore roles by team
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Sample role profiles show what the work looks like across advisory, finance, and operations.
            </p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-start gap-space-md">
            {careerRolesData.map((role) => <CareerRoleCard key={role.id} role={role} />)}
          </div>
        </div>
      </section>

      <section className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-primary text-on-primary">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <h2 className="font-headline-xl text-headline-xl">Careers enquiries</h2>
            <p className="font-body-lg text-body-lg text-on-primary/80">
              Ask the team about current opportunities in housing society consultancy.
            </p>
          </div>
          <a
            href="mailto:enquiry@puranikassociates.com?subject=Careers%20enquiry"
            className="group inline-flex self-start sm:self-center items-center justify-center gap-2 shrink-0 min-h-[44px] rounded-[8px] bg-secondary-fixed hover:bg-secondary-container text-on-secondary-fixed px-space-md py-3 font-label-lg text-label-lg shadow-sm transition-colors"
          >
            <AnimatedIcon name="mail" animation="lift" size={20} />
            Email the team
          </a>
        </div>
      </section>
    </>
  );
}
