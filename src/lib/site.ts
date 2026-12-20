export const SITE = {
  name: 'Route & Rucksack',
  tagline: 'Smarter gear choices. Better trails, wherever you go.',
  description:
    'Independent hiking guides, practical gear research and trekking insights — from everyday hikes to adventures in Pakistan’s northern mountains.',
  url: 'https://routeandrucksack.site',
};

export const AUTHOR = {
  name: 'Abu Sufyan',
  slug: 'abu-sufyan',
  url: 'https://routeandrucksack.site/author/abu-sufyan/',
  role: 'Founder & Editor, Route & Rucksack',
  jobTitle: 'Indie Maker & Tool Builder',
  location: 'Lahore, Punjab, Pakistan',
  photo: 'https://abusufyan.xyz/abu-sufyan-profile.jpg',
  website: 'https://abusufyan.xyz',
  github: 'https://github.com/abusufyan-netizen',
  bio: 'Abu Sufyan is a solo indie maker and tool builder based in Lahore, Pakistan, and the founder and editor of Route & Rucksack. He has built 11 live web projects — including WebToolkit Pro, Severance Calculator and TradeConvert — specialising in fast, privacy-first tools, technical SEO and sourced, verifiable data. On Route & Rucksack he applies that same standard to hiking: research-based gear guides that compare manufacturer specifications and credible independent sources, and Pakistan trekking guides planned with local knowledge and dated, checked logistics. Guides are labelled research-based where no hands-on testing has taken place — no invented ratings, prices or testing claims.',
};

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Gear Reviews', href: '/gear-reviews/' },
  { label: 'Buying Guides', href: '/buying-guides/' },
  { label: 'Pakistan Treks', href: '/pakistan-treks/' },
  { label: 'Hiking Tips', href: '/hiking-tips/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const CATEGORIES = {
  'gear-reviews': {
    label: 'Gear Reviews',
    href: '/gear-reviews/',
    intro:
      'Research-based reviews and comparisons for hiking gloves, socks, backpacks and trekking poles — with sources, trade-offs and clear limits on what has and has not been tested.',
    planned: [
      'Best hiking gloves',
      'Best waterproof hiking gloves',
      'Best winter hiking gloves',
      'Best hiking socks',
      'Best merino wool hiking socks',
      'Best lightweight hiking backpacks',
      'Best trekking poles for beginners',
    ],
  },
  'buying-guides': {
    label: 'Buying Guides',
    href: '/buying-guides/',
    intro:
      'Buyer education first: fit, materials, sizing, climate and the mistakes to avoid, so a shortlist actually matches the trail you have planned.',
    planned: [
      'Hiking gloves vs ski gloves',
      'Merino wool vs synthetic hiking socks',
      'Best 20L hiking backpack',
      'Best daypack for hiking',
      'Carbon vs aluminium trekking poles',
    ],
  },
  'pakistan-treks': {
    label: 'Pakistan Treks',
    href: '/pakistan-treks/',
    intro:
      'Locally informed planning guides for Pakistan’s northern mountains. Route, permit, transport and safety details will be sourced and dated before publication — never filled in from guesswork.',
    planned: [
      'Best hikes in Pakistan',
      'Fairy Meadows trek guide',
      'Best time to visit Fairy Meadows',
      'K2 Base Camp trek packing list',
      'Rakaposhi Base Camp trek guide',
      'Best hikes in Hunza',
      'Deosai hiking guide',
      'Margalla Hills hiking trails',
    ],
  },
  'hiking-tips': {
    label: 'Hiking Tips',
    href: '/hiking-tips/',
    intro:
      'Preparation, clothing, safety and skills for beginner-to-intermediate hikers, written to be useful before you buy anything.',
    planned: [
      'Essential hiking tips for beginners',
      'How to choose the right hiking gear',
      'Hiking in cold weather',
      'Trekking checklist',
    ],
  },
} as const;

export type CategorySlug = keyof typeof CATEGORIES;

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
