import registrationImg from '../assets/images/service-registration.jpg';
import legalImg from '../assets/images/service-legal.jpg';
import accountingImg from '../assets/images/service-accounting.jpg';
import agmImg from '../assets/images/service-agm.jpg';
import digitizationImg from '../assets/images/service-digitization.jpg';
import conveyanceImg from '../assets/images/service-conveyance.jpg';

export const servicesData = [
  {
    id: 'society-registration',
    badge: 'Operational Foundation',
    badgeStyle: 'bg-primary text-on-primary',
    title: 'Society Registration & Setup',
    description:
      'Full statutory assistance from promoter handover, builder documentation review, to registration with the Deputy Registrar.',
    ctaLabel: 'Schedule Initial Case Review',
    href: 'tel:+919324114939',
    image: registrationImg,
    imageAlt:
      'Professional legal advisory desk in Mumbai showing housing society bylaws and legal documents in high resolution corporate setting with warm lighting.',
  },
  {
    id: 'legal-advisory',
    badge: 'Statutory Defense',
    badgeStyle: 'bg-secondary text-on-secondary',
    title: 'Legal Advisory & MCS Act Compliance',
    description:
      'Resolution drafting, Section 101 recovery warrants, Model Bye-laws adoption, and legal representation at cooperative court forums.',
    ctaLabel: 'Consult Legal Counsel',
    href: 'tel:+919324114939',
    image: legalImg,
    imageAlt:
      'Bronze statue of Lady Justice with balanced scales set against a stately wooden legal chamber in Maharashtra India.',
  },
  {
    id: 'accounting-audit',
    badge: 'Fiscal Health',
    badgeStyle: 'bg-surface-container-highest text-primary',
    title: 'Accounting & Statutory Audit',
    description:
      'Automated maintenance billings, GST returns, TDS compliance, and coordination with authorized cooperative auditors.',
    ctaLabel: 'Review Audit Framework',
    href: 'tel:+919324114939',
    image: accountingImg,
    imageAlt:
      'Executive housing society accounting balance sheet calculator and financial audit tax papers arranged on polished timber table.',
  },
  {
    id: 'agm-sgm-execution',
    badge: 'General Body',
    badgeStyle: 'bg-primary text-on-primary',
    title: 'AGM & SGM Execution',
    description:
      'Flawless notice issuance, agenda framing, voting ledger compilation, and accurate minuting strictly compliant with Rule 63.',
    ctaLabel: 'Streamline Your AGM',
    href: 'tel:+919324114939',
    image: agmImg,
    imageAlt:
      'Annual General Meeting of cooperative society managing committee in executive boardroom session.',
  },
  {
    id: 'record-digitization',
    badge: 'Information Security',
    badgeStyle: 'bg-secondary text-on-secondary',
    title: 'Administrative & Record Digitization',
    description:
      'Physical I-Form, J-Form, Share Certificate registers, and historical society archives migrated to verifiable digital databases.',
    ctaLabel: 'Digitize Society Records',
    href: 'tel:+919324114939',
    image: digitizationImg,
    imageAlt:
      'Two business executives celebrating successful resolution and agreement closing with high five in office.',
  },
  {
    id: 'deemed-conveyance',
    badge: 'Ownership Transfer',
    badgeStyle: 'bg-surface-container-highest text-primary',
    title: 'Deemed Conveyance Execution',
    description:
      'Securing clean land title conveyance from reluctant developers through direct hearings before the Competent Authority.',
    ctaLabel: 'Initiate Conveyance Desk',
    href: 'tel:+919324114939',
    image: conveyanceImg,
    imageAlt:
      'Modern architectural housing society residential tower complex in Thane against bright sunny sky with lush landscaped gardens.',
  },
];
