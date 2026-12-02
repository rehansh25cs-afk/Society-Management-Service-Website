import { Link } from 'react-router';
import { newsDeskData, videoPortalData } from '../data/news';
import AnimatedIcon from './AnimatedIcon';

export default function NewsDesk() {
  return (
    <div className="lg:col-span-5 flex flex-col gap-space-md min-w-0">
      <div className="min-w-0">
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
          Live Regulatory Feed
        </span>
        <h2 className="font-headline-lg text-headline-lg text-primary font-bold break-words">
          Maharashtra CHS News Desk
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant break-words">
          Real-time legislative updates affecting housing societies in Thane &amp; Mumbai.
        </p>
      </div>

      <div className="bg-surface rounded-[12px] p-space-md shadow-sm flex flex-col gap-space-md border border-outline-variant/20 min-w-0">
        {newsDeskData.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-1 pb-space-sm border-b border-surface-container min-w-0"
          >
            <span className="text-label-sm font-label-sm text-secondary font-bold">
              {item.meta}
            </span>
            <h3 className="font-label-lg text-label-lg text-primary font-semibold break-words">
              {item.title}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant break-words">
              {item.summary}
            </p>
          </div>
        ))}

        <Link
          to="/news"
          className="inline-flex items-center self-start min-h-[44px] font-label-lg text-label-lg text-secondary underline underline-offset-4 hover:text-primary"
        >
          View all news
        </Link>

        {/* YouTube Desk Interactive Card */}
        <Link
          to={videoPortalData.href}
          className="group bg-surface-container-low rounded-[12px] p-space-sm flex items-center gap-space-sm hover:bg-surface-container transition-colors min-h-[44px] min-w-0"
        >
          <div className="w-12 h-12 rounded-[12px] bg-error text-on-error flex items-center justify-center shrink-0 shadow transition-transform duration-250 group-hover:scale-[1.08]">
            <AnimatedIcon
              name="smart_display"
              animation="pop"
              size={26}
              pulseLoop
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-label-md text-label-md text-primary font-bold group-hover:text-secondary transition-colors break-words">
              {videoPortalData.title}
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant break-words">
              {videoPortalData.subtitle}
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
