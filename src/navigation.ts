import { programs } from './data/programs';
import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

const programLinks = [
  { text: 'Program Directory', href: getPermalink('/initiatives') },
  { text: 'Find a Service', href: getPermalink('/services') },
];
const educationLinks = [
  { text: 'War on Drugs', href: getPermalink('/war-on-drugs') },
  { text: 'Restorative Justice', href: getPermalink('/restorative-justice') },
];
const policies = [
  { text: 'Bylaws', href: getPermalink('/bylaws') },
  { text: 'Ethical Code of Conduct', href: getPermalink('/code-of-conduct') },
];

export const headerData = {
  links: [
    { text: 'About HTA', href: getPermalink('/about') },
    { text: 'Programs', links: programLinks },
    { text: 'Education', links: educationLinks },
    { text: 'Governance', links: [{ text: 'Board of Directors', href: getPermalink('/board') }, ...policies] },
    { text: 'Contact', href: getPermalink('/contact') },
  ],
  actions: [{ variant: 'primary' as const, text: 'Join', href: getPermalink('/join') }],
};

export const footerData = {
  links: [
    {
      title: 'Organization',
      links: [
        { text: 'About HTA', href: getPermalink('/about') },
        { text: 'Board of Directors', href: getPermalink('/board') },
        { text: 'News', href: getBlogPermalink() },
        { text: 'Contact', href: getPermalink('/contact') },
      ],
    },
    {
      title: 'Programs',
      links: [...programLinks, ...programs.map(({ name, href }) => ({ text: name, href }))],
    },
    { title: 'Education', links: educationLinks },
    {
      title: 'Get Involved',
      links: [
        { text: 'Ways to Help', href: getPermalink('/pricing') },
        { text: 'Join', href: getPermalink('/join') },
        { text: 'Volunteer Application', href: getPermalink('/volunteer-app') },
        { text: 'Board Application', href: getPermalink('/board-app') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Privacy', href: getPermalink('/privacy') },
    { text: 'Terms', href: getPermalink('/terms') },
    ...policies,
  ],
  socialLinks: [
    {
      ariaLabel: 'Facebook',
      icon: 'tabler:brand-facebook',
      href: 'https://www.facebook.com/profile.php?id=61569597747801',
    },
    {
      ariaLabel: 'GitHub',
      icon: 'tabler:brand-github',
      href: 'https://github.com/HeartlandTranspersonalAlliance',
    },
    {
      ariaLabel: 'RSS',
      icon: 'tabler:rss',
      href: getAsset('/rss.xml'),
    },
  ],
  footNote: 'Heartland Transpersonal Alliance is a registered 501(c)(3) nonprofit incorporated in Missouri.',
};
