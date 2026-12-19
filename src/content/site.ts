export const STUDIO_NAME = "Bri's Weddings";

export const nav = [
  { label: 'Portfolio', href: '#work' },
  { label: 'Films', href: '#film' },
  { label: 'Investment', href: '#invest' },
  { label: 'Meet us', href: '#team' },
  { label: 'Contact', href: '#inquire' },
] as const;

export const hero = {
  eyebrow: 'Wedding photography & film',
  h1Line1: 'Your whole day,',
  h1Line2: 'kept beautifully.',
  body: 'Soft light, unhurried moments and films you will actually rewatch. We document weddings the way they felt, not the way they were staged.',
  ctaPrimary: { label: 'Start your inquiry', href: '#inquire' },
  ctaSecondary: { label: 'See recent weddings', href: '#work' },
  teamIntro: "Hi, we're Brizo & Sabrina.",
  teamLink: { label: 'Meet the team', href: '#team' },
  bookingBadge: 'Now booking 2027',
} as const;

export type SceneId = 'sA' | 'sB' | 'sC' | 'sD' | 'sE' | 'sF';

export interface GalleryItem {
  scene: SceneId;
  /** Path to a real photo under /public — omit to show the SVG scene */
  image?: string;
  alt: string;
  caption: string;
}

export const recentWeddings: GalleryItem[] = [
  {
    scene: 'sA',
    alt: 'Illustration of a ceremony under a floral arch',
    caption: '[Couple names] · [Venue]',
  },
  {
    scene: 'sB',
    alt: 'Illustration of wedding rings on a table',
    caption: '[Couple names] · [Venue]',
  },
  {
    scene: 'sE',
    alt: 'Illustration of a floral bouquet arrangement',
    caption: '[Couple names] · [Venue]',
  },
  {
    scene: 'sC',
    alt: 'Illustration of a first dance under string lights',
    caption: '[Couple names] · [Venue]',
  },
];

export const featuredFilm = {
  eyebrow: 'Featured film',
  title: "[Couple names]' wedding film",
  meta: '[Venue] · [Month, year]',
  note: 'A short note on what made this day special.',
  link: { label: 'Watch more films →', href: '#film' },
  still: {
    scene: 'sF' as SceneId,
    alt: 'Film still of a couple at dusk',
  },
} as const;

export const packages = [
  {
    name: 'Photography',
    description:
      'Full-day coverage, a private online gallery and fully edited images, delivered in six weeks.',
    price: '[YOUR PRICE]',
    featured: false,
  },
  {
    name: 'Content Creation',
    description:
      'Candid, behind-the-scenes coverage — the raw emotions and in-between moments captured exactly as they felt.',
    price: '[YOUR PRICE]',
    featured: false,
  },
  {
    name: 'The pairing',
    description:
      'One calm team for both. Photos and content that complement each other, and one fewer vendor to coordinate.',
    price: '[YOUR PRICE]',
    featured: true,
  },
] as const;

export const team = {
  eyebrow: 'Meet the team',
  heading: 'Two perspectives, one story.',
  lead: {
    role: 'Lead photographer',
    name: 'Brizo',
    bio: 'I capture your most meaningful moments through timeless, intentional photography — creating images that feel authentic, effortlessly beautiful, and worth cherishing for generations to come.',
    image: '/team/lead.jpg',
    alt: 'Portrait of the lead photographer',
  },
  second: {
    role: 'Content Creator',
    name: 'Sabrina',
    bio: 'I capture the in-between moments, raw emotions, and little details that often go unnoticed — candid, behind-the-scenes content that lets you relive your day as it truly felt.',
    image: '/team/second.jpg',
    alt: 'Portrait of the second shooter',
  },
} as const;

export const socialStrip = {
  heading: 'Follow along',
  handle: '@yourstudio',
  tiles: ['sD', 'sB', 'sC', 'sE', 'sA', 'sD'] as SceneId[],
} as const;

export const testimonial = {
  quote: '[A line from a real couple goes here.]',
  attribution: '[Couple names]',
} as const;

export const inquire = {
  eyebrow: 'Inquire',
  heading: 'Is your date still open?',
  body: 'Tell us when and where. We reply within two days with availability and a gentle next step.',
  interests: ['Photography', 'Film', 'Photography and film'] as const,
} as const;

export const footer = {
  copyright: `© ${STUDIO_NAME}`,
  links: 'Instagram · Pinterest · hello@[yourstudio].com',
} as const;
