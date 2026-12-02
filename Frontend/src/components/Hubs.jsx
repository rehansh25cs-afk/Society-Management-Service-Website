import { operationalHubsData } from '../data/hubs';

export default function Hubs() {
  return (
    <section className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface">
      <div className="max-w-[1360px] mx-auto flex flex-col gap-space-md">
        <div className="max-w-2xl flex flex-col gap-space-xs min-w-0">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
            Regional Jurisdiction
          </span>
          <h2 className="font-headline-lg text-headline-lg text-primary font-bold break-words">
            Strategic Operational Hubs
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant break-words">
            Our advisory teams are on the ground weekly across all primary cooperative registry circles in the Mumbai Metropolitan Region.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-space-xs pt-space-xs">
          {operationalHubsData.map((hub) => (
            <div
              key={hub}
              className="p-space-sm rounded-[8px] bg-surface-container-low text-center hover:bg-surface-container transition-colors border border-outline-variant/20 min-w-0 flex items-center justify-center min-h-[44px]"
            >
              <span className="font-label-md text-label-md text-primary font-semibold truncate">
                {hub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
