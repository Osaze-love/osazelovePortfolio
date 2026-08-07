import Title from "./Title";

const highlights = [
  "3+ years professional experience",
  "5+ years web development",
  "Startup collaboration",
  "Performance and accessibility focused",
];

const ProfessionalSummary = () => {
  return (
    <div id="about" className="max-w-5xl text-white mx-auto px-1 md:px-8 pb-28 relative section-glow">
      <Title
        number="00 — About"
        text="Professional Summary"
        className="flex flex-col items-center mt-8 md:mt-16 justify-center"
      />

      <div className="pt-10 md:pt-14">
        <div className="glass-card p-6 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

          <p className="text-sm md:text-lg text-gray-300 leading-relaxed relative z-10">
            I am a frontend developer with 3+ years of professional experience
            (5+ years overall in web development), specializing in building
            responsive and performant web applications using Next.js, React,
            and TypeScript. Skilled in collaborating within startup
            environments, implementing clean UI systems, and managing
            production-ready projects from concept to deployment. Passionate
            about scalable design, accessibility, and seamless user experience.
          </p>

          <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
            <h3 className="text-sm md:text-base font-semibold text-white">Education</h3>
            <p className="mt-2 text-sm md:text-base text-gray-400 leading-relaxed">
              B.Sc. Computer Science — University of Benin, Nigeria
              <br />
              2nd Class Upper | Graduated: December 2023
            </p>
          </div>

          <div className="mt-6 relative z-10">
            <h3 className="text-sm md:text-base font-semibold text-white">Certifications</h3>
            <p className="mt-2 text-sm md:text-base text-gray-400 leading-relaxed">
              Pearson IT Specialist — Nuyew Tech Academy (Wales, UK)
            </p>
            <ul className="mt-2 space-y-1">
              {[
                "HTML5 Application Development",
                "HTML & CSS",
                "JavaScript",
                "Python",
              ].map((cert) => (
                <li key={cert} className="text-sm text-gray-400 flex items-start gap-2">
                  <span className="text-green-500 mt-1 shrink-0">▸</span>
                  {cert}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 relative z-10">
            {highlights.map((item) => (
              <div
                key={item}
                className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
              >
                <p className="text-xs md:text-sm text-gray-400">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalSummary;
