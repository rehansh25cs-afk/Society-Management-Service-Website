import { useCountUp } from '../hooks/useCountUp';
import { useInView } from '../hooks/useInView';
import AnimatedIcon from './AnimatedIcon';
import VerificationLedger from './VerificationLedger';

export default function Hero() {
  const [heroRef, isInView] = useInView({ threshold: 0.1 });

  const ratingCount = useCountUp(4.9, isInView, 800, 1);
  const activeCount = useCountUp(25, isInView, 850, 0);
  const servedCount = useCountUp(50, isInView, 900, 0);
  const yearsCount = useCountUp(11, isInView, 800, 0);

  return (
    <section
      ref={heroRef}
      className="relative w-full bg-surface-container-low px-gutter-mobile sm:px-gutter py-space-xl overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center relative z-10">
        {/* Left Hero Column (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-space-md min-w-0">
          {/* Dual Regulatory Badge */}
          <div className="inline-flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-secondary-fixed text-on-secondary-fixed text-label-sm font-label-sm uppercase tracking-wider shadow-sm">
              <AnimatedIcon
                name="verified"
                animation="pulse"
                size={15}
                className="text-secondary"
                pulseLoop
              />
              <span>Maharashtra Co-Operative Societies Act Specialists</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-surface-container text-on-surface-variant text-label-sm font-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-champagne shrink-0" />
              <span>Thane · Mumbai · Navi Mumbai</span>
            </span>
          </div>

          {/* Headline & Subtitle */}
          <h1 className="font-display-lg text-display-lg text-primary tracking-tight font-bold mt-1 break-words">
            Housing Society Management,{' '}
            <span className="text-secondary italic font-serif">Reimagined.</span>
          </h1>
          <p className="font-body-xl text-body-xl text-on-surface-variant max-w-2xl break-words">
            Empowering Managing Committees with institutional-grade statutory governance, flawless MCS Act 1960 compliance, automated accounting, and verified dispute resolution across Maharashtra.
          </p>

          {/* CTA Cluster */}
          <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
            <a
              href="#assessment"
              className="group inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-on-primary px-space-md py-3 rounded-[8px] font-label-lg text-label-lg shadow-md transition-all duration-200 hover:-translate-y-0.5 min-h-[44px]"
            >
              <AnimatedIcon
                name="assignment_turned_in"
                animation="lift"
                size={18}
                className="text-secondary-fixed"
              />
              <span>Book Free Consultation</span>
            </a>

            <a
              href="https://wa.me/919324114939"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-surface-container-highest hover:bg-surface-container text-primary px-space-md py-3 rounded-[8px] font-label-lg text-label-lg shadow-sm transition-all duration-200 min-h-[44px]"
            >
              <AnimatedIcon name="chat" animation="pop" size={18} className="text-secondary" />
              <span>WhatsApp Us</span>
            </a>

            <a
              href="tel:+919324114939"
              className="group inline-flex items-center gap-1.5 text-on-surface font-label-lg text-label-lg px-2 py-3 hover:text-secondary transition-colors min-h-[44px]"
            >
              <AnimatedIcon name="call" animation="lift" size={18} className="text-secondary" />
              <span>+91 93241 14939</span>
            </a>
          </div>

          {/* 4 Metric Counters Strip (2x2 on mobile, 4 cols on sm+) */}
          <div
            className={`grid grid-cols-2 sm:grid-cols-4 gap-space-sm pt-space-md ${
              isInView ? 'is-visible' : ''
            }`}
          >
            <div className="bg-surface p-space-sm rounded-[12px] shadow-sm flex flex-col border border-outline-variant/20">
              <div className="flex items-center gap-1">
                <span className="font-headline-lg text-headline-lg text-primary font-bold tabular-nums">
                  {ratingCount.toFixed(1)}
                </span>
                <AnimatedIcon
                  name="star"
                  animation="star"
                  size={20}
                  className="text-champagne"
                  filled
                  isVisible={isInView}
                  delay={60}
                />
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Google Reviews
              </span>
            </div>

            <div className="bg-surface p-space-sm rounded-[12px] shadow-sm flex flex-col border border-outline-variant/20">
              <span className="font-headline-lg text-headline-lg text-primary font-bold tabular-nums">
                {activeCount}+
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Active Societies
              </span>
            </div>

            <div className="bg-surface p-space-sm rounded-[12px] shadow-sm flex flex-col border border-outline-variant/20">
              <span className="font-headline-lg text-headline-lg text-primary font-bold tabular-nums">
                {servedCount}+
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Societies Served
              </span>
            </div>

            <div className="bg-surface p-space-sm rounded-[12px] shadow-sm flex flex-col border border-outline-variant/20">
              <span className="font-headline-lg text-headline-lg text-primary font-bold tabular-nums">
                {yearsCount}+
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Years Experience
              </span>
            </div>
          </div>
        </div>

        {/* Right Governance Status / Verification Preview Card (5 Cols) */}
        <VerificationLedger />
      </div>
    </section>
  );
}
