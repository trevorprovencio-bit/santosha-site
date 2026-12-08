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

export const headerCta = { label: 'Book a class', shortLabel: 'Book', href: '/cooking-classes/' };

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
