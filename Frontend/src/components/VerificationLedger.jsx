import { useInView } from '../hooks/useInView';
import AnimatedIcon from './AnimatedIcon';

export default function VerificationLedger() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <div ref={ref} className="lg:col-span-5 flex flex-col min-w-0">
      <div
        className={`relative bg-surface rounded-[16px] p-space-md sm:p-space-lg shadow-xl overflow-hidden border border-outline-variant/25 anim-reveal ${
          isInView ? 'is-visible' : ''
        }`}
      >
        {/* Champagne Architectural Accent Bar */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-champagne" />

        <div className="flex flex-wrap items-center justify-between gap-2 pb-space-sm pt-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-champagne shrink-0" />
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold truncate">
              MCS Verification Ledger
            </span>
          </div>
          <span className="text-label-sm font-label-sm bg-surface-container px-2.5 py-0.5 rounded-[8px] text-on-surface-variant shrink-0">
            Session 2024-25
          </span>
        </div>

        <div className="flex flex-col gap-space-md mt-space-xs">
          {/* Item 1: Gavel */}
          <div className="p-space-sm bg-surface-container-low rounded-[12px] flex items-start gap-space-sm group transition-colors hover:bg-surface-container">
            <div className="w-10 h-10 rounded-[12px] bg-primary-container text-on-primary flex items-center justify-center shrink-0">
              <AnimatedIcon name="gavel" animation="tap" size={20} />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label-lg text-label-lg text-primary break-words">
                MCS Act 1960 Compliant
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant break-words">
                Bylaws, Section 79 filings &amp; Section 101 recovery compliance protocols.
              </p>
            </div>
          </div>

          {/* Item 2: Home Work */}
          <div className="p-space-sm bg-surface-container-low rounded-[12px] flex items-start gap-space-sm group transition-colors hover:bg-surface-container">
            <div className="w-10 h-10 rounded-[12px] bg-secondary-container text-on-secondary-fixed flex items-center justify-center shrink-0">
              <AnimatedIcon name="home_work" animation="roof" size={20} />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label-lg text-label-lg text-primary break-words">
                Deemed Conveyance Specialist Desk
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant break-words">
                Absolute land ownership vesting &amp; CTS title deeds formalized with Sub-Registrar.
              </p>
            </div>
          </div>

          {/* Item 3: Fact Check + Certified Shimmer */}
          <div className="p-space-sm bg-surface-container-low rounded-[12px] flex items-start gap-space-sm group transition-colors hover:bg-surface-container">
            <div className="w-10 h-10 rounded-[12px] bg-surface-container-highest text-primary flex items-center justify-center shrink-0">
              <AnimatedIcon
                name="fact_check"
                animation="draw"
                size={20}
                isVisible={isInView}
                delay={180}
              />
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-label-lg text-label-lg text-primary break-words">
                  Audit Ready 100% Statutory Clearance
                </span>
                <span
                  className={`chip-shimmer ${
                    isInView ? 'is-visible' : ''
                  } text-[10px] bg-secondary-fixed text-on-secondary-fixed px-2 py-0.5 rounded-[8px] font-bold uppercase shrink-0`}
                >
                  Certified
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant break-words">
                Zero backlog with DDR Thane &amp; Mumbai offices, including I-Form &amp; J-Form registers.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom micro-status pill */}
        <div className="mt-space-md pt-space-sm border-t border-outline-variant/25 flex flex-wrap items-center justify-between gap-2 text-on-surface-variant text-label-sm font-label-sm">
          <span className="flex items-center gap-1.5 group cursor-default">
            <AnimatedIcon
              name="shield"
              animation="pulse"
              size={16}
              className="text-champagne"
            />
            <span>Executive Committee Backing</span>
          </span>
          <span className="font-semibold text-primary">Thane DDR Desk 01</span>
        </div>
      </div>
    </div>
  );
}
