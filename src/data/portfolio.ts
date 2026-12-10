export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  badge?: string;
  externalUrl?: string;
  links?: ProjectLink[];
  natureNote: string;
  archiveDetails: {
    problem?: string;
    context: string;
    focus: string[];
    notes: string;
  };
  /** Optional real image URL if replacing the art-directed visual composition */
  imageSrc?: string;
}

export interface ExperienceItem {
  number: string;
  organization: string;
  role: string;
  period: string;
  description: string;
  focusTags: string[];
}

export interface ContactLinkItem {
  label: string;
  displayValue: string;
  href?: string;
  isPlaceholder: boolean;
}

export const SITE_META = {
  name: 'SEJAL GUPTA',
  role: 'DESIGNER / DEVELOPER',
  centralIdea: 'I design things. I build things. Sometimes I do both.',
  identityLine: 'Designer by instinct. Developer by craft.',
  heroSupporting:
    'I explore the space between visual storytelling, digital experiences and the things that make people feel something.',
  annotations: {
    figure: 'FIG. 01 — A WORK IN PROGRESS',
    practice: 'DESIGN / DEVELOPMENT / EVERYTHING IN BETWEEN',
  },
  footerLine: 'DESIGNED WITH CURIOSITY. BUILT WITH INTENTION.',
  copyright: '© 2026 SEJAL GUPTA',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'your-regular-company',
    number: '01',
    title: 'Your Regular Company',
    category: 'WEB DESIGN / CREATIVE DEVELOPMENT',
    description:
      'Designed and developed a personal portfolio for a designer — shaping its visual storytelling, editorial layout, and front-end build end to end.',
    badge: 'DESIGNED + BUILT',
    externalUrl: 'https://www.yourregularcompany.com/',
    links: [
      {
        label: 'VISIT LIVE WEBSITE',
        url: 'https://www.yourregularcompany.com/',
      },
      {
        label: 'FIGMA DESIGN FILE',
        url: 'https://www.figma.com/design/BYoWkEEbeBqAI1SG3r3ec4/Untitled?node-id=0-1&p=f&t=q6EFuN2SqS4GDDve-0',
      },
    ],
    natureNote: 'DESIGNER PORTFOLIO · LIVE WEB EXPERIENCE',
    archiveDetails: {
      context:
        'A bespoke portfolio website designed and built for a fellow designer — balancing expressive visual storytelling with clean, responsive front-end engineering.',
      focus: ['Portfolio Design', 'Visual Storytelling', 'Front-End Development'],
      notes:
        'Handled both design direction and implementation in code to preserve typographic pacing, motion feel, and layout precision.',
    },
    imageSrc: '/images/yrc.png',
  },
  {
    id: 'qala',
    number: '02',
    title: 'Qala',
    category: 'PRODUCT DESIGN / UX / VISUAL STORYTELLING',
    description:
      "Celebrating and preserving India's artisanal heritage — a storytelling-first platform helping local artisans build an identity, share their journey, and find the recognition and worth they deserve.",
    badge: 'CASE STUDY + FIGMA',
    links: [
      {
        label: 'BEHANCE CASE STUDY',
        url: 'https://www.behance.net/gallery/240719311/Qala?platform=direct',
      },
      {
        label: 'FIGMA DESIGN FILE',
        url: 'https://www.figma.com/design/FMmUsdwUIYCjrd4Fe9GpqM/QALA?node-id=0-1&t=6uC3rtRxAZOoV0ac-1',
      },
    ],
    natureNote: 'ARTISAN STORYTELLING PLATFORM · COLLABORATIVE PROJECT',
    archiveDetails: {
      problem:
        'Local artisans carry generations of skill and culture, yet their work often goes unseen and undervalued. Without digital visibility or a way to share their stories, they struggle to stand out against mass-produced goods.',
      context:
        "Created by a group of individuals to celebrate and preserve India's artisanal heritage through immersive storytelling and handcrafted experiences.",
      focus: [
        'Artisan Identity & Journey',
        'Story-First Discovery UX',
        'Buyer–Maker Connection',
      ],
      notes:
        'Designed so stories stand out first — enabling artisans to express their craft journey, build presence on the platform, and sell their handmade work with dignity and worth.',
    },
    imageSrc: '/images/qala.png',
  },
  {
    id: 'unisphere',
    number: '03',
    title: 'Unisphere',
    category: 'PRODUCT DESIGN / APP & WEB SYSTEMS',
    description:
      'An in-house university platform started by seniors to unify campus operations across separate Administration and Student portals — spanning mobile app and web designs for ~4,000–5,000 live users.',
    badge: '4K–5K LIVE USERS',
    links: [
      {
        label: 'FIGMA DESIGN FILE',
        url: 'https://www.figma.com/design/kjK1jy0Y5sAR7LFr3GLj2Y/Warden-Module-UNISPHERE?node-id=2269-2072&p=f&t=j45ymhtNkJboC8C3-0',
      },
    ],
    natureNote: 'IN-HOUSE UNIVERSITY PLATFORM · APP & WEB',
    archiveDetails: {
      context:
        'Started in-house by seniors to bring scattered university operations onto one unified platform serving roughly 4,000 to 5,000 active campus users.',
      focus: [
        'Student Portal (App & Web)',
        'Administration Portal',
        'Operational UX & UI Systems',
      ],
      notes:
        'Designed across distinct Administration and Student workflows on both mobile app and web interfaces to support daily university operations at campus scale.',
    },
    imageSrc: '/images/unisphere.png',
  },
  {
    id: 'brand-visual-experiments',
    number: '04',
    title: 'Brand & Visual Experiments',
    category: 'VISUAL IDENTITY / POSTERS / SOCIAL DESIGN',
    description:
      'A curated collection of posters, social media posts, and visual branding work — including pieces for Overnight Oats, Tokeki, and campus club campaigns.',
    natureNote: 'BRANDING, POSTERS & VISUAL EXPLORATIONS',
    archiveDetails: {
      context:
        'Hands-on visual branding and layout explorations spanning posters, social media series, and community campaigns.',
      focus: [
        'Overnight Oats Posters & Posts',
        'Tokeki Brand Visuals',
        'Social Media Grids',
        'Student Club Campaigns',
      ],
      notes:
        'Created to explore visual voice, print-inspired poster hierarchy, cohesive social grids, and memorable brand storytelling across formats.',
    },
    imageSrc: '/images/experiments-preview.svg',
  },
];

