export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  overview: string;
  motivation?: string;
  approach?: string;
  documentedScopeLabel?: string;
  documentedScope?: string[];
  contribution?: string;
  technologies?: string[];
  recognition?: string;
  mediaNote?: string;
  links: ProjectLink[];
  detailsToConfirm?: string[];
};

export const projects: Project[] = [
  {
    slug: "nairasense",
    title: "NairaSense",
    category: "Student budgeting",
    status: "Live project",
    summary:
      "A student-focused budget tracking app for organizing monthly spending and understanding how funds are used.",
    overview:
      "NairaSense is a browser-based budgeting application designed to help students better understand, organize, and manage their finances.",
    motivation:
      "Its project documentation describes students balancing limited or irregular funds across everyday expenses such as food, accommodation, transport, and academic materials.",
    approach:
      "The app brings budget totals, spending, category information, transactions, and daily spending context into a centralized dashboard.",
    documentedScopeLabel: "Documented features",
    documentedScope: [
      "Monthly budget, amount spent, remaining balance, and budget usage.",
      "Transactions and category-level spending limits.",
      "Visual spending breakdown and daily safe-spending guidance.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Chart.js"],
    mediaNote: "No screenshot image is included in the local project files.",
    links: [
      { label: "Open live project", href: "https://h3ndrix-dev.github.io/Naira-Sense/" },
      { label: "View source repository", href: "https://github.com/h3ndrix-dev/Naira-Sense" },
    ],
    detailsToConfirm: [
      "Testimony’s specific contribution and personal lessons learned [NEEDS CONFIRMATION].",
    ],
  },
  {
    slug: "crowd-campus",
    title: "Crowd Campus",
    category: "Student project funding",
    status: "Concept / product · implementation status [NEEDS CONFIRMATION]",
    summary:
      "A Solana-based platform concept for students and developers to showcase projects for potential funding.",
    overview:
      "Crowd Campus is described as a platform where students and developers can present projects to potential funders, while investors assess projects and vote or bid on what may receive funding.",
    motivation:
      "The documented intent is to help student and developer projects reach investors who can evaluate them for potential funding.",
    approach:
      "The described model pairs project showcases with investor assessment and voting or bidding. The supplied information does not confirm which parts were implemented.",
    documentedScopeLabel: "Described concept",
    documentedScope: [
      "Students and developers showcase projects.",
      "Investors assess projects and vote or bid on projects considered for funding.",
    ],
    contribution:
      "Frontend development, project management, and quality assurance.",
    technologies: ["Solana"],
    recognition:
      "The project team received recognition / a certificate at the Dev3 Pack Global Hackathon in November 2026.",
    mediaNote:
      "No approved screenshot or public demo URL is included in the available project documentation.",
    links: [],
    detailsToConfirm: [
      "Implementation status and which described capabilities were shipped [NEEDS CONFIRMATION].",
      "Technologies beyond Solana, public repository or demo links, and lessons learned [NEEDS CONFIRMATION].",
    ],
  },
  {
    slug: "fusion-ai-tutor",
    title: "Fusion AI Tutor",
    category: "Education concept",
    status: "Concept",
    summary:
      "An education-focused concept for helping FUT Minna students learn through course materials and AI assistance.",
    overview:
      "Fusion AI Tutor is an idea for supporting FUT Minna students as they study with their course materials and AI tutoring assistance.",
    motivation:
      "The concept is focused on helping students learn from course materials with additional AI assistance. No further problem research has been supplied.",
    approach:
      "The documented concept combines course materials with an AI tutor. The implementation and interaction details have not been confirmed.",
    documentedScopeLabel: "Concept direction",
    documentedScope: [
      "Use course materials as part of the learning experience.",
      "Provide AI tutoring assistance.",
    ],
    mediaNote: "No screenshots or public links have been supplied for this concept.",
    links: [],
    detailsToConfirm: [
      "Implementation status and any built features [NEEDS CONFIRMATION].",
      "Testimony’s role, technology stack, and lessons learned [NEEDS CONFIRMATION].",
      "Screenshots or public project links [NEEDS CONFIRMATION].",
    ],
  },
  {
    slug: "hendrix-f1-game",
    title: "Hendrix-F1-Game",
    category: "Browser reflex game",
    status: "Not currently available to play online",
    summary:
      "A JavaScript reflex-testing game built around an F1 starting-light sequence.",
    overview:
      "Hendrix F1 Game is a browser-based reaction-time test. Players get ready, then react when the red starting lights go out.",
    approach:
      "The source presents the starting lights, measures a reaction, and flags an early response as a jump start. It also records session times in the browser and draws a reaction-time chart.",
    documentedScopeLabel: "Source-verified features",
    documentedScope: [
      "Reaction-time results and a jump-start state for early inputs.",
      "Session metrics and a reaction-time chart.",
      "Keyboard, click, and touch input, with optional audio and vibration settings.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    mediaNote: "No screenshot or preview image is included in the local project files.",
    links: [
      {
        label: "View source repository",
        href: "https://github.com/h3ndrix-dev/Hendrix-F1-Game",
      },
    ],
    detailsToConfirm: [
      "Testimony’s specific contribution [NEEDS CONFIRMATION].",
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
