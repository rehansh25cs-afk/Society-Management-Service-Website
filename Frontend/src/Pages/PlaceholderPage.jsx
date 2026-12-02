import { Link } from 'react-router';
import AnimatedIcon from '../components/AnimatedIcon';

export default function PlaceholderPage({ title, subtitle }) {
  return (
    <section className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface-container-low min-h-[60vh] flex items-center">
      <div className="max-w-[1360px] mx-auto w-full">
        <div className="max-w-2xl bg-surface rounded-[16px] p-space-lg sm:p-space-xl shadow-md border border-outline-variant/25 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1.5 bg-champagne" />
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
            Puranik &amp; Associates Advisory
          </span>
          <h1 className="font-headline-xl text-headline-xl text-primary font-bold mt-2 break-words">
            {title}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-sm break-words">
            {subtitle ||
              'This dedicated advisory dossier is being prepared. Contact our Thane or Mumbai desk directly for immediate statutory assistance.'}
          </p>

          <div className="flex flex-wrap items-center gap-space-sm mt-space-lg">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 bg-primary hover:bg-primary-container text-on-primary px-space-md py-3 rounded-[8px] font-label-lg text-label-lg min-h-[44px]"
            >
              <span>Return to Home</span>
              <AnimatedIcon name="arrow_forward" animation="slide" size={18} />
            </Link>
            <a
              href="tel:+919324114939"
              className="group inline-flex items-center gap-2 bg-surface-container-highest hover:bg-surface-container text-primary px-space-md py-3 rounded-[8px] font-label-lg text-label-lg min-h-[44px]"
            >
              <AnimatedIcon name="call" animation="lift" size={18} className="text-secondary" />
              <span>+91 93241 14939</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
