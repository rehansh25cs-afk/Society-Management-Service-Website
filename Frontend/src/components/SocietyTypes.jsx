import { useInView } from '../hooks/useInView';
import AnimatedIcon from './AnimatedIcon';

const largeComplexPoints = [
  'Independent statutory audit supervision & DDR representation',
  'Deemed conveyance title dispute redressal & developer notice filings',
  'Section 101 recovery warrant assistance for long-standing defaulters',
  'Complex redevelopment advisory, tender evaluations & DA drafting',
];

const smallSocietyPoints = [
  'Automated monthly maintenance billing & GST compliance',
  'Mandatory Annual General Meeting (AGM) notice & minuting drafts',
  'Bylaw interpretation & dispute mitigation without escalating costs',
  'Affordable retainer packages designed specifically for 12 to 80 unit buildings',
];

export default function SocietyTypes() {
  const [ref, isInView] = useInView({ threshold: 0.15 });

  return (
    <section ref={ref} className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface">
      <div className="max-w-[1360px] mx-auto flex flex-col gap-space-lg">
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-space-xs">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
            Targeted Advisory Modules
          </span>
          <h2 className="font-headline-xl text-headline-xl text-primary font-bold break-words">
            Which Type of Society Are You?
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant break-words">
            Whether you run an expansive multi-tower complex or a tight-knit residential block, we provide calibrated governance that fits your scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg mt-space-sm">
          {/* Card 1: Large Complex */}
          <div className="bg-surface-container-low rounded-[12px] p-space-md sm:p-space-lg shadow-md flex flex-col justify-between relative group hover:shadow-xl transition-all duration-300 border border-outline-variant/25 min-w-0">
            <div className="absolute top-0 inset-x-0 h-1 bg-primary rounded-t-[12px]" />
            <div>
              <div className="flex items-center justify-between gap-2 mb-space-sm">
                <span className="px-2.5 py-1 rounded-[8px] bg-primary-container text-on-primary text-label-sm font-label-sm">
                  Large Complex / 100+ Flats
                </span>
                <AnimatedIcon
                  name="domain"
                  animation="windows"
                  size={28}
                  className="text-primary"
                />
              </div>

              <h3 className="font-headline-md text-headline-md text-primary font-bold break-words">
                Already Have a Full-Time Manager? You Still Need Us.
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs break-words">
                On-site managers excel at day-to-day tickets but lack legal standing to handle MCS Act audits, developer negotiations, and high-stakes general body resolutions.
              </p>

              <ul className="flex flex-col gap-space-xs mt-space-md">
                {largeComplexPoints.map((point, idx) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-on-surface font-body-md text-body-md"
                  >
                    <AnimatedIcon
                      name="check_circle"
                      animation="draw"
                      size={20}
                      className="text-secondary mt-0.5"
                      isVisible={isInView}
                      delay={idx * 60}
                    />
                    <span className="min-w-0 break-words">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-space-lg pt-space-md">
              <a
                href="#services"
                className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-on-primary py-3 px-4 rounded-[8px] font-label-lg text-label-lg shadow-sm transition-all duration-200 min-h-[44px]"
              >
                <span>Explore Advisory Services</span>
                <AnimatedIcon name="arrow_forward" animation="slide" size={18} />
              </a>
            </div>
          </div>

          {/* Card 2: Small/Medium Society */}
          <div className="bg-surface-container-low rounded-[12px] p-space-md sm:p-space-lg shadow-md flex flex-col justify-between relative group hover:shadow-xl transition-all duration-300 border border-outline-variant/25 min-w-0">
            <div className="absolute top-0 inset-x-0 h-1 bg-champagne rounded-t-[12px]" />
            <div>
              <div className="flex items-center justify-between gap-2 mb-space-sm">
                <span className="px-2.5 py-1 rounded-[8px] bg-secondary-fixed text-on-secondary-fixed text-label-sm font-label-sm">
                  Small &amp; Medium CHS / Under 100 Flats
                </span>
                <AnimatedIcon
                  name="apartment"
                  animation="windows"
                  size={28}
                  className="text-secondary"
                />
              </div>

              <h3 className="font-headline-md text-headline-md text-primary font-bold break-words">
                Don&apos;t Overpay for Management Your Society Doesn&apos;t Need.
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs break-words">
                Avoid draining society reserves on unnecessary overhead. Get an outsourced, institutional back-office that keeps books immaculately balanced without paying full-time executive salaries.
              </p>

              <ul className="flex flex-col gap-space-xs mt-space-md">
                {smallSocietyPoints.map((point, idx) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-on-surface font-body-md text-body-md"
                  >
                    <AnimatedIcon
                      name="check_circle"
                      animation="draw"
                      size={20}
                      className="text-secondary mt-0.5"
                      isVisible={isInView}
                      delay={idx * 60}
                    />
                    <span className="min-w-0 break-words">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-space-lg pt-space-md">
              <a
                href="https://wa.me/919324114939"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-secondary hover:bg-on-secondary-container text-on-secondary py-3 px-4 rounded-[8px] font-label-lg text-label-lg shadow-sm transition-all duration-200 min-h-[44px]"
              >
                <AnimatedIcon name="assessment" animation="lift" size={18} />
                <span>Get Free Assessment · WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
