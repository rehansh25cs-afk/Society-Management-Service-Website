const phone = '+919324114939';
const address = 'Nilgiri Upvan CHS, Gawandbaug, Near Upvan Lake, Thane West 400610, Maharashtra';

export const contactDetails = {
  displayPhone: '+91 93241 14939',
  phoneUrl: `tel:${phone}`,
  whatsappUrl: `https://wa.me/${phone.slice(1)}`,
  email: 'enquiry@puranikassociates.com',
  address,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  officeHours: [
    { days: 'Monday–Friday', hours: '9:00 AM–6:00 PM' },
    { days: 'Saturday', hours: '10:00 AM–4:00 PM' },
    { days: 'Sunday', hours: 'By appointment' },
  ],
};
