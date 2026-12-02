import { Link } from 'react-router';
import { useInView } from '../hooks/useInView';
import AnimatedIcon from './AnimatedIcon';

export default function CTABanner() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      id="assessment"
      className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-primary text-on-primary relative overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto rounded-[16px] flex flex-col items-center text-center gap-space-md relative z-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-secondary-fixed text-on-secondary-fixed text-label-sm font-label-sm uppercase tracking-wider font-bold">
          <AnimatedIcon
            name="verified"
            animation="pulse"
            size={16}
            className="text-secondary"
            pulseLoop
          />
          <span>No Obligation Executive Audit</span>
        </span>

        <h2 className="font-display-lg text-display-lg font-bold max-w-3xl leading-tight break-words">
          Ready to Transform Your Society Management?
        </h2>

        <p className="font-body-xl text-body-xl text-on-primary-container max-w-2xl break-words">
          Book a confidential consultation with our senior advisory team. We review your current audit status, bylaw compliance, and pending member recoveries free of initial charge.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-space-md pt-space-xs">
          <Link
            to="/book-appointment"
            className="group inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-container hover:text-on-secondary-fixed text-on-secondary px-space-lg py-3.5 rounded-[8px] font-label-lg text-label-lg shadow-lg transition-all duration-200 min-h-[44px]"
          >
            <AnimatedIcon name="calendar_today" animation="bounce" size={20} />
            <span>Book Free Society Consultation</span>
          </Link>

          <a
            href="https://wa.me/919324114939"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-surface text-on-primary hover:text-primary px-space-lg py-3.5 rounded-[8px] font-label-lg text-label-lg shadow transition-all duration-200 min-h-[44px]"
          >
            <AnimatedIcon name="chat" animation="pop" size={20} className="text-champagne-light group-hover:text-secondary" />
            <span>Direct WhatsApp: +91 93241 14939</span>
          </a>
        </div>

        {/* Trust Row */}
        <div
          className={`flex flex-wrap items-center justify-center gap-space-lg pt-space-md text-on-primary-container text-body-sm font-body-sm ${
            isInView ? 'is-visible' : ''
          }`}
        >
          <span
            style={{ transitionDelay: '0ms' }}
            className={`flex items-center gap-1.5 anim-reveal ${isInView ? 'is-visible' : ''}`}
          >
            <AnimatedIcon
              name="verified_user"
              animation="shield"
              size={18}
              className="text-secondary-fixed"
              isVisible={isInView}
            />
            <span>Strictly Confidential Committee Review</span>
          </span>

          <span
            style={{ transitionDelay: '60ms' }}
            className={`flex items-center gap-1.5 anim-reveal ${isInView ? 'is-visible' : ''}`}
          >
            <AnimatedIcon
              name="schedule"
              animation="clock"
              size={18}
              className="text-secondary-fixed"
              isVisible={isInView}
            />
            <span>Immediate 24-Hour Dispatch</span>
          </span>

          <span
            style={{ transitionDelay: '120ms' }}
            className={`flex items-center gap-1.5 anim-reveal ${isInView ? 'is-visible' : ''}`}
          >
            <AnimatedIcon
              name="pin_drop"
              animation="pin"
              size={18}
              className="text-secondary-fixed"
              isVisible={isInView}
            />
            <span>Thane, Mumbai &amp; Navi Mumbai Coverage</span>
          </span>
        </div>
      </div>
    </section>
  );
}
