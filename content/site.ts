// Everything about you that isn't a case study lives here.
// Edit these to update the site.

export type Job = {
  role: string;
  company: string;
  start: string;
  end: string;
  summary: string;
};
export type SkillGroup = { label: string; items: string[] };
export type Education = {
  school: string;
  credential: string;
  years: string;
  honours?: string[];
};
export type Link = { label: string; href: string };
export type Award = {
  title: string;
  org: string;
  date?: string;
  // Optional points shown when the award is expanded.
  details?: string[];
};

export const site = {
  name: "Matthew Koo",
  // The home page's browser tab.
  homeTabTitle: "Matthew Koo | Product, Strategy, & AI Solutions",
  title: "Aspiring Product Strategist and Designer",
  // The home page shows the title as this lead plus a word that rotates between roles.
  titleLead: "Aspiring Product",
  roles: ["Strategist", "Designer"],
  intro:
    "Business student specializing in how AI and technology make teams work better and faster. Now bringing that to product *design* and *strategy*.",
  aboutTeaser: "Athlete. Adventurer. Achiever.",
  currently: "Previously Software QA @ OPS",
  portrait: {
    src: "/portrait.jpg",
    alt: "Matthew Koo smiling in a white shirt in front of a dark curtain",
  },
  awards: [
    {
      title: "3rd place · Data Hero",
      org: "Microsoft & Ontario Public Service Hackathon",
      date: "Dec 2025",
      details: [
        "Led a 10-person team to build 5+ Power BI dashboards from 100K+ records, telling a clear data story on the cost of living in Canada to executive judges.",
        "Worked from problem scoping through to the data pipeline in Python, SQL and Microsoft Fabric.",
      ],
    },
  ] satisfies Award[],
  email: "matthewkoo366@gmail.com",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mattkoo/" },
    { label: "GitHub", href: "https://github.com/mattKooGIT" },
  ] satisfies Link[],
  resumeHref: "/resume.pdf" as const,
  jobs: [
    {
      role: "Software QA Intern",
      company: "Ontario Public Service",
      start: "May 2025",
      end: "Aug 2026",
      summary:
        "Turned business requirements into test scenarios across 8+ releases, cut post-release defects by 25%, and automated 10+ test cases with Selenium and Python, cutting manual test time by 60%.",
    },
    {
      role: "IT Systems Assistant",
      company: "Ontario Public Service",
      start: "May 2024",
      end: "Aug 2024",
      summary:
        "Mapped onboarding and offboarding, co-designed an automated intake workflow in JIRA and Confluence that is still in use, and tested a licensing platform for Ontario colleges and universities.",
    },
  ] satisfies Job[],
  skills: [
    {
      label: "Product & Delivery",
      items: [
        "Agile / Scrum",
        "SDLC",
        "Process improvement",
        "Root-cause analysis",
        "Stakeholder collaboration",
        "Requirements & UAT",
      ],
    },
    {
      label: "Design & Research",
      items: ["Figma", "Miro", "User research", "AI-assisted prototyping"],
    },
    {
      label: "Data & Tools",
      items: [
        "Python",
        "SQL",
        "Power BI",
        "Excel",
        "Azure DevOps",
        "JIRA",
        "Confluence",
        "Visio",
      ],
    },
    {
      label: "AI & Automation",
      items: [
        "Claude Code",
        "AI-assisted app development",
        "OpenAI",
        "Microsoft Copilot",
        "Selenium",
        "Automated testing",
      ],
    },
  ] satisfies SkillGroup[],
  education: [
    {
      school: "Toronto Metropolitan University",
      credential: "BCom, Business Technology Management",
      years: "2022 – 2027",
      honours: ["Dean's List", "TRSM Top 10% Student"],
    },
  ] satisfies Education[],
};
