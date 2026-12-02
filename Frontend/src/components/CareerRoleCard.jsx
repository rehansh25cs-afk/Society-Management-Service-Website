import AnimatedIcon from './AnimatedIcon';

export default function CareerRoleCard({ role }) {
  return (
    <article
      aria-labelledby={role.id}
      className="min-w-0 rounded-[12px] border border-outline-variant/25 bg-surface-container-low p-space-md sm:p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col gap-space-md"
    >
      <div className="flex flex-col items-start gap-space-xs">
        <span className="rounded-[8px] bg-secondary-fixed text-on-secondary-fixed px-3 py-1 font-label-md text-label-md">
          {role.team}
        </span>
        <h3 id={role.id} className="font-headline-md text-headline-md text-primary">
          {role.title}
        </h3>
      </div>
      <p className="font-body-lg text-body-lg text-on-surface-variant">{role.summary}</p>

      <dl className="flex flex-wrap gap-x-space-md gap-y-space-xs font-label-md text-label-md text-on-surface-variant">
        <div>
          <dt className="sr-only">Location</dt>
          <dd className="inline-flex items-center gap-1">
            <AnimatedIcon name="location_on" size={16} className="text-secondary" />
            {role.location}
          </dd>
        </div>
        <div>
          <dt className="sr-only">Employment type</dt>
          <dd className="inline-flex items-center gap-1">
            <AnimatedIcon name="schedule" size={16} className="text-secondary" />
            {role.type}
          </dd>
        </div>
        <div>
          <dt className="sr-only">Experience</dt>
          <dd className="inline-flex items-center gap-1">
            <AnimatedIcon name="person" size={16} className="text-secondary" />
            {role.experience}
          </dd>
        </div>
      </dl>

      <details className="border-t border-outline-variant/40">
        <summary
          aria-label={`Role details for ${role.title}`}
          className="cursor-pointer min-h-[44px] py-3 font-label-lg text-label-lg text-secondary hover:text-primary"
        >
          Role details
        </summary>
        <ul className="list-disc pl-5 flex flex-col gap-space-xs pb-space-sm font-body-lg text-body-lg text-on-surface-variant">
          {role.responsibilities.map((responsibility) => (
            <li key={responsibility}>{responsibility}</li>
          ))}
        </ul>
      </details>
    </article>
  );
}
