import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import JourneyShell from "./components/JourneyShell";
import Navbar from "./components/Navbar";
import ProfessionalSummary from "./components/ProfessionalSummary";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import { SectionStage } from "@/components/journey/SectionStage";
import {
  ProjectsIntro,
  WorkSpotlight,
} from "@/components/journey/WorkSpotlight";
import { journeyProjects } from "@/lib/projects-data";

const page = () => {
  return (
    <JourneyShell>
      <SectionStage id="home" variant="default" bleed className="border-r border-border/40">
        <Navbar />
        <HeroSection />
      </SectionStage>

      <ProfessionalSummary />
      <Experience />
      <Skills />
      <ProjectsIntro />
      {journeyProjects.map((project, i) => (
        <WorkSpotlight
          key={project.slug}
          project={project}
          vaultAccent={(i % 3) as 0 | 1 | 2}
        />
      ))}
      <Footer />
    </JourneyShell>
  );
};

export default page;