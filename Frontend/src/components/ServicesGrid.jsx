import { servicesData } from '../data/services';
import { useInView } from '../hooks/useInView';
import AnimatedIcon from './AnimatedIcon';
import SafeImage from './SafeImage';

export default function ServicesGrid() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      id="services"
      className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface"
    >
      <div className="max-w-[1360px] mx-auto flex flex-col gap-space-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="max-w-2xl flex flex-col gap-space-xs min-w-0">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
              End-to-End Governance Suite
            </span>
            <h2 className="font-headline-xl text-headline-xl text-primary font-bold break-words">
              Specialist Housing Society Services
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant break-words">
              Calibrated legal and managerial solutions tailored specifically for Maharashtra cooperative housing societies.
            </p>
          </div>
          <a
            href="#assessment"
            className="group inline-flex items-center gap-1.5 text-secondary hover:underline font-label-lg text-label-lg shrink-0 min-h-[44px]"
          >
            <span>Inquire About Bespoke Retainers</span>
            <AnimatedIcon name="chevron_right" animation="slide" size={18} />
          </a>
        </div>

        {/* 6-Card Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md mt-space-xs">
          {servicesData.map((service, idx) => (
            <article
              key={service.id}
              style={{ transitionDelay: `${idx * 60}ms` }}
              className={`bg-surface-container-low rounded-[12px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col border border-outline-variant/20 min-w-0 anim-reveal ${
                isInView ? 'is-visible' : ''
              }`}
            >
              <div className="p-space-xs pb-0">
                <div className="aspect-[16/10] w-full overflow-hidden relative rounded-[8px] bg-[#F4F3EE]">
                  <SafeImage
                    src={service.image}
                    srcSet={`${service.image} 1x, ${service.image} 2x`}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="relative z-0 w-full h-full group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 z-10 bg-primary/15 group-hover:bg-transparent transition-colors pointer-events-none" />
                  <span
                    className={`absolute top-3 left-3 z-20 ${service.badgeStyle} text-[10px] font-bold px-2.5 py-1 rounded-[8px] uppercase tracking-wider`}
                  >
                    {service.badge}
                  </span>
                </div>
              </div>

              <div className="p-space-md flex flex-col flex-1 justify-between gap-space-md min-w-0">
                <div className="min-w-0">
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold break-words">
                    {service.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 break-words">
                    {service.description}
                  </p>
                </div>

                <a
                  href={service.href}
                  className="inline-flex items-center gap-1 text-label-md font-label-md text-primary group-hover:text-secondary transition-colors min-h-[44px]"
                >
                  <span>{service.ctaLabel}</span>
                  <AnimatedIcon name="arrow_forward" animation="slide" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
