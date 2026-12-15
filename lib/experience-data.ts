export type ExperienceItem = {
  role: string;
  company: string;
  type: string;
  date: string;
  duration: string;
  location: string;
  flag: string;
  workMode: "Remote" | "Hybrid" | "On-site";
  logo?: string;
  initials?: string;
  accent: string;
  xp: string;
  details: string[];
};

export const journeyExperiences: ExperienceItem[] = [
  {
    role: "WordPress Developer",
    company: "Nuyew Tech Academy",
    type: "Part-time",
    date: "May 2026 - Present",
    duration: "Present · 8 mos",
    location: "London Area, United Kingdom",
    flag: "🇬🇧",
    workMode: "Remote",
    logo: "/nuyew.jpeg",
    accent: "from-blue-500 to-cyan-500",
    xp: "+850 XP",
    details: ["Built multiple SEO ranking pages for the company."],
  },
  {
    role: "Full Stack Engineer",
    company: "Mangrove",
    type: "Contract",
    date: "Jan 2026 - Aug 2026",
    duration: "8 mos",
    location: "London Area, United Kingdom",
    flag: "🇬🇧",
    workMode: "Remote",
    initials: "M",
    accent: "from-emerald-500 to-teal-500",
    xp: "+2,400 XP",
    details: [
      "Worked in a fast-paced remote environment with teammates across five countries.",
      "Built multiple features across frontend and backend systems.",
      "Delivered UI and implementation-based fixes across the platform.",
      "Built an LMS to support learning the resilience framework.",
    ],
  },
  {
    role: "Frontend Engineer",
    company: "Sippy Life",
    type: "Full-time",
    date: "Jun 2024 - May 2026",
    duration: "2 yrs",
    location: "Lagos State, Nigeria",
    flag: "🇳🇬",
    workMode: "Remote",
    logo: "/sippyImage.png",
    accent: "from-green-500 to-lime-500",
    xp: "+5,200 XP",
    details: [
      "Lead frontend developer for the website.",
      "Moved the project to MVP readiness.",
      "Github PR reviewer for other frontend developers.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Dream Planet Inc",
    type: "Part-time",
    date: "Oct 2024 - Mar 2025",
    duration: "6 mos",
    location: "California, United States",
    flag: "🇺🇸",
    workMode: "Remote",
    initials: "DP",
    accent: "from-indigo-500 to-blue-600",
    xp: "+1,600 XP",
    details: ["Lead developer for the admin build."],
  },
  {
    role: "Web Tutor",
    company: "New Horizons",
    type: "Part-time",
    date: "Mar 2024 - Mar 2025",
    duration: "1 yr 1 mo",
    location: "Nigeria",
    flag: "🇳🇬",
    workMode: "On-site",
    initials: "NH",
    accent: "from-sky-500 to-blue-500",
    xp: "+1,100 XP",
    details: [
      "Tutor for web development.",
      "Nigeria's official NYSC ICT SAED tutors.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Oyaanow Logistics",
    type: "Full-time",
    date: "Sep 2022 - Feb 2023",
    duration: "6 mos",
    location: "Nigeria",
    flag: "🇳🇬",
    workMode: "Hybrid",
    initials: "O",
    accent: "from-rose-500 to-pink-500",
    xp: "+1,400 XP",
    details: [
      "Built responsive interfaces with React.js and SASS.",
      "Integrated APIs and implemented role-based access levels.",
      "Worked closely with the backend team.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Edo State Skills Development Agency (EDOJOBS)",
    type: "Internship",
    date: "Jan 2022 - Jul 2022",
    duration: "7 mos",
    location: "Edo State, Nigeria",
    flag: "🇳🇬",
    workMode: "On-site",
    initials: "ED",
    accent: "from-indigo-500 to-blue-500",
    xp: "+900 XP",
    details: [
      "Developed and maintained React.js applications as part of the internship program.",
      "Supported learners with foundational web development skills.",
    ],
  },
];