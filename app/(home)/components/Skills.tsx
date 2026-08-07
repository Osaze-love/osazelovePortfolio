import Title from "./Title";

const Skills = () => {
  const skills = [
    {
      heading: "Languages",
      items: ["JavaScript (ES6+)", "TypeScript"],
    },
    {
      heading: "Frameworks & Libraries",
      items: ["Next.js", "React.js", "Shadcn UI", "Tailwind CSS", "SASS", "Socket.io"],
    },
    {
      heading: "State Management",
      items: ["Redux Toolkit", "React Query (familiar)"],
    },
    {
      heading: "Auth & Backend Services",
      items: ["Firebase", "Firestore", "NextAuth", "Clerk"],
    },
    {
      heading: "Version Control & Deployment",
      items: ["Git", "GitHub", "Vercel"],
    },
    {
      heading: "Additional Tools",
      items: ["REST APIs", "Paystack Integration", "Agile Workflow"],
    },
  ];

  return (
    <div id="skills" className="max-w-5xl text-white mx-auto px-1 md:px-8 pb-28 relative section-glow">
      <Title
        number="02 — Skills"
        text="Technical Skills"
        subtitle="Core technologies and workflows I use in production."
        className="flex flex-col items-center justify-center"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-8 md:pt-12">
        {skills.map((skillGroup) => (
          <div key={skillGroup.heading} className="glass-card p-5 md:p-6">
            <h3 className="text-sm md:text-base font-semibold text-white">
              {skillGroup.heading}
            </h3>
            <p className="mt-3 text-sm md:text-base text-gray-400 leading-relaxed">
              {skillGroup.items.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
