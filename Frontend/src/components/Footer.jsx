import { Link } from 'react-router';
import logoImg from '../assets/images/logo.svg';
import AnimatedIcon from './AnimatedIcon';
import SafeImage from './SafeImage';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/40 pt-space-xl pb-24 md:pb-space-lg">
      <div className="max-w-[1360px] mx-auto px-gutter-mobile sm:px-gutter">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-xl pb-space-xl border-b border-outline-variant/30">
          {/* Column 1: Brand & Social */}
          <div className="flex flex-col gap-space-md min-w-0">
            <Link to="/" className="flex items-center gap-space-sm group w-fit">
              <div className="logo-shine-wrap rounded-[8px] p-0.5 shrink-0 w-9 h-9 flex items-center justify-center">
                <SafeImage
                  src={logoImg}
                  alt="Puranik & Associates Logo"
                  width={32}
                  height={32}
                  fit="contain"
                  loading="lazy"
                  className="h-8 w-8"
                />
              </div>
              <span className="font-headline-sm text-headline-sm text-primary">
                Puranik &amp; Associates
              </span>
            </Link>

            <p className="font-body-md text-body-md text-on-surface-variant break-words">
              Premier legal governance, statutory compliance, deemed conveyance, and administrative advisory tailored for cooperative housing societies.
            </p>

            <div className="flex items-center gap-space-sm pt-space-xs">
              <a
                href="https://wa.me/919324114939"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-11 h-11 rounded-full bg-surface-container-highest flex items-center justify-center text-primary hover:bg-champagne hover:text-on-primary hover:-translate-y-[3px] hover:scale-110 transition-all duration-250"
              >
                <AnimatedIcon name="chat" animation="pop" size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Channel"
                className="w-11 h-11 rounded-full bg-surface-container-highest flex items-center justify-center text-primary hover:bg-champagne hover:text-on-primary hover:-translate-y-[3px] hover:scale-110 transition-all duration-250"
              >
                <AnimatedIcon name="smart_display" animation="pop" size={20} />
              </a>
              <a
                href="mailto:enquiry@puranikassociates.com"
                aria-label="Email Address"
                className="w-11 h-11 rounded-full bg-surface-container-highest flex items-center justify-center text-primary hover:bg-champagne hover:text-on-primary hover:-translate-y-[3px] hover:scale-110 transition-all duration-250"
              >
                <AnimatedIcon name="mail" animation="pop" size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-space-sm min-w-0">
            <h3 className="font-headline-sm text-headline-sm text-primary border-l-2 border-champagne pl-space-xs">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-1 mt-space-xs">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Societies', to: '/societies' },
                { label: 'Knowledge Centre', to: '/knowledge' },
                { label: 'Videos', to: '/videos' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center min-h-[36px] font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center min-h-[36px] font-body-md text-body-md text-secondary font-semibold hover:underline"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Practice Areas & Locations */}
          <div className="flex flex-col gap-space-sm min-w-0">
            <h3 className="font-headline-sm text-headline-sm text-primary border-l-2 border-champagne pl-space-xs">
              Practice Areas &amp; Locations
            </h3>
            <div className="flex flex-col gap-space-xs mt-space-xs">
              <span className="font-label-md text-label-md text-primary font-semibold uppercase tracking-wider">
                Services
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant break-words">
                Deemed Conveyance, Society Registration, Statutory Audit, Bylaw Drafting, Redevelopment Legal Advisory, Dispute Redressal.
              </p>
            </div>
            <div className="flex flex-col gap-space-xs mt-space-sm">
              <span className="font-label-md text-label-md text-primary font-semibold uppercase tracking-wider">
                Operational Hubs
              </span>
              <div className="flex flex-wrap gap-space-xs">
                {['Thane', 'Mumbai', 'Navi Mumbai'].map((hub) => (
                  <span
                    key={hub}
                    className="px-space-sm py-1 rounded-[8px] bg-surface-container text-on-surface font-label-sm text-label-sm"
                  >
                    {hub}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Column 4: Registered Office */}
          <div className="flex flex-col gap-space-sm min-w-0">
            <h3 className="font-headline-sm text-headline-sm text-primary border-l-2 border-champagne pl-space-xs">
              Registered Office
            </h3>
            <address className="not-italic flex flex-col gap-space-sm mt-space-xs">
              <div className="group flex items-start gap-space-xs">
                <AnimatedIcon
                  name="location_on"
                  animation="pop"
                  size={20}
                  className="text-secondary mt-0.5 shrink-0"
                />
                <p className="font-body-md text-body-md text-on-surface-variant break-words">
                  Nilgiri Upvan CHS, Gawandbaug, Near Upvan Lake, Thane West - 400610, Maharashtra, India
                </p>
              </div>
              <a
                href="tel:+919324114939"
                className="group flex items-center gap-space-xs font-body-md text-body-md text-on-surface-variant hover:text-primary min-h-[44px]"
              >
                <AnimatedIcon
                  name="call"
                  animation="pop"
                  size={20}
                  className="text-secondary shrink-0"
                />
                <span>+91 93241 14939</span>
              </a>
              <a
                href="mailto:enquiry@puranikassociates.com"
                className="group flex items-center gap-space-xs font-body-md text-body-md text-on-surface-variant hover:text-primary break-all min-h-[44px]"
              >
                <AnimatedIcon
                  name="mail"
                  animation="pop"
                  size={20}
                  className="text-secondary shrink-0"
                />
                <span>enquiry@puranikassociates.com</span>
              </a>
            </address>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-space-md flex flex-col md:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-body-sm text-body-sm text-center md:text-left">
          <p>© 2025 Puranik &amp; Associates. All statutory rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-space-md">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors py-1">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-primary transition-colors py-1">
              Terms of Service
            </Link>
            <Link to="/statutory-disclaimer" className="hover:text-primary transition-colors py-1">
              Statutory Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
