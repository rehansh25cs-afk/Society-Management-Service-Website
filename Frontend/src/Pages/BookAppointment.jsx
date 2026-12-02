import { useEffect } from 'react';
import { Link } from 'react-router';
import AnimatedIcon from '../components/AnimatedIcon';
import AppointmentForm from '../components/AppointmentForm';
import { contactDetails } from '../data/contact';

const consultationAgenda = [
  'Explain what your committee needs help with.',
  'Discuss practical next steps for the society.',
  'Find out what support is available if you need it.',
];

export default function BookAppointment() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <section className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface-container-low">
      <div className="max-w-[1360px] mx-auto grid gap-space-xl lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 min-w-0 flex flex-col items-start gap-space-md">
          <span className="inline-flex items-center gap-2 rounded-[8px] bg-secondary-fixed text-on-secondary-fixed px-3 py-1 font-label-md text-label-md">
            <AnimatedIcon name="schedule" size={16} />
            Free 30-minute consultation
          </span>
          <h1 className="font-display-lg text-display-lg text-primary tracking-tight">
            Book a <span className="text-secondary italic font-serif">society consultation</span>
          </h1>
          <p className="font-body-xl text-body-xl text-on-surface-variant max-w-xl">
            Speak with our advisory team about a housing society concern, from maintenance billing and
            resident communication to meetings and records.
          </p>

          <div className="w-full rounded-[12px] border border-outline-variant/25 bg-surface p-space-md sm:p-space-lg shadow-sm flex flex-col gap-space-md">
            <h2 className="font-headline-sm text-headline-sm text-primary">What we’ll cover</h2>
            <ul className="flex flex-col gap-space-sm">
              {consultationAgenda.map((item) => (
                <li key={item} className="flex items-start gap-2 font-body-lg text-body-lg text-on-surface-variant">
                  <AnimatedIcon name="check_circle" size={18} className="mt-1 text-secondary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-x-space-md">
            <a
              href={contactDetails.phoneUrl}
              className="group inline-flex items-center gap-2 min-h-[44px] font-label-lg text-label-lg text-secondary underline underline-offset-4 hover:text-primary"
            >
              <AnimatedIcon name="call" animation="lift" size={18} />
              Call {contactDetails.displayPhone}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center min-h-[44px] font-label-lg text-label-lg text-secondary underline underline-offset-4 hover:text-primary"
            >
              Other ways to reach us
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0">
          <AppointmentForm />
        </div>
      </div>
    </section>
  );
}