export const ABOUT_CONTENT = {
  heading: 'A little about the person behind the pixels.',
  salutation: "Hello, I'm Sejal.",
  paragraphs: [
    "I'm a computer science student who finds herself equally drawn to visual expression and logical problem-solving.",
    'I enjoy making things — from digital interfaces and visual identities to little experiments that live somewhere between design and technology.',
    'I like thoughtful details, unconventional ideas, good typography, and figuring out how things work.',
    "Sometimes I'm moving pixels around in Figma. Sometimes I'm making those pixels do something with code.",
  ],
  labels: ['DESIGN', 'DEVELOPMENT', 'EXPERIMENTATION'],
  /** Set portraitImageSrc to a photo path (e.g., '/images/sejal.png') when ready */
  portraitImageSrc: '/images/sejal.png',
  portraitCaption: 'PLATE 01 — SEJAL GUPTA',
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    number: '01',
    organization: 'UNISPHERE, BMU',
    role: 'Technical Lead',
    period: '2024 — Present',
    description:
      'Working across product interfaces, web experiences, design decisions and development.',
    focusTags: ['Product Interfaces', 'Web Experiences', 'Design & Engineering'],
  },
  {
    number: '02',
    organization: 'ACM BMU',
    role: 'Membership Chair',
    period: '2024 — Present',
    description:
      'Creating digital communication, event experiences and visual material for the student community.',
    focusTags: ['Digital Communication', 'Event Experiences', 'Visual Material'],
  },
];

export const CONTACT_CONTENT = {
  heading: 'Have something interesting in mind?',
  supporting: "Let's make something worth looking at.",
  links: [
    {
      label: 'Email',
      displayValue: 'guptasejal1212@gmail.com',
      href: 'mailto:guptasejal1212@gmail.com',
      isPlaceholder: false,
    },
    {
      label: 'LinkedIn',
      displayValue: 'linkedin.com/in/sejal-gupta-943832291',
      href: 'https://www.linkedin.com/in/sejal-gupta-943832291/',
      isPlaceholder: false,
    },
    {
      label: 'Behance',
      displayValue: 'behance.net/guptaji1212',
      href: 'https://www.behance.net/guptaji1212',
      isPlaceholder: false,
    },
    // {
    //   label: 'Resume',
    //   displayValue: '[RESUME URL PLACEHOLDER]',
    //   href: undefined,
    //   isPlaceholder: true,
    // },
  ] as ContactLinkItem[],
};
