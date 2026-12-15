export type ProjectRarity = "legendary" | "epic" | "rare";

export type JourneyProject = {
  slug: string;
  navLabel: string;
  chapter: string;
  title: string;
  category: string;
  link: string;
  cover: string;
  tags: string[];
  story: string;
  outcome: string;
  badge: string | null;
  rarity: ProjectRarity;
  /** Scene character / mood art for this stop */
  characterSrc?: string;
};

export const journeyProjects: JourneyProject[] = [
  {
    slug: "project-sippy",
    navLabel: "Sippy",
    chapter: "05",
    title: "Sippy Life",
    category: "Commerce · MVP",
    link: "https://www.sippy.life/",
    cover: "/newsippy.jpeg",
    tags: ["Next.js", "Paystack", "CRUD", "Team"],
    story:
      "Lead frontend on a live product codebase — shipping modern UI, payments, and CRUD flows with a tight three-dev squad.",
    outcome: "MVP-ready platform · Paystack integration · PR review lead",
    badge: null,
    rarity: "legendary",
    characterSrc: "/character-front.png",
  },
  {
    slug: "project-molavikhaus",
    navLabel: "Molavikhaus",
    chapter: "06",
    title: "Molavikhaus",
    category: "Hospitality · Admin",
    link: "https://www.molavikhaus.com/",
    cover: "/molavikhaus.jpeg",
    tags: ["Next.js", "Admin", "Paystack"],
    story:
      "Hotel guest experience plus admin dashboard — templates to branded pages and payment flows end to end.",
    outcome: "Guest site + ops dashboard · payment hooks",
    badge: "Vibe coded",
    rarity: "epic",
    characterSrc: "/character-phone.gif",
  },
  {
    slug: "project-miracle",
    navLabel: "Miracle",
    chapter: "07",
    title: "Miracle Portfolio",
    category: "Brand · Motion",
    link: "https://miracle-bello.vercel.app/",
    cover: "/miraclebellz.png",
    tags: ["Next.js", "Animation", "Conversion"],
    story:
      "Portfolio for a social media manager — bold type, motion, and layout tuned for hiring managers, not generic templates.",
    outcome: "Scroll-driven story · high-contrast brand",
    badge: "Vibe coded",
    rarity: "epic",
    characterSrc: "/character-front.png",
  },
  {
    slug: "project-nuyew",
    navLabel: "Nuyew",
    chapter: "08",
    title: "Nuyew Tech Academy",
    category: "WordPress · Careers",
    link: "https://www.nuyew.academy/",
    cover: "/nuyew.jpeg",
    tags: ["WordPress", "CMS", "SEO"],
    story:
      "UK tech career academy site — pathways, funding, and student support content built for search and clarity.",
    outcome: "SEO landing system · academy IA",
    badge: null,
    rarity: "rare",
    characterSrc: "/character-typing.gif",
  },
  {
    slug: "project-kradle",
    navLabel: "Kradle",
    chapter: "09",
    title: "Kradle Africa",
    category: "Production · Marketing",
    link: "https://kradleafrica.com/",
    cover: "/kradleImage.png",
    tags: ["Next.js", "Responsive", "Production"],
    story:
      "Company marketing site with responsive layout, clear information architecture, and polish through launch.",
    outcome: "Production UX · responsive system",
    badge: null,
    rarity: "rare",
    characterSrc: "/character-stride.png",
  },
];