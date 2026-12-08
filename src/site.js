/* Things every page shares: asset paths, the header nav and the footer columns. */

/* The URL of a file in public/assets, for example asset('img/liz-portrait.jpg'). */
export const asset = (path) => `${import.meta.env.BASE_URL}assets/${path}`;

export const navLinks = [
  { label: 'Cooking classes', href: '/cooking-classes/' },
  { label: 'Catering', href: '/catering/' },
  { label: 'Events', href: '/events/' },
  { label: 'Cookbook', href: '/cookbook/' },
  { label: 'About Liz', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

/* What a visitor can ask Liz about. The keys travel in contact links (?interest=classes);
   the values are the checkbox labels on the contact form. */
export const interests = {
  classes: 'Cooking classes',
  catering: 'Catering & events',
  farm: 'Farm-to-table experience',
  consulting: 'Menu consulting',
  cookbook: 'Kitchen Contentment cookbook',
};

/* The specific thing they picked (?topic=virtual), named back to them above the form. */
export const topics = {
  'in-person': 'In-person class',
  virtual: 'Virtual class',
  dinner: 'Interactive dinner',
  'gift-1': 'Gift certificate for 1 ($125.00)',
  'gift-2': 'Gift certificate for 2 ($200.00)',
  discovery: 'Menu consulting discovery session', plated: 'Plated catering', buffet: 'Buffet catering', vending: 'Food vending',
};

/* A link to the contact form with the visitor's choice already made:
   ask('classes', 'virtual') ticks "Cooking classes" and names the virtual class. */
export const ask = (interest, topic) => `/contact/?interest=${interest}${topic ? `&topic=${topic}` : ''}#form`;

/* The one label for asking Liz for a class. Classes are arranged by email, not booked online. */
export const requestClass = 'Request a class date';

export const headerCta = { label: requestClass, shortLabel: 'Request', href: ask('classes') };

export const footerColumns = [
  { title: 'Work with Liz', links: [
    { label: 'Cooking classes', href: '/cooking-classes/' },
    { label: 'Catering & events', href: '/catering/' },
    { label: 'Farm-to-table experiences', href: '/catering/#farm-to-table' },
    { label: 'Menu consulting', href: '/catering/#consulting' },
  ] },
  { title: 'Shop', links: [
    { label: 'Kitchen Contentment cookbook', href: '/cookbook/' },
    { label: 'Class gift certificates', href: '/cookbook/#gift' },
  ] },
  { title: 'Connect', links: [
    { label: 'Contact Chef Liz', href: '/contact/' },
    { label: 'Newsletter sign up', href: '/#newsletter' },
    { label: 'Media & podcasts', href: '/about/#media' },
    { label: 'Instagram', href: 'https://www.instagram.com/santoshanutrition' },
  ] },
  { title: 'Good to know', links: [
    { label: 'FAQ', href: '/contact/#faq' },
    { label: 'Testimonials', href: '/about/#testimonials' },
    { label: 'Medical disclaimer', href: '/contact/#disclaimer' },
  ] },
];
