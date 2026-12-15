"use client";

import { ChapterHeader } from "@/components/journey/ChapterHeader";
import { ExperienceQuestDeck } from "@/components/journey/ExperienceQuestDeck";
import { SectionStage } from "@/components/journey/SectionStage";
import { journeyExperiences } from "@/lib/experience-data";

const Experience = () => {
  return (
    <SectionStage id="experience" variant="quests" bleed className="overflow-hidden">
      <ChapterHeader
        chapter="02"
        title="Quest Log"
        subtitle="Pick a crest — flip through briefing cards."
      />
      <p className="card-body-copy max-w-xl mx-auto text-center -mt-6 mb-4 md:mb-6 shrink-0">
        Remote squads, startup pace, and contracts worldwide.
      </p>

      <div className="flex-1 flex flex-col min-h-0 w-full">
        <ExperienceQuestDeck experiences={journeyExperiences} />
      </div>
    </SectionStage>
  );
};

export default Experience;