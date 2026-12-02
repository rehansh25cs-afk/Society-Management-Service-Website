import accountingImage from '../assets/images/service-accounting.jpg';
import agmImage from '../assets/images/service-agm.jpg';
import conveyanceImage from '../assets/images/service-conveyance.jpg';
import digitizationImage from '../assets/images/service-digitization.jpg';
import legalImage from '../assets/images/service-legal.jpg';
import registrationImage from '../assets/images/service-registration.jpg';

// Fictional stories, ordered newest first. The first entry is featured.
export const newsStoriesData = [
  {
    slug: 'thane-societies-trial-shared-repair-tracker',
    category: 'Maintenance',
    date: '2026-12-01',
    title: 'Thane housing societies trial a shared repair tracker',
    summary: 'A pilot puts repair requests, vendor visits, and progress updates in one place for residents and committee members.',
    image: registrationImage,
    sections: [
      {
        heading: 'What the pilot covers',
        body: 'In this sample scenario, three societies start by tracking repairs to lifts, pumps, and other shared equipment. Each entry shows when the issue was reported, who is handling it, and when residents can expect the next update.',
      },
      {
        heading: 'How committees will assess it',
        body: 'After the first month, the committees compare how long requests took to close and check whether residents received fewer duplicate notices. They use the results to decide whether to include common-area cleaning and security requests.',
      },
    ],
  },
  {
    slug: 'audit-desk-opens-for-society-treasurers',
    category: 'Finance',
    date: '2026-11-28',
    title: 'Weekend audit desk opens for society treasurers',
    summary: 'The trial sessions give treasurers a place to review missing vouchers and reconcile bank entries ahead of audit preparation.',
    image: accountingImage,
    sections: [
      {
        heading: 'What treasurers bring',
        body: 'Attendees bring their latest bank reconciliation, a list of unmatched transactions, and any invoices pending approval. The sessions focus on identifying which gaps the committee can resolve before handing its books over for review.',
      },
      {
        heading: 'What each committee takes away',
        body: 'Each session ends with a short list of outstanding items, their owners, and the date the committee will check progress.',
      },
    ],
  },
  {
    slug: 'committee-shares-redevelopment-comparison',
    category: 'Redevelopment',
    date: '2026-11-25',
    title: 'Committee shares redevelopment proposal comparison with members',
    summary: 'The comparison puts timelines, temporary accommodation, and unresolved questions side by side before a member meeting.',
    image: conveyanceImage,
    sections: [
      {
        heading: 'What members can review',
        body: 'The comparison shows each proposal’s estimated timeline, arrangements for temporary accommodation, and the documents the committee has received. A separate column flags details that still need confirmation.',
      },
      {
        heading: 'What happens at the meeting',
        body: 'The committee will group questions by topic and record which ones require a written response. Members will receive the answers with the next version of the comparison.',
      },
    ],
  },
  {
    slug: 'society-opens-digital-notice-archive',
    category: 'Community',
    date: '2026-11-20',
    title: 'Housing society opens a digital notice archive for residents',
    summary: 'Residents can find meeting notices, water supply updates, and common-area work schedules in a searchable archive.',
    image: digitizationImage,
    sections: [
      {
        heading: 'What residents can access',
        body: 'The archive includes recent notices about meetings and work in shared spaces. Each notice has a publication date and the contact residents can use for questions.',
      },
      {
        heading: 'How the society will keep it current',
        body: 'The office will link updated notices to the records they replace. Residents who rely on the notice board will continue to see the same updates there.',
      },
    ],
  },
  {
    slug: 'society-sets-weekly-records-desk-hours',
    category: 'Committee Notices',
    date: '2026-11-17',
    title: 'Committee sets weekly office hours for records requests',
    summary: 'The new schedule gives members a regular time to submit requests and ask about documents already on file.',
    image: legalImage,
    sections: [
      {
        heading: 'What the office will handle',
        body: 'Members can ask where to find prior meeting notices, share a written request, or follow up on previously requested documents. The staff member on duty will record incoming requests in the society’s register.',
      },
      {
        heading: 'How members will receive updates',
        body: 'The office will give each requester a reference number and a contact for follow-up. The committee will review requests still awaiting action at its next meeting.',
      },
    ],
  },
  {
    slug: 'committee-holds-resident-budget-briefing',
    category: 'Finance',
    date: '2026-11-12',
    title: 'Committee holds a resident briefing on the draft budget',
    summary: 'Residents reviewed expected repair costs, recurring expenses, and the assumptions behind next year’s maintenance estimate.',
    image: agmImage,
    sections: [
      {
        heading: 'What came up in the briefing',
        body: 'The treasurer explained changes to common-area electricity, planned repairs, and service contracts. Members asked the committee to show how the estimate would change if planned lift work moved to a later quarter.',
      },
      {
        heading: 'What the committee will share next',
        body: 'The draft will include a comparison of both repair schedules and the related cash requirements. The committee will circulate it with answers to questions raised at the briefing.',
      },
    ],
  },
  {
    slug: 'society-tests-new-lift-service-notices',
    category: 'Maintenance',
    date: '2026-11-08',
    title: 'Society tests advance notices for scheduled lift servicing',
    summary: 'The first trial gives residents a clearer window for service interruptions and lists the lifts that will stay open.',
    image: registrationImage,
    sections: [
      {
        heading: 'What changed in the notices',
        body: 'The society now lists the affected lift, expected start and finish times, and the help desk number. The same message appears in the lobby and in the residents’ notice channel.',
      },
      {
        heading: 'What the office is tracking',
        body: 'The office records when work starts, when the lift comes back into service, and whether residents had to ask for clarification. The committee will use that feedback before adopting the format for other maintenance work.',
      },
    ],
  },
];
