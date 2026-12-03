import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Reusable AnimatedIcon component rendering crisp inline vector glyphs
 * (never relies on external icon fonts that could render as raw text)
 * with institutional GPU-composited animations.
 *
 * @param {object} props
 * @param {string} props.name - Icon identifier.
 * @param {'tap'|'flip'|'spin'|'draw'|'pulse'|'slide'|'lift'|'ring'|'roof'|'windows'|'star'|'diag'|'bounce'|'pin'|'clock'|'shield'|'pop'} [props.animation]
 * @param {number} [props.size=20] - Icon size in px.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {boolean} [props.isVisible=true] - Triggers scroll-in entrance animations.
 * @param {number} [props.delay=0] - Stagger delay in ms.
 * @param {boolean} [props.filled=false] - Filled variant (e.g. stars).
 * @param {boolean} [props.pulseLoop=false] - Enables slow champagne pulse ring (verified, play, WhatsApp).
 */
export default function AnimatedIcon({
  name,
  animation = 'lift',
  size = 20,
  className = '',
  isVisible = true,
  delay = 0,
  filled = false,
  pulseLoop = false,
}) {
  const prefersReduced = useReducedMotion();

  const animClassMap = {
    tap: 'icon-gavel',
    flip: 'icon-flip',
    spin: 'icon-coin',
    draw: '',
    pulse: 'icon-shield-glow',
    slide: 'icon-slide-right',
    lift: 'icon-lift',
    ring: 'icon-ring',
    roof: 'icon-roof',
    windows: '',
    star: 'star-seq',
    diag: 'icon-slide-diag',
    bounce: 'icon-bounce',
    pin: 'icon-pin-drop',
    clock: '',
    shield: 'icon-shield-once',
    pop: 'icon-pop',
  };

  const animClass = animClassMap[animation] || '';
  const style = {
    width: size,
    height: size,
    transitionDelay: delay ? `${delay}ms` : undefined,
    animationDelay: delay ? `${delay}ms` : undefined,
  };

  const renderSvg = () => {
    switch (name) {
      case 'domain':
      case 'apartment':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16" />
            <path d="M14 10h5a1 1 0 0 1 1 1v10" />
            <path d="M2 21h20" />
            <rect x="7" y="7" width="1.6" height="1.6" fill="currentColor" stroke="none" className="bldg-win bldg-win-1" />
            <rect x="10.4" y="7" width="1.6" height="1.6" fill="currentColor" stroke="none" className="bldg-win bldg-win-2" />
            <rect x="7" y="11" width="1.6" height="1.6" fill="currentColor" stroke="none" className="bldg-win bldg-win-3" />
            <rect x="10.4" y="11" width="1.6" height="1.6" fill="currentColor" stroke="none" className="bldg-win bldg-win-4" />
            <rect x="16.2" y="13" width="1.6" height="1.6" fill="currentColor" stroke="none" className="bldg-win bldg-win-3" />
            <rect x="16.2" y="16.5" width="1.6" height="1.6" fill="currentColor" stroke="none" className="bldg-win bldg-win-4" />
          </svg>
        );

      case 'check_circle':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9.5" />
            <path
              d="M8.5 12.2l2.3 2.3 4.8-5"
              className="check-draw-path"
              style={{ transitionDelay: delay ? `${delay}ms` : undefined }}
            />
          </svg>
        );

      case 'fact_check':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M7 9h4M7 13h4M7 17h3" />
            <path
              d="M13.5 12.2l1.8 1.8 3.4-3.6"
              className="check-draw-path"
              style={{ transitionDelay: delay ? `${delay}ms` : undefined }}
            />
          </svg>
        );

      case 'event_available':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
            <path d="M8 3v3M16 3v3M3.5 9.5h17" />
            <path d="M8.5 14.8l2.2 2.2 4.8-4.8" className="check-draw-path check-draw-hover" />
          </svg>
        );

      case 'schedule':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3.2 2" className="icon-clock-hand" />
          </svg>
        );

      case 'phone_in_talk':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            <path d="M14.5 2.5a7 7 0 0 1 7 7M14.5 6.5a3 3 0 0 1 3 3" />
          </svg>
        );

      case 'call':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        );

      case 'calendar_month':
      case 'calendar_today':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3.5" y="4.5" width="17" height="16" rx="2" />
            <path d="M8 2.5v3M16 2.5v3M3.5 9.5h17" />
            <path d="M8 13.5h2M12 13.5h2M16 13.5h0M8 17h2M12 17h2" />
          </svg>
        );

      case 'verified':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2.5l2.4 1.8 3-.2 1 2.8 2.5 1.6-.6 2.9 1.3 2.7-2 2.2.2 3-2.9.8-1.4 2.6-2.9-.8-2.6 1.6-2.1-2.1-3 .2-1-2.8-2.5-1.6.6-2.9-1.3-2.7 2-2.2-.2-3 2.9-.8L8.4 4.1l3 .2z" />
            <path d="M9 12.2l2 2 4-4.2" />
          </svg>
        );

      case 'verified_user':
      case 'shield':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l7 3v5.5c0 4.6-3 8.3-7 9.5-4-1.2-7-4.9-7-9.5V6l7-3z" />
            {name === 'verified_user' && <path d="M9.2 12.2l2 2 3.8-4" />}
          </svg>
        );

      case 'assignment_turned_in':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="4" width="16" height="17" rx="2" />
            <path d="M9 4.5h6v2.5H9z" />
            <path d="M8.8 13.2l2.1 2.1 4.3-4.3" />
          </svg>
        );

      case 'chat':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5A8.5 8.5 0 1 1 21 11.5z" />
            <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeWidth="2.4" />
          </svg>
        );

      case 'star':
        return (
          <svg
            viewBox="0 0 24 24"
            width={size}
            height={size}
            fill={filled ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2.8l2.85 5.77 6.37.93-4.61 4.49 1.09 6.34L12 17.34l-5.7 2.99 1.09-6.34-4.61-4.49 6.37-.93z" />
          </svg>
        );

      case 'gavel':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 4.5l5 5-3 3-5-5z" />
            <path d="M13 11l-7.5 7.5a1.4 1.4 0 0 0 2 2L15 13" />
            <path d="M3 21h9" />
          </svg>
        );

      case 'home_work':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12l7-6 7 6" />
            <path d="M5 10.5V20h10v-9.5" />
            <path d="M15 7h5v13h-5" />
            <path d="M8.5 20v-4.5h3V20" />
          </svg>
        );

      case 'attach_money':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2.5v19" />
            <path d="M16.5 7.2c0-1.9-2-3.2-4.5-3.2S7.5 5.3 7.5 7.2s1.8 2.8 4.5 3.3 4.5 1.4 4.5 3.5-2 3.3-4.5 3.3-4.5-1.3-4.5-3.3" />
          </svg>
        );

      case 'arrow_forward':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="M13 6l6 6-6 6" />
          </svg>
        );

      case 'chevron_right':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        );

      case 'assessment':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
            <path d="M8 16v-4M12 16V8M16 16v-6" />
          </svg>
        );

      case 'smart_display':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2.5" y="5" width="19" height="14" rx="3" />
            <path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" />
          </svg>
        );

      case 'pin_drop':
      case 'location_on':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 21s6-5.7 6-10.5a6 6 0 1 0-12 0C6 15.3 12 21 12 21z" />
            <circle cx="12" cy="10.5" r="2.2" />
          </svg>
        );

      case 'mail':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3.5 6.5L12 13l8.5-6.5" />
          </svg>
        );

      case 'person':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="4" />
            <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
          </svg>
        );

      case 'menu':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        );

      case 'close':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6l-12 12" />
          </svg>
        );

      case 'arrow_upward':
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5" />
            <path d="M6 11l6-6 6 6" />
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="8" />
          </svg>
        );
    }
  };

  const iconEl = (
    <span
      className={`inline-flex items-center justify-center shrink-0 select-none overflow-hidden ${
        isVisible ? 'is-visible' : ''
      } ${animClass} ${className}`}
      style={style}
      aria-hidden="true"
    >
      {renderSvg()}
    </span>
  );

  if (pulseLoop && !prefersReduced) {
    return (
      <span className="relative inline-flex items-center justify-center shrink-0">
        <span
          className="absolute inset-0 rounded-full bg-champagne/35 pulse-ring-loop pointer-events-none"
          aria-hidden="true"
        />
        {iconEl}
      </span>
    );
  }

  return iconEl;
}
