import { Link } from 'react-router';
import { knowledgeGuidesData } from '../data/news';
import AnimatedIcon from './AnimatedIcon';

export default function KnowledgeCenter() {
  return (
    <div className="lg:col-span-7 flex flex-col gap-space-md min-w-0">
      <div className="min-w-0">
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
          Knowledge Center
        </span>
        <h2 className="font-headline-lg text-headline-lg text-primary font-bold break-words">
          Practical CHS Management Guides
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant break-words">
          Checklists for housing society committees covering meetings, maintenance bills, and committee handovers.
        </p>
      </div>

      <div className="flex flex-col gap-space-sm">
        {knowledgeGuidesData.map((guide) => (
          <Link
            key={guide.id}
            to={`/knowledge#${guide.id}`}
            className="bg-surface p-space-md rounded-[12px] shadow-sm hover:shadow-md transition-shadow group flex items-start justify-between gap-space-md border border-outline-variant/20 min-w-0"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                {guide.category}
              </span>
              <h3 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors break-words">
                {guide.title}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant break-words">
                {guide.summary}
              </p>
            </div>
            <AnimatedIcon
              name="arrow_forward"
              animation="diag"
              size={20}
              className="text-on-surface-variant group-hover:text-secondary mt-2 shrink-0"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
