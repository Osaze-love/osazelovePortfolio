import { journeyProjects } from "@/lib/projects-data";

const coreChapters = [
  { id: "home", num: "00", title: "Title Screen", label: "Start" },
  { id: "about", num: "01", title: "Prologue", label: "About" },
  { id: "experience", num: "02", title: "Quest Log", label: "Experience" },
  { id: "skills", num: "03", title: "Arsenal", label: "Skills" },
  { id: "projects-intro", num: "04", title: "Work Path", label: "Work" },
] as const;

const projectChapters = journeyProjects.map((p) => ({
  id: p.slug,
  num: p.chapter,
  title: p.title,
  label: p.navLabel,
}));

export const chapters = [
  ...coreChapters,
  ...projectChapters,
  { id: "credits", num: "10", title: "Credits", label: "Contact" },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];