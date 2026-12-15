// Everything about you that isn't a case study lives here.
// Replace every [bracketed] placeholder with your own words.

export type Job = {
  role: string;
  company: string;
  start: string;
  end: string;
  summary: string;
};
export type SkillGroup = { label: string; items: string[] };
export type Education = { school: string; credential: string; years: string };
export type Link = { label: string; href: string };

export const site = {
  name: "Matthew Koo",
  title: "Aspiring Product Strategist and Designer",
  // The home page shows the title as this lead plus a word that rotates between roles.
  titleLead: "Aspiring Product",
  roles: ["Strategist", "Designer"],
  intro:
    "[One or two sentences on what you do and how you think. For example: I find the real problem, then turn it into a decision a team can act on.]",
  aboutTeaser: "[A short line about who you are outside the work.]",
  currently: "[Currently: Role at Company. Previously: Role at Company.]",
  email: "[you@example.com]",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/[your-handle]" },
    { label: "GitHub", href: "https://github.com/mattKooGIT" },
  ] satisfies Link[],
  resumeHref: "/resume.pdf" as const,
  jobs: [
    {
      role: "[Role]",
      company: "[Company]",
      start: "[2025]",
      end: "Present",
      summary: "[One line on what you owned and what changed because of it.]",
    },
    {
      role: "[Role]",
      company: "[Company]",
      start: "[2024]",
      end: "[2025]",
      summary: "[One line on what you owned and what changed because of it.]",
    },
  ] satisfies Job[],
  skills: [
    { label: "Research", items: ["[User interviews]", "[Surveys]", "[Usability testing]"] },
    { label: "Design", items: ["[Figma]", "[Prototyping]", "[Design systems]"] },
    { label: "Strategy", items: ["[Problem framing]", "[Roadmapping]", "[Metrics]"] },
  ] satisfies SkillGroup[],
  education: [
    { school: "[School]", credential: "[Degree, Program]", years: "[2022–2026]" },
  ] satisfies Education[],
};
