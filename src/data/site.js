// Central business information — used across the app.
export const SITE = {
  legalName: 'TRAVIA EDUCATION CONSULTANTS (PRIVATE) LIMITED',
  name: 'TRAVIA',
  nameFull: 'TRAVIA Education Consultants',
  tagline: 'Shanghai • Rawalpindi',
  whatsappNumber: '+92-313-5182863',
  whatsappLink: 'https://wa.me/923135182863',
  email: 'info@travia.pk',
  facebook: 'https://www.facebook.com/traviaedu/',
  address: {
    line1: 'Office 104, 2nd Floor, Gold Point Mall',
    line2: 'Murree Rd, Mohallah Mitterpura Amirpura',
    city: 'Rawalpindi, 43600, Pakistan',
    full: 'Office 104, 2nd Floor, Gold Point Mall, Murree Rd, Mohallah Mitterpura Amirpura, Rawalpindi, 43600, Pakistan',
  },
  coordinates: { lat: 33.62401220759888, lng: 73.06832320000001 },
  mapEmbed:
    'https://www.google.com/maps?q=33.62401220759888,73.06832320000001&hl=en&z=16&output=embed',
}

/** Build a WhatsApp link with a pre-filled, URL-encoded message. */
export const waLink = (message) =>
  message ? `${SITE.whatsappLink}?text=${encodeURIComponent(message)}` : SITE.whatsappLink
