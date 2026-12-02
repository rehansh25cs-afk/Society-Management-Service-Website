import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import logoImg from '../assets/images/logo.svg';
import { navLinksData } from '../data/dilemmas';
import AnimatedIcon from './AnimatedIcon';
import SafeImage from './SafeImage';

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  // Body-scroll lock and Esc key support when drawer is open
  useEffect(() => {
    if (!drawerOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/40">
        <div className="h-20 max-w-[1360px] mx-auto px-gutter-mobile sm:px-gutter flex items-center justify-between gap-space-sm sm:gap-space-md">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-space-sm group min-w-0 shrink-0"
            aria-label="Puranik & Associates Home"
          >
            <div className="logo-shine-wrap rounded-[8px] p-0.5 shrink-0 w-10 h-10 flex items-center justify-center">
              <SafeImage
                src={logoImg}
                alt="Puranik & Associates Logo"
                width={36}
                height={36}
                fit="contain"
                loading="eager"
                className="h-9 w-9 transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline-sm text-[16px] sm:text-headline-sm text-primary tracking-tight leading-tight truncate">
                Puranik &amp; Associates
              </span>
              <span className="font-label-sm text-[10px] sm:text-label-sm text-secondary tracking-widest uppercase font-semibold truncate">
                Housing Society Advisory
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-space-md" aria-label="Primary Navigation">
            {navLinksData.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-label-lg text-label-lg py-space-xs transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-secondary font-semibold border-b-2 border-secondary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-space-md shrink-0">
            <a
              href="tel:+919324114939"
              className="hidden md:flex items-center gap-space-xs text-on-surface hover:text-secondary group transition-colors duration-200 min-h-[44px] px-1"
            >
              <AnimatedIcon
                name="phone_in_talk"
                animation="ring"
                size={20}
                className="text-secondary"
              />
              <span className="font-label-lg text-label-lg font-semibold tracking-tight whitespace-nowrap">
                +91 93241 14939
              </span>
            </a>

            <Link
              to="/book-appointment"
              className="hidden sm:inline-flex items-center gap-space-xs bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg px-space-md py-2.5 rounded-[8px] shadow-sm transition-all duration-200 group min-h-[44px] whitespace-nowrap"
            >
              <AnimatedIcon
                name="calendar_month"
                animation="flip"
                size={18}
                className="text-secondary-fixed"
              />
              <span>Book Appointment</span>
            </Link>

            <div
              className="hidden sm:flex w-10 h-10 rounded-full bg-primary items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <AnimatedIcon name="person" size={18} className="text-on-primary" />
            </div>

            {/* Mobile / Tablet Hamburger Button */}
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-[8px] border border-outline-variant/60 bg-surface-container-low text-primary hover:bg-surface-container transition-colors"
            >
              <AnimatedIcon name={drawerOpen ? 'close' : 'menu'} size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-in Mobile/Tablet Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-primary/40 backdrop-blur-xs transition-opacity"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <aside
            id="mobile-nav-drawer"
            className="fixed top-0 right-0 bottom-0 w-[min(320px,85vw)] bg-surface shadow-2xl border-l border-outline-variant/40 flex flex-col justify-between p-space-lg overflow-y-auto"
          >
            <div className="flex flex-col gap-space-md">
              <div className="flex items-center justify-between pb-space-sm border-b border-outline-variant/30">
                <span className="font-headline-sm text-headline-sm text-primary font-bold">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="w-11 h-11 rounded-[8px] flex items-center justify-center text-primary hover:bg-surface-container transition-colors"
                >
                  <AnimatedIcon name="close" size={22} />
                </button>
              </div>

              <nav className="flex flex-col gap-1" aria-label="Mobile Navigation Links">
                {navLinksData.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setDrawerOpen(false)}
                      className={`min-h-[44px] px-space-sm rounded-[8px] flex items-center font-label-lg text-label-lg transition-colors ${
                        isActive
                          ? 'bg-primary text-on-primary font-semibold'
                          : 'text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-space-sm pt-space-md border-t border-outline-variant/30">
              <a
                href="tel:+919324114939"
                className="min-h-[44px] px-space-md rounded-[8px] bg-surface-container-low text-primary font-label-lg flex items-center justify-center gap-2 group"
              >
                <AnimatedIcon name="phone_in_talk" animation="ring" size={18} className="text-secondary" />
                <span>+91 93241 14939</span>
              </a>
              <Link
                to="/book-appointment"
                onClick={() => setDrawerOpen(false)}
                className="min-h-[44px] px-space-md rounded-[8px] bg-primary text-on-primary font-label-lg flex items-center justify-center gap-2 group"
              >
                <AnimatedIcon name="calendar_month" animation="flip" size={18} className="text-secondary-fixed" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Mobile Sticky Bottom Action Bar (Call · WhatsApp · Book) */}
      <div
        className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-surface/95 backdrop-blur-md border-t border-outline-variant/50 px-gutter-mobile py-2 shadow-lg"
        role="region"
        aria-label="Quick Contact Actions"
      >
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          <a
            href="tel:+919324114939"
            className="min-h-[44px] rounded-[8px] bg-surface-container-low text-primary font-label-md text-label-md flex items-center justify-center gap-1.5 border border-outline-variant/40 active:scale-95 transition-transform"
          >
            <AnimatedIcon name="call" animation="lift" size={17} className="text-secondary" />
            <span>Call</span>
          </a>
          <a
            href="https://wa.me/919324114939"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] rounded-[8px] bg-surface-container-highest text-primary font-label-md text-label-md flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
          >
            <AnimatedIcon name="chat" animation="pop" size={17} className="text-secondary" />
            <span>WhatsApp</span>
          </a>
          <Link
            to="/book-appointment"
            className="min-h-[44px] rounded-[8px] bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
          >
            <AnimatedIcon name="calendar_month" animation="flip" size={17} className="text-secondary-fixed" />
            <span>Book</span>
          </Link>
        </div>
      </div>
    </>
  );
}
