import { Link } from 'react-router';
import { societiesServedData, testimonialData } from '../data/societies';
import { useInView } from '../hooks/useInView';
import AnimatedIcon from './AnimatedIcon';

export default function SocietiesServed() {
  const [ref, isInView] = useInView({ threshold: 0.15 });

  return (
    <section
      ref={ref}
      className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface-container-low"
    >
      <div className="max-w-[1360px] mx-auto flex flex-col gap-space-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
          <div className="min-w-0">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
              Institutional Footprint
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary font-bold break-words">
              Societies We Proudly Serve
            </h2>
          </div>
          <Link
            to="/societies"
            className="group inline-flex items-center gap-1 text-secondary font-label-lg text-label-lg hover:underline shrink-0 min-h-[44px]"
          >
            <span>See who we work with</span>
            <AnimatedIcon name="arrow_forward" animation="slide" size={18} />
          </Link>
        </div>

        {/* 8 Trusted Society Badges (4 cols desktop, 2 cols mobile/tablet) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-space-sm">
          {societiesServedData.map((society, idx) => (
            <div
              key={society.name}
              style={{ transitionDelay: `${idx * 60}ms` }}
              className={`group bg-surface p-space-sm rounded-[12px] shadow-sm flex items-center gap-space-sm hover:bg-surface-container transition-all border border-outline-variant/20 min-w-0 anim-reveal ${
                isInView ? 'is-visible' : ''
              }`}
            >
              <div className="w-10 h-10 rounded-[12px] bg-surface-container-low flex items-center justify-center shrink-0">
                <AnimatedIcon
                  name="apartment"
                  animation="windows"
                  size={22}
                  className="text-secondary"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label-md text-label-md text-primary font-semibold truncate">
                  {society.name}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                  {society.location}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Member Feedback / Testimonial Dossier */}
        <div className="bg-surface rounded-[12px] p-space-md sm:p-space-lg shadow-md relative overflow-hidden mt-space-sm border border-outline-variant/25">
          <div className="absolute top-0 inset-x-0 h-1 bg-champagne" />
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-space-md items-center ${
              isInView ? 'is-visible' : ''
            }`}
          >
            <div className="lg:col-span-4 flex flex-col gap-space-xs min-w-0">
              <div className="flex items-center gap-1 text-champagne" aria-label="5 out of 5 stars">
                {Array.from({ length: testimonialData.rating }).map((_, idx) => (
                  <AnimatedIcon
                    key={idx}
                    name="star"
                    animation="star"
                    size={20}
                    filled
                    isVisible={isInView}
                    delay={idx * 60}
                  />
                ))}
              </div>
              <span className="font-headline-sm text-headline-sm text-primary font-bold">
                {testimonialData.headline}
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                {testimonialData.source}
              </span>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-space-xs min-w-0">
              <p className="font-body-lg text-body-lg text-on-surface italic break-words">
                {testimonialData.quote}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-space-xs">
                <div className="flex flex-col min-w-0">
                  <span className="font-label-lg text-label-lg text-primary font-bold">
                    {testimonialData.author}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {testimonialData.role}
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-[8px] bg-surface-container text-primary font-label-sm text-label-sm shrink-0">
                  {testimonialData.badge}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
