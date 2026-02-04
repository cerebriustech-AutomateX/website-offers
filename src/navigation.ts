import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Templates',
      links: [
        {
          text: 'Plumber',
          href: getPermalink('/plumber'),
        },
        {
          text: 'Electrician',
          href: getPermalink('/electrician'),
        },
        {
          text: 'Coach',
          href: getPermalink('/coach'),
        },
      ],
    },
    {
      text: 'Features',
      href: getPermalink('/#features'),
    },
  ],
  actions: [{ text: 'Get Free Audit', href: 'https://calendly.com/cerebrius', target: '_blank' }],
};

export const footerData = {
  links: [
    {
      title: 'Templates',
      links: [
        { text: 'Plumber', href: getPermalink('/plumber') },
        { text: 'Electrician', href: getPermalink('/electrician') },
        { text: 'Coach', href: getPermalink('/coach') },
      ],
    },
    {
      title: 'Services',
      links: [
        { text: 'Website Design', href: '#' },
        { text: 'SEO Optimization', href: '#' },
        { text: 'Lead Capture', href: '#' },
        { text: 'Contact Forms', href: '#' },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About', href: '#' },
        { text: 'Contact', href: 'https://calendly.com/cerebrius' },
        { text: 'Pricing', href: '/#templates' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [],
  footNote: `
    Built by <a class="text-white underline drop-shadow-[0_0_6px_rgba(255,255,255,0.4)] hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]" href="/">Cerebrius</a> — Helping You Sell Smarter
  `,
  theme: 'dark',
};
