import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import logoImg from '../assets/images/logo.svg';
import { useInView } from '../hooks/useInView';
import AnimatedIcon from './AnimatedIcon';
import SafeImage from './SafeImage';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Societies', to: '/societies' },
  { label: 'Knowledge Centre', mobileLabel: 'Knowledge', to: '/knowledge' },
  { label: 'Videos', to: '/videos' },
  { label: 'Contact', to: '/contact' },
  { label: 'Book Appointment', mobileLabel: 'Book Now', to: '/book-appointment', highlight: true },
];

const trustBadges = [
  'MCS Act 1960 Specialists',
  '25+ Societies',
  '4.9★ Google Rated',
];

const hubChips = ['Thane', 'Mumbai', 'Navi Mumbai'];

const mobilePracticeAreas = [
  'Deemed Conveyance',
  'Society Registration',
  'Statutory Audit',
  'Bylaw Drafting',
  'Redevelopment Advisory',
  'Dispute Redressal',
];

export default function Footer() {
  const [footerRef, isInView] = useInView({ threshold: 0.08 });
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      <footer
        ref={footerRef}
        className="footer-root relative w-full bg-[#083334] text-[#f5f4ef] border-t-[3px] border-[#C59A45] pt-space-lg pb-24 md:pb-space-lg overflow-hidden"
      >
        {/* Subtle champagne gradient glow in top corner */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at top right, rgba(197, 154, 69, 0.16), transparent 52%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-mobile sm:px-gutter">
          {/* Pre-footer CTA Strip (rounded 16px) */}
          <div className="footer-cta-strip rounded-[16px] bg-[#faf9f4]/[0.07] border border-[#C59A45]/35 px-space-md py-space-md sm:px-space-lg mb-space-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-[#fdcd73] font-semibold">
                Immediate Advisory Desk
              </span>
              <p className="font-headline-sm text-headline-sm text-[#faf9f4] font-bold break-words">
                Need expert society guidance?
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-space-sm w-full md:w-auto">
              <Link
                to="/book-appointment"
                className="group inline-flex items-center justify-center gap-2 bg-[#C59A45] hover:bg-[#fdcd73] text-[#083334] font-label-lg text-label-lg px-space-md py-2.5 rounded-[8px] min-h-[44px] transition-colors flex-1 sm:flex-initial whitespace-nowrap"
              >
                <AnimatedIcon name="calendar_month" animation="flip" size={18} />
                <span>Book Free Consultation</span>
              </Link>
              <a
                href="https://wa.me/919324114939"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-[#faf9f4]/10 hover:bg-[#faf9f4]/20 text-[#faf9f4] border border-[#C59A45]/45 font-label-lg text-label-lg px-space-md py-2.5 rounded-[8px] min-h-[44px] transition-colors flex-1 sm:flex-initial whitespace-nowrap"
              >
                <AnimatedIcon name="chat" animation="pop" size={18} className="text-[#fdcd73]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Main Grid: Mobile (Brand full, Quick Links + Practice Areas side-by-side, Office full) -> Tablet 2-col -> Desktop 4-col */}
          <div className="footer-main-grid grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-2 lg:grid-cols-4 md:gap-space-xl pb-space-xl">
            {/* Row 1 on mobile (full width): Brand Block */}
            <div
              style={{ transitionDelay: '0ms' }}
              className={`footer-full-col col-span-2 lg:col-span-1 flex flex-col gap-space-md min-w-0 anim-reveal ${
                isInView ? 'is-visible' : ''
              }`}
            >
              <Link to="/" className="flex items-center gap-space-sm group w-fit min-h-[44px]">
                <div className="logo-shine-wrap rounded-[8px] p-0.5 shrink-0 w-10 h-10 flex items-center justify-center bg-[#faf9f4]/10 border border-[#C59A45]/35">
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
                <div className="flex flex-col min-w-0">
                  <span className="font-headline-sm text-headline-sm text-[#faf9f4] font-bold leading-tight">
                    Puranik &amp; Associates
                  </span>
                  <span className="font-label-sm text-[10px] uppercase tracking-widest text-[#fdcd73]">
                    Housing Society Advisory
                  </span>
                </div>
              </Link>

              <p className="font-body-md text-body-md text-[#f5f4ef]/80 break-words">
                Premier legal governance, statutory compliance, deemed conveyance, and administrative advisory tailored for cooperative housing societies.
              </p>

              {/* Trust Badges Row */}
              <div className="flex flex-wrap gap-1.5">
                {trustBadges.map((badge) => (
                  <span
                    key={badge}
                    className="px-2.5 py-1 rounded-[8px] bg-[#faf9f4]/[0.07] border border-[#C59A45]/30 text-[#fdcd73] font-label-sm text-[11px] font-semibold"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* Social Icons (40px circular, thin champagne border, fill & lift 3px on hover) */}
              <div className="flex items-center gap-space-sm pt-space-xs">
                <a
                  href="https://wa.me/919324114939"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded-full border border-[#C59A45]/60 bg-transparent flex items-center justify-center text-[#faf9f4] hover:bg-[#C59A45] hover:text-[#083334] hover:border-[#C59A45] hover:-translate-y-[3px] transition-all duration-250"
                >
                  <AnimatedIcon name="chat" animation="pop" size={18} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube Channel"
                  className="w-10 h-10 rounded-full border border-[#C59A45]/60 bg-transparent flex items-center justify-center text-[#faf9f4] hover:bg-[#C59A45] hover:text-[#083334] hover:border-[#C59A45] hover:-translate-y-[3px] transition-all duration-250"
                >
                  <AnimatedIcon name="smart_display" animation="pop" size={18} />
                </a>
                <a
                  href="mailto:enquiry@puranikassociates.com"
                  aria-label="Email Address"
                  className="w-10 h-10 rounded-full border border-[#C59A45]/60 bg-transparent flex items-center justify-center text-[#faf9f4] hover:bg-[#C59A45] hover:text-[#083334] hover:border-[#C59A45] hover:-translate-y-[3px] transition-all duration-250"
                >
                  <AnimatedIcon name="mail" animation="pop" size={18} />
                </a>
              </div>
            </div>

            {/* Row 2 Left on mobile: Quick Links */}
            <div
              style={{ transitionDelay: '60ms' }}
              className={`footer-quick-links-col col-span-1 flex flex-col gap-space-sm min-w-0 anim-reveal ${
                isInView ? 'is-visible' : ''
              }`}
            >
              <div>
                <h3 className="footer-col-heading font-label-lg text-[13px] uppercase tracking-[0.12em] text-[#fdcd73] font-bold">
                  Quick Links
                </h3>
                <div className="w-6 h-[2px] bg-[#C59A45] mt-1.5" />
              </div>

              <ul className="footer-quick-links-list mt-space-xs min-w-0">
                {quickLinks.map((link) => (
                  <li key={link.to} className="min-w-0">
                    <Link
                      to={link.to}
                      className={`footer-quick-link group inline-flex items-center gap-1.5 min-h-[44px] min-w-0 max-w-full font-body-md text-body-md transition-transform duration-200 hover:translate-x-1 ${
                        link.highlight
                          ? 'text-[#f5f4ef]/90 hover:text-[#fdcd73] md:text-[#fdcd73] md:font-semibold'
                          : 'text-[#f5f4ef]/90 hover:text-[#fdcd73]'
                      }`}
                    >
                      <AnimatedIcon
                        name="chevron_right"
                        animation="slide"
                        size={14}
                        className="footer-chevron text-[#C59A45] shrink-0"
                      />
                      <span className="footer-link-text md:break-words min-w-0">
                        {link.mobileLabel ? (
                          <>
                            <span className="hidden md:inline">{link.label}</span>
                            <span className="md:hidden">{link.mobileLabel}</span>
                          </>
                        ) : (
                          link.label
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Row 2 Right on mobile: Practice Areas & Locations */}
            <div
              style={{ transitionDelay: '120ms' }}
              className={`footer-practice-col col-span-1 flex flex-col gap-space-sm min-w-0 anim-reveal ${
                isInView ? 'is-visible' : ''
              }`}
            >
              <div>
                <h3 className="footer-col-heading font-label-lg text-[13px] uppercase tracking-[0.12em] text-[#fdcd73] font-bold">
                  <span className="hidden md:inline">Practice Areas</span>
                  <span className="md:hidden">Practice Areas &amp; Locations</span>
                </h3>
                <div className="w-6 h-[2px] bg-[#C59A45] mt-1.5" />
              </div>

              {/* Mobile-only compact single-column list + Operational Hubs chips */}
              <div className="flex flex-col gap-2.5 mt-space-xs min-w-0 md:hidden">
                <ul className="footer-practice-list min-w-0">
                  {mobilePracticeAreas.map((area) => (
                    <li key={area} className="footer-practice-item min-w-0">
                      <AnimatedIcon
                        name="chevron_right"
                        animation="slide"
                        size={12}
                        className="footer-chevron text-[#C59A45] shrink-0 mt-[2px]"
                      />
                      <span className="footer-practice-text min-w-0">{area}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1 pt-0.5 min-w-0">
                  {hubChips.map((hub) => (
                    <span
                      key={hub}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[8px] bg-[#faf9f4]/[0.08] border border-[#C59A45]/30 text-[#f5f4ef] font-label-sm text-[10.5px]"
                    >
                      <AnimatedIcon
                        name="pin_drop"
                        animation="lift"
                        size={11}
                        className="text-[#fdcd73]"
                      />
                      <span>{hub}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Tablet & Desktop (768px+): unchanged */}
              <div className="hidden md:flex flex-col gap-space-xs mt-space-xs min-w-0">
                <span className="font-label-sm text-label-sm text-[#fdcd73]/90 font-semibold uppercase tracking-wider">
                  Services
                </span>
                <p className="font-body-sm text-body-sm text-[#f5f4ef]/80 leading-relaxed break-words">
                  Deemed Conveyance, Society Registration, Statutory Audit, Bylaw Drafting, Redevelopment Legal Advisory, Dispute Redressal.
                </p>
              </div>

              <div className="hidden md:flex flex-col gap-space-xs mt-space-sm min-w-0">
                <span className="font-label-sm text-label-sm text-[#fdcd73]/90 font-semibold uppercase tracking-wider">
                  Operational Hubs
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {hubChips.map((hub) => (
                    <span
                      key={hub}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] bg-[#faf9f4]/[0.08] border border-[#C59A45]/30 text-[#f5f4ef] font-label-sm text-[11px]"
                    >
                      <AnimatedIcon
                        name="pin_drop"
                        animation="lift"
                        size={12}
                        className="text-[#fdcd73]"
                      />
                      <span>{hub}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 3 on mobile (full width): Registered Office Card */}
            <div
              style={{ transitionDelay: '180ms' }}
              className={`footer-full-col col-span-2 lg:col-span-1 flex flex-col gap-space-sm min-w-0 anim-reveal ${
                isInView ? 'is-visible' : ''
              }`}
            >
              <div>
                <h3 className="font-label-lg text-[13px] uppercase tracking-[0.12em] text-[#fdcd73] font-bold">
                  Registered Office
                </h3>
                <div className="w-6 h-[2px] bg-[#C59A45] mt-1.5" />
              </div>

              <address className="not-italic rounded-[12px] bg-[#faf9f4]/[0.06] border border-[#C59A45]/25 p-space-md flex flex-col gap-space-sm mt-space-xs min-w-0">
                <div className="group flex items-start gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-[8px] bg-[#C59A45]/20 text-[#fdcd73] flex items-center justify-center shrink-0 mt-0.5">
                    <AnimatedIcon name="location_on" animation="pop" size={16} />
                  </span>
                  <p className="font-body-sm text-body-sm text-[#f5f4ef]/85 break-words min-w-0">
                    Nilgiri Upvan CHS, Gawandbaug, Near Upvan Lake, Thane West - 400610, Maharashtra, India
                  </p>
                </div>

                <a
                  href="tel:+919324114939"
                  className="group flex items-center gap-2.5 min-h-[44px] font-body-md text-body-md text-[#f5f4ef]/90 hover:text-[#fdcd73] transition-colors min-w-0"
                >
                  <span className="w-8 h-8 rounded-[8px] bg-[#C59A45]/20 text-[#fdcd73] flex items-center justify-center shrink-0">
                    <AnimatedIcon name="call" animation="pop" size={16} />
                  </span>
                  <span className="footer-link-text">+91 93241 14939</span>
                </a>

                <a
                  href="mailto:enquiry@puranikassociates.com"
                  className="group flex items-center gap-2.5 min-h-[44px] font-body-sm text-body-sm text-[#f5f4ef]/90 hover:text-[#fdcd73] transition-colors min-w-0"
                >
                  <span className="w-8 h-8 rounded-[8px] bg-[#C59A45]/20 text-[#fdcd73] flex items-center justify-center shrink-0">
                    <AnimatedIcon name="mail" animation="pop" size={16} />
                  </span>
                  <span className="footer-link-text break-all">enquiry@puranikassociates.com</span>
                </a>

                <div className="flex items-center gap-2.5 font-body-sm text-body-sm text-[#f5f4ef]/80 min-w-0">
                  <span className="w-8 h-8 rounded-[8px] bg-[#C59A45]/20 text-[#fdcd73] flex items-center justify-center shrink-0">
                    <AnimatedIcon name="schedule" animation="clock" size={16} isVisible={isInView} />
                  </span>
                  <span className="break-words">Mon – Sat: 10:00 AM – 7:00 PM</span>
                </div>
              </address>
            </div>
          </div>

          {/* Row 4: Hairline champagne divider + Copyright & Legal Links */}
          <div className="pt-space-md border-t border-[#C59A45]/25 flex flex-col md:flex-row items-center justify-between gap-space-sm text-[#f5f4ef]/75 font-body-sm text-body-sm text-center md:text-left">
            <p>© 2025 Puranik &amp; Associates. All statutory rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-space-md">
              {[
                { label: 'Privacy Policy', to: '/privacy-policy' },
                { label: 'Terms of Service', to: '/terms-of-service' },
                { label: 'Statutory Disclaimer', to: '/statutory-disclaimer' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group inline-flex items-center min-h-[44px] px-1 hover:text-[#fdcd73] transition-colors"
                >
                  <span className="footer-link-text">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Circular Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-20 right-4 md:bottom-24 md:right-6 z-40 w-11 h-11 rounded-full bg-[#C59A45] hover:bg-[#fdcd73] text-[#083334] shadow-lg border border-[#faf9f4]/30 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
        >
          <AnimatedIcon name="arrow_upward" animation="lift" size={20} />
        </button>
      )}
    </>
  );
}
