export type Project = { title: string; desc: string; tags: string[]; type: "full" | "front"; github: string; live?: string };
const GH = "https://github.com/sufyanabusufyan042-source";
export const profile = { name: "Abu Sufyan", email: "dev.abusufyan@gmail.com", github: GH, linkedin: "https://www.linkedin.com/in/abu-sufyan-bb758b312/", location: "Rawalpindi / Islamabad, Pakistan" };
export const skills: Record<string, string[]> = {
  Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Bootstrap"],
  "Backend and databases": ["Node.js", "Express.js", "MongoDB", "MySQL"],
  "Python and AI": ["Python", "Agentic AI (learning)"],
  Other: ["Git", "GitHub", "Java (basic OOP)", "C++ (basic OOP)"],
};
export const experience = [
  { org: "Goodwork Pakistan", note: "Software house, Rawalpindi", time: "1.5 months" },
  { org: "NHA", note: "National Highway Authority", time: "2 months" },
];
// Add live links here: live: "https://..."
export const projects: Project[] = [
  { title: "Kanban Board", desc: "A task board for organising work into columns and moving cards as they progress.", tags: ["JavaScript"], type: "front", github: GH },
  { title: "Contact CRUD", desc: "Create, read, update and delete contacts through an Express API backed by MongoDB.", tags: ["Node.js", "Express", "MongoDB"], type: "full", github: GH },
  { title: "Travel Booking Website", desc: "Responsive site with destinations, packages and a booking form with search, filters, comparison and validation.", tags: ["HTML", "CSS", "JavaScript"], type: "front", github: GH },
];
