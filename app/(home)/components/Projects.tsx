import Title from "./Title";
import { DirectionAwareHover } from "@/components/ui/direction-aware-hover";

const primaryBtn =
  "inline-flex items-center justify-center px-3 py-1.5 text-sm font-medium rounded-lg border border-green-500/40 bg-green-500/10 text-green-400 hover:bg-green-500/20 hover:text-green-300 transition-colors";

const mainProjects = [
  {
    title: "Sippy Website",
    link: "https://www.sippy.life/",
    cover: "/newsippy.jpeg",
    tags: ["Next.js", "Paystack", "CRUD", "Collaborative"],
    description:
      "Modern UI built on Next.js with an existing codebase. Collaborative build with three developers — CRUD functionalities and Paystack integration.",
    badge: null,
  },
  {
    title: "Molavikhaus",
    link: "https://www.molavikhaus.com/",
    cover: "/molavikhaus.jpeg",
    tags: ["Next.js", "Vibe Coded", "Admin + Website", "Backend Integration", "Paystack"],
    description:
      "Hotel platform with both customer-facing website and admin dashboard. Vibe coded build with backend integration and Paystack payment flow.",
    badge: "✨ Vibe Coded",
  },
  {
    title: "Miracle Portfolio",
    link: "https://miracle-bello.vercel.app/",
    cover: "/miraclebellz.png",
    tags: ["Next.js", "Vibe Coded", "Animations"],
    description:
      "Social media manager portfolio — vibe coded with bold typography, smooth scroll animations, and a conversion-focused layout.",
    badge: "✨ Vibe Coded",
  },
  {
    title: "Nuyew Tech Academy",
    link: "https://www.nuyew.academy/",
    cover: "/nuyew.jpeg",
    tags: ["WordPress", "Career Platform", "CMS"],
    description:
      "WordPress build for a UK-based tech career academy. Career pathways, funding options, and student support — all managed through WordPress.",
    badge: null,
  },
  {
    title: "Kradle Africa",
    link: "https://kradleafrica.com/",
    cover: "/kradleImage.png",
    tags: ["Next.js", "Responsive UI", "Production"],
    description:
      "Company website for Kradle Africa focused on responsive layout, clear information architecture, and a polished production-ready user experience.",
    badge: null,
  },
];

const ProjectCard = ({
  project,
}: {
  project: (typeof mainProjects)[0];
}) => (
  <div className="glass-card p-5 md:p-6 group hover:border-green-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/5 h-full flex flex-col">
    <div className="relative overflow-hidden rounded-xl mb-4">
      <DirectionAwareHover
        imageUrl={project.cover}
        className="w-full aspect-video cursor-pointer"
        imageClassName="object-cover"
      >
        <h3 className="text-lg font-bold">{project.title}</h3>
      </DirectionAwareHover>
    </div>

    {"badge" in project && project.badge && (
      <span className="inline-flex self-start text-xs font-medium px-2.5 py-1 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/25 mb-3">
        {project.badge}
      </span>
    )}

    <div className="flex flex-wrap gap-1.5 mb-3">
      {project.tags.map((tag) => (
        <span
          key={tag}
          className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-gray-400 border border-white/5"
        >
          {tag}
        </span>
      ))}
    </div>

    <p className="text-sm md:text-base text-gray-400 flex-1 leading-relaxed">
      {project.description}
    </p>

    <div className="flex items-center gap-3 mt-5 justify-center">
      <a href={project.link} target="_blank" className={primaryBtn}>
        Live Site →
      </a>
    </div>
  </div>
);

const Projects = () => {
  return (
    <div id="projects" className="py-10 text-white px-1 md:px-0 relative section-glow">
      <Title number="03 — Projects" text="Selected work" className="flex flex-col items-center justify-center" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8 md:pt-12 max-w-6xl mx-auto">
        {mainProjects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
