import { Link } from 'react-router';
import AnimatedIcon from './AnimatedIcon';

export default function PageContents({ title, items }) {
  return (
    <nav aria-label={title} className="rounded-[12px] border border-outline-variant/40 bg-surface px-space-md py-space-md shadow-sm sm:px-space-lg">
      <h2 className="mb-space-xs font-headline-sm text-headline-sm text-primary">{title}</h2>
      <ul className="divide-y divide-outline-variant/40">
        {items.map(({ id, label }) => (
          <li key={id}>
            <Link
              to={`#${id}`}
              className="flex min-h-[44px] items-center justify-between gap-space-md py-2 font-label-lg text-label-lg text-primary hover:text-secondary hover:underline"
            >
              {label}
              <AnimatedIcon name="chevron_right" size={18} className="rotate-90 text-secondary" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
