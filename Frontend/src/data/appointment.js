import { contactDetails } from './contact';

export const consultationTopics = [
  'Society administration',
  'Accounting and maintenance billing',
  'AGM or committee meetings',
  'Compliance and society records',
  'Conveyance or redevelopment',
  'Other',
];

const indiaDate = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function getIndiaDate(date = new Date()) {
  const parts = Object.fromEntries(indiaDate.formatToParts(date).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function createAppointmentUrl(formData) {
  const value = (name) => formData.get(name).trim();
  const notes = value('notes');
  const message = [
    'Hello, I’d like to request a free housing society consultation.',
    '',
    `Name: ${value('name')}`,
    `Phone: ${value('phone')}`,
    `Society: ${value('society')}`,
    `Location: ${value('location')}`,
    `Topic: ${value('topic')}`,
    `Preferred date and time (IST): ${value('date')} at ${value('time')}`,
  ];

  if (notes) message.push('', `Additional context: ${notes}`);

  const url = new URL(contactDetails.whatsappUrl);
  url.searchParams.set('text', message.join('\n'));
  return url.toString();
}
