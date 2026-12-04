/* Global site settings. Edit contact details here. */
export const SITE = {
  name: 'Hytham Studios',
  tagline: 'Ideas. Made Visible.',
  description:
    'Hytham Studios is a creative marketing agency that provides businesses with complete creative, digital and marketing solutions.',
  email: 'hello@hythamstudios.com',
  phone: '', // e.g. '+971 50 000 0000' (shown in the footer and contact page when set)
  // WhatsApp number in international format, digits only (e.g. '971500000000').
  // While empty, every WhatsApp button falls back to the contact page.
  whatsapp: '',
  // Booking link (Calendly, Cal.com…). While empty, "Book a call" goes to /contact.
  booking: '',
  domain: 'hythamstudios.com',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/' },
    { label: 'YouTube', href: 'https://youtube.com/' },
    { label: 'Behance', href: 'https://behance.net/' },
  ],
  // Offices shown in the footer and contact page with a live local clock.
  // Example: { city: 'Dubai', tz: 'Asia/Dubai', note: 'Head office' }
  // While empty, the footer shows a "working worldwide" card instead.
  offices: [],
};

export const whatsappHref = (text = "Hi Hytham Studios, I'd like to talk about a project.") =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}` : '/contact';

export const bookingHref = () => SITE.booking || '/contact';

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

/* Client names from the existing site. Replace with logo files when ready. */
export const CLIENTS = ['FundedFast', 'Wayond', 'Wayond Plus', 'ISSIX', 'MFC', 'Prime Funding'];
