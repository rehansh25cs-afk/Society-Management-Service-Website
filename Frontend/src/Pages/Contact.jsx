import { useEffect } from 'react';
import { Link } from 'react-router';
import advisoryImage from '../assets/images/service-registration.jpg';
import AnimatedIcon from '../components/AnimatedIcon';
import SafeImage from '../components/SafeImage';
import { contactDetails } from '../data/contact';

const { displayPhone, phoneUrl, whatsappUrl, email, address, mapsUrl, officeHours } = contactDetails;

const contactChannels = [
  { title: 'Call the office', icon: 'call', href: phoneUrl, label: displayPhone },
  { title: 'Chat on WhatsApp', icon: 'chat', href: whatsappUrl, label: displayPhone },
  { title: 'Email the advisory team', icon: 'mail', href: `mailto:${email}`, label: email },
];

const questions = [
  {
    question: 'Which areas do you serve?',
    answer: 'We work with housing societies in Thane, Mumbai, and Navi Mumbai.',
  },
  {
    question: 'What can I ask about in a consultation?',
    answer: 'You can discuss a specific concern about society administration, accounts, meetings, or compliance and talk through possible next steps.',
  },
  {
    question: 'What should I have ready before I get in touch?',
    answer: 'Start with your society name, location, and a short description of what the committee needs help with.',
  },
];

export default function Contact() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <>
      <section className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface-container-low">
        <div className="max-w-[1360px] mx-auto grid gap-space-xl lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 min-w-0 flex flex-col items-start gap-space-md">
            <h1 className="font-display-lg text-display-lg text-primary tracking-tight max-w-2xl">
              Contact <span className="text-secondary italic font-serif">Puranik &amp; Associates</span>
            </h1>
            <p className="font-body-xl text-body-xl text-on-surface-variant max-w-xl">
              Speak with our Thane West advisory team about housing society management, accounting, and committee support.
            </p>
            <Link
              to="/book-appointment"
              className="inline-flex items-center justify-center min-h-[44px] rounded-[8px] bg-primary hover:bg-primary-container text-on-primary px-space-md py-3 font-label-lg text-label-lg shadow-sm transition-colors"
            >
              Book a consultation
            </Link>
          </div>
          <div className="lg:col-span-5 min-w-0 rounded-[12px] border border-outline-variant/25 bg-surface p-space-xs shadow-md">
            <div className="aspect-[16/9] overflow-hidden rounded-[8px] bg-surface-container">
              <SafeImage src={advisoryImage} alt="" loading="eager" className="h-full w-full" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-channels" className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface">
        <div className="max-w-[1360px] mx-auto flex flex-col gap-space-md">
          <h2 id="contact-channels" className="font-headline-xl text-headline-xl text-primary">Get in touch</h2>
          <div className="grid gap-space-md md:grid-cols-3">
            {contactChannels.map(({ title, icon, href, label }) => (
              <a
                key={title}
                href={href}
                className="group min-w-0 rounded-[12px] border border-outline-variant/25 bg-surface-container-low p-space-md sm:p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col items-start gap-space-sm"
              >
                <span className="flex items-center justify-center w-11 h-11 rounded-[8px] bg-secondary-fixed text-on-secondary-fixed">
                  <AnimatedIcon name={icon} animation="lift" size={22} />
                </span>
                <h3 className="font-headline-sm text-headline-sm text-primary">{title}</h3>
                <span className="font-body-lg text-body-lg text-secondary underline underline-offset-4 wrap-anywhere">
                  {label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface-container-low">
        <div className="max-w-[1360px] mx-auto grid gap-space-lg lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 bg-surface rounded-[12px] border border-outline-variant/25 p-space-md sm:p-space-lg shadow-sm flex flex-col gap-space-md">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary">Visit our office</h2>
              <address className="mt-space-xs not-italic font-body-lg text-body-lg text-on-surface-variant">
                {address}
              </address>
              <a
                href={mapsUrl}
                className="group inline-flex items-center gap-2 min-h-[44px] font-label-lg text-label-lg text-secondary underline underline-offset-4 hover:text-primary"
              >
                <AnimatedIcon name="location_on" animation="lift" size={18} />
                Get directions
              </a>
            </div>
            <div className="border-t border-outline-variant/40 pt-space-md">
              <h3 className="font-headline-sm text-headline-sm text-primary">Office hours <span className="font-label-md text-label-md">(IST)</span></h3>
              <dl className="mt-space-sm flex flex-col gap-space-sm font-body-lg text-body-lg">
                {officeHours.map(({ days, hours }) => (
                  <div key={days} className="flex flex-wrap justify-between gap-x-space-md">
                    <dt className="text-primary">{days}</dt>
                    <dd className="text-on-surface-variant">{hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <h2 className="font-headline-lg text-headline-lg text-primary">Common questions</h2>
            {questions.map(({ question, answer }) => (
              <details key={question} className="rounded-[12px] border border-outline-variant/25 bg-surface px-space-md shadow-sm">
                <summary className="min-h-[44px] py-3 cursor-pointer font-label-lg text-label-lg text-primary hover:text-secondary">
                  {question}
                </summary>
                <p className="pb-space-md font-body-lg text-body-lg text-on-surface-variant">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
