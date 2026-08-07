import Image from "next/image";
import Title from "./Title";

type ExperienceItem = {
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
  details: string[];
};

const experiences: ExperienceItem[] = [
  {
    role: "WordPress Developer",
    company: "Nuyew Tech Academy",
    type: "Remote",
    date: "May 2026 - Current",
    duration: "Current",
    location: "United Kingdom",
    flag: "🇬🇧",
    workMode: "Remote",
    logo: "/nuyew.jpeg",
    accent: "from-blue-500 to-cyan-500",
    details: [
      "Built multiple SEO ranking pages for the company.",
    ],
  },
  {
    role: "FullStack Developer",
    company: "Mangrove",
    type: "Remote",
    date: "January 2026 - August 2026",
    duration: "8 mos",
    location: "United Kingdom",
    flag: "🇬🇧",
    workMode: "Remote",
    initials: "M",
    accent: "from-emerald-500 to-teal-500",
    details: [
      "Worked in a fast-paced remote environment with teammates across five countries.",
      "Built multiple features across frontend and backend systems.",
      "Delivered UI and implementation-based fixes across the platform.",
      "Built an LMS to support learning the resilience framework.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Sippy",
    type: "Full-time",
    date: "Jun 2024 - Jun 2026",
    duration: "2 yrs 1 mo",
    location: "Lagos, Nigeria",
    flag: "🇳🇬",
    workMode: "Remote",
    initials: "S",
    accent: "from-green-500 to-lime-500",
    details: [
      "Led frontend work for both the website and dashboard in a small team.",
      "Moved the product to production-ready status and supported MVP launch.",
      "Managed weekly pull requests, merges, and code reviews.",
      "Built modules with Next.js and TypeScript, including Paystack integration.",
    ],
  },
  {
    role: "Web Tutor",
    company: "New Horizons",
    type: "Part-time",
    date: "Apr 2024 - Mar 2025",
    duration: "1 yr",
    location: "Abeokuta, Nigeria",
    flag: "🇳🇬",
    workMode: "On-site",
    initials: "NH",
    accent: "from-sky-500 to-blue-500",
    details: [
      "Taught web development fundamentals using HTML, CSS, JavaScript, and React.js.",
      "Mentored students on Git workflows and project structure.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Dreamplanet",
    type: "Part-time",
    date: "Oct 2024 - Mar 2025",
    duration: "6 mos",
    location: "California, United States",
    flag: "🇺🇸",
    workMode: "Remote",
    initials: "DP",
    accent: "from-violet-500 to-purple-500",
    details: [
      "Built the admin dashboard with CRUD functionality using Next.js and Tailwind CSS.",
      "Integrated backend APIs and optimized performance.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Oyannow Logistics",
    type: "Full-time",
    date: "Sep 2022 - Feb 2023",
    duration: "6 mos",
    location: "Benin City, Nigeria",
    flag: "🇳🇬",
    workMode: "Hybrid",
    initials: "O",
    accent: "from-rose-500 to-pink-500",
    details: [
      "Built responsive interfaces with React.js and SASS.",
      "Integrated APIs and implemented role-based access levels.",
      "Worked closely with the backend team.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Edo Innovation Hub",
    type: "Internship",
    date: "Jan 2022 - Jul 2022",
    duration: "7 mos",
    location: "Benin City, Nigeria",
    flag: "🇳🇬",
    workMode: "On-site",
    initials: "EIH",
    accent: "from-indigo-500 to-blue-500",
    details: [
      "Assisted in developing and maintaining React.js apps.",
      "Tutored new learners in basic web technologies.",
    ],
  },
];

const workModeStyles: Record<string, string> = {
  Remote: "bg-green-500/10 text-green-400 border-green-500/20",
  Hybrid: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  "On-site": "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
};

const Experience = () => {
  return (
    <div id="experience" className="max-w-4xl text-white mx-auto px-1 md:px-8 pb-28 relative section-glow">
      <Title
        number="01 — Experience"
        text="Where I've worked"
        subtitle="Building products, mentoring developers, and shipping across startups and agencies."
        className="flex flex-col items-center justify-center"
      />

      <div className="pt-12 md:pt-16 relative">
        <div className="absolute left-[27px] md:left-[31px] top-0 bottom-0 w-px bg-gradient-to-b from-green-500/50 via-indigo-500/30 to-transparent" />

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-14 md:pl-16 group">
              <div
                className={`absolute left-4 md:left-5 top-6 w-3 h-3 rounded-full bg-gradient-to-br ${exp.accent} ring-4 ring-black group-hover:scale-125 transition-transform`}
              />

              <div className="glass-card p-5 md:p-6 hover:border-green-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/5">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="shrink-0">
                    {exp.logo ? (
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 bg-white/5">
                        <Image
                          src={exp.logo}
                          alt={`${exp.company} logo`}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.accent} flex items-center justify-center text-sm font-bold text-white shadow-lg`}
                      >
                        {exp.initials}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                      <div>
                        <h3 className="text-base md:text-lg font-semibold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm md:text-base text-indigo-300/90 mt-0.5">
                          {exp.company}
                          <span className="text-gray-500"> · {exp.type}</span>
                        </p>
                      </div>
                      <div className="text-left md:text-right shrink-0">
                        <p className="text-xs md:text-sm text-gray-400">{exp.date}</p>
                        <p className="text-xs text-gray-600">{exp.duration}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <span>{exp.flag}</span>
                        {exp.location}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border ${workModeStyles[exp.workMode]}`}
                      >
                        {exp.workMode}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {exp.details.map((detail, i) => (
                        <li
                          key={i}
                          className="text-sm md:text-base text-gray-400 flex items-start gap-2"
                        >
                          <span className="text-green-500 mt-1.5 shrink-0">▸</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
