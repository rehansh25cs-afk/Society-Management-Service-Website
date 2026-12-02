import accountingImage from '../assets/images/service-accounting.jpg';
import agmImage from '../assets/images/service-agm.jpg';
import conveyanceImage from '../assets/images/service-conveyance.jpg';
import digitizationImage from '../assets/images/service-digitization.jpg';
import legalImage from '../assets/images/service-legal.jpg';
import registrationImage from '../assets/images/service-registration.jpg';

// The first entry is featured on the blog landing page.
export const blogPostsData = [
  {
    slug: 'prepare-for-your-housing-society-agm',
    category: 'AGM & Meetings',
    date: '2026-11-24',
    title: 'A practical checklist for your housing society AGM',
    summary: 'Give the committee a clear plan for preparing the agenda, sharing accounts, and following through on decisions.',
    image: agmImage,
    sections: [
      {
        heading: 'Build the agenda around decisions',
        body: 'List the decisions members will be asked to make. Give each item an owner and identify the supporting papers, such as the accounts, vendor estimates, or previous meeting minutes. A short explanation beside each item helps members prepare questions.',
      },
      {
        heading: 'Prepare a single meeting pack',
        body: 'Keep the agenda, reports, and relevant attachments together. Ask one committee member to check that the documents are current, legible, and numbered consistently before the pack goes out.',
      },
      {
        heading: 'Record decisions and assign follow-up',
        body: 'Capture the decision, who owns the next step, and when the committee will check progress. Put those items on the next committee agenda so they stay visible after the AGM.',
      },
    ],
  },
  {
    slug: 'make-maintenance-bills-easier-to-read',
    category: 'Finance',
    date: '2026-11-18',
    title: 'How to make monthly maintenance bills easier to read',
    summary: 'A clearer bill helps members understand what they owe, what they have paid, and where to raise a question.',
    image: accountingImage,
    sections: [
      {
        heading: 'Show how the balance adds up',
        body: 'Use separate lines for the opening balance, this month’s charges, payments received, and any adjustments. Give each charge a clear name and flag anything that appears for the first time.',
      },
      {
        heading: 'Make it easy to query a charge',
        body: 'Include one contact and ask members to quote the bill month and flat number. Review recurring questions as a committee and revise the next bill where a label or amount regularly causes confusion.',
      },
    ],
  },
  {
    slug: 'organize-documents-for-conveyance',
    category: 'Compliance',
    date: '2026-11-12',
    title: 'How to organize society records for a conveyance review',
    summary: 'Build a document inventory before your committee schedules its first review.',
    image: conveyanceImage,
    sections: [
      {
        heading: 'Record what the society already holds',
        body: 'Start with an inventory of available property records, building approvals, agreements, and registration papers. Record the source, date, and location of each document so the reviewer can distinguish originals from working copies.',
      },
      {
        heading: 'Track gaps alongside the inventory',
        body: 'List missing or unclear records separately, along with the person following up and the status of the request. Bring that list and the inventory to the review so the committee can agree on next steps.',
      },
    ],
  },
  {
    slug: 'build-a-digital-society-records-folder',
    category: 'Technology',
    date: '2026-11-05',
    title: 'A simple digital filing system for society records',
    summary: 'Set up folders, file names, and access permissions that a future committee can understand.',
    image: digitizationImage,
    sections: [
      {
        heading: 'Organize records by the work they support',
        body: 'Start with folders for meetings, accounts, vendors, and building records. Use a consistent date and subject in file names so the latest approval or signed minutes can be found without opening every file.',
      },
      {
        heading: 'Set access before sharing',
        body: 'Choose who can edit and who can view each folder. Keep personal records in a restricted location, document how the backup works, and update access when committee members change.',
      },
    ],
  },
  {
    slug: 'plan-a-committee-handover',
    category: 'Society Management',
    date: '2026-10-28',
    title: 'What to cover in a managing committee handover',
    summary: 'Help incoming members take over open decisions, vendor contacts, and routine work with fewer gaps.',
    image: registrationImage,
    sections: [
      {
        heading: 'Start with the work still in progress',
        body: 'Prepare a list of open repairs, member queries, payments, and upcoming meetings. Include the latest decision, next action, and relevant contact for each item.',
      },
      {
        heading: 'Walk through a typical month',
        body: 'Show the incoming committee how the society prepares bills, approves invoices, and responds to residents. Give members a shared calendar and confirm who owns each recurring responsibility.',
      },
    ],
  },
  {
    slug: 'keep-a-committee-compliance-calendar',
    category: 'Compliance',
    date: '2026-10-21',
    title: 'How to build a compliance calendar your committee will use',
    summary: 'Put recurring reviews, paperwork, and reminders in a place the whole committee can see.',
    image: legalImage,
    sections: [
      {
        heading: 'Collect obligations in one place',
        body: 'Review the society’s previous records and ask the relevant adviser to confirm which dates apply to the current year. Give each calendar entry a responsible person and a link to the supporting file.',
      },
      {
        heading: 'Review the next month at each meeting',
        body: 'Use a short standing agenda item to check what is due, what is waiting on another person, and what can be marked complete. Keep a record of the actual submission or completion date.',
      },
    ],
  },
  {
    slug: 'turn-meeting-minutes-into-an-action-list',
    category: 'AGM & Meetings',
    date: '2026-10-14',
    title: 'Turn committee meeting minutes into an action list',
    summary: 'A short follow-up list keeps repairs, member replies, and vendor decisions moving between meetings.',
    image: agmImage,
    sections: [
      {
        heading: 'Write down the next step as a task',
        body: 'After recording a decision in the minutes, capture any follow-up in a shared action list. For a repair, that could be collecting estimates, scheduling access, or confirming the work is finished.',
      },
      {
        heading: 'Give every open item an owner',
        body: 'Record who will update the list and when the committee expects to hear back. At the next meeting, review open items first and include links to the related approvals or correspondence.',
      },
    ],
  },
];
