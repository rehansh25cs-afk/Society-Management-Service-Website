import { dilemmasData } from '../data/dilemmas';
import { useInView } from '../hooks/useInView';
import AnimatedIcon from './AnimatedIcon';

export default function Dilemmas() {
  const [ref, isInView] = useInView({ threshold: 0.15 });

  return (
    <section ref={ref} className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface">
      <div className="max-w-[1360px] mx-auto flex flex-col gap-space-xl">
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-space-xs">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
            FROM CHAOS TO STABILITY
          </span>
          <h2 className="font-display-lg text-headline-xl md:text-display-lg text-primary font-bold tracking-tight text-center break-words">
            Solving the 6 Structural Dilemmas of Maharashtra Societies
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl text-center mt-1 break-words">
            Managing committee members volunteer personal time. We replace operational friction with institutional governance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {dilemmasData.map((item, idx) => (
            <div
              key={item.id}
              style={{ transitionDelay: `${idx * 60}ms` }}
              className={`bg-surface-container-low rounded-[12px] p-space-md sm:p-space-lg shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-0.5 border border-outline-variant/30 min-w-0 anim-reveal ${
                isInView ? 'is-visible' : ''
              }`}
            >
              <div className="flex flex-col gap-space-md">
                <div className="w-12 h-12 rounded-[12px] bg-primary text-on-primary flex items-center justify-center shadow-sm transition-transform duration-250 group-hover:scale-[1.08] group-hover:-translate-y-0.5">
                  <AnimatedIcon
                    name={item.icon}
                    animation={item.animation}
                    size={24}
                    isVisible={isInView}
                  />
                </div>
                <div className="flex flex-col gap-space-xs min-w-0">
                  <h3 className="font-headline-md text-headline-md text-primary font-bold tracking-tight break-words">
                    {item.title}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed break-words">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="pt-space-lg mt-space-md border-t border-outline-variant/30">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold break-words">
                  {item.replaces}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
