export interface BioSegment {
  text: string;
  highlight?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  title: string;
  category: string;
  summary: string;
  tags: string[];
  links: ProjectLink[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface StackRow {
  category: string;
  items: string[];
}

export const SITE_EMAIL = "adityapaul2603@gmail.com";

export const NAV_LINKS: NavLink[] = [
  { label: "projects", href: "#projects" },
  { label: "experience", href: "#experience" },
  { label: "stack", href: "#stack" },
  { label: "connect", href: "#connect" },
];

export const INTRO_PARAGRAPHS: BioSegment[][] = [
  [
    { text: "I'm a " },
    {
      text: "final-year IT undergraduate",
      highlight: true,
    },
    {
      text: " and software developer focused on backend engineering, Linux, and systems programming — exploring how things work under the hood (and occasionally breaking them to find out why).",
    },
  ],
  [
    { text: "I've been a Project Admin at " },
    { text: "GirlScript Summer of Code", highlight: true },
    { text: " 2026, was shortlisted for the " },
    { text: "AWS AI for Bharat", highlight: true },
    {
      text: " Hackathon prototype phase, and built projects ranging from an algorithm visualizer to my own Unix shell and CLI tools. Incoming Systems Engineer at ",
    },
    { text: "TCS (Prime)", highlight: true },
    { text: " and a " },
    { text: "Cognizant", highlight: true },
    {
      text: " GenC Next select — outside of building, I'm usually solving DSA problems or tinkering with Linux.",
    },
  ],
];

export const INTRO_LINKS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/adityapaul26", external: true },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/adityapaul26",
    external: true,
  },
  { label: "X / Twitter", href: "https://x.com/adityapaul26", external: true },
  { label: SITE_EMAIL, href: `mailto:${SITE_EMAIL}`, external: false },
  {
    label: "Resume PDF",
    href: "https://drive.google.com/file/d/1aolxybWc25q28MR9bafdA-SfYwYtK0-d/view?usp=sharing",
    external: true,
  },
];

export const CORE_PROJECTS: ProjectItem[] = [
  {
    title: "AlgoScope",
    category: "Interactive Algorithm Visualization Engine",
    summary:
      "Modern, high-fidelity algorithm visualizer demystifying sorting and graph traversal logic through real-time canvas animations.",
    tags: ["JavaScript", "HTML5 Canvas", "Algorithms"],
    links: [
      { label: "Live", href: "https://algo-scope-virid.vercel.app/" },
      { label: "Source", href: "https://github.com/algoscope-hq/AlgoScope" },
    ],
  },
  {
    title: "mythSh",
    category: "POSIX-Compliant Minimal Systems Shell",
    summary:
      "Lightweight, lightning-fast custom Unix terminal shell written in low-level C for clean command-line execution and process handling.",
    tags: ["C", "Linux", "Systems Programming", "POSIX"],
    links: [{ label: "Source", href: "https://github.com/adityapaul26/mythSh" }],
  },
  {
    title: "Skillens",
    category: "AI Interview Strategy & ATS Resume Engine",
    summary:
      "Full-stack app powered by Google Gemini AI that evaluates job descriptions vs. resumes, generates tailored Q&A and 7–14 day prep roadmaps, and exports ATS-optimized PDF resumes via headless Puppeteer.",
    tags: [
      "React 19",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Gemini AI",
      "Puppeteer",
    ],
    links: [
      { label: "Live", href: "https://skillens-hq.vercel.app/" },
      { label: "Source", href: "https://github.com/adityapaul26/Skillens" },
    ],
  },
  {
    title: "Ping",
    category: "Real-Time Social & Tournament Platform for Gamers",
    summary:
      "Full-stack platform built in a 3-person team featuring real-time messaging and notifications, tournament tracking, team creation, and REST API integration.",
    tags: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.io",
    ],
    links: [
      { label: "Live", href: "https://ping-murex.vercel.app" },
      { label: "Source", href: "https://github.com/aasaan-hainn/Ping" },
    ],
  },
  {
    title: "bimagic",
    category: "Bash-Based Git Automation Tool",
    summary:
      "POSIX shell version-control orchestrator that simplifies GitHub workflows and branch pipelines with an interactive menu system.",
    tags: ["Bash", "Shell", "Git Automation"],
    links: [{ label: "Source", href: "https://github.com/bimagic/bimagic" }],
  },
  {
    title: "Wayfarer",
    category: "Minimalist Native Android Navigation App",
    summary:
      "Lightweight native navigation application built with open-source routing and map rendering.",
    tags: ["Kotlin", "Jetpack Compose", "Material 3", "MapLibre", "OSRM"],
    links: [
      { label: "Source", href: "https://github.com/adityapaul26/wayfarer" },
    ],
  },
];

export const MORE_PROJECTS: ProjectItem[] = [
  {
    title: "CPBuddy",
    category: "Competitive Programming Contest Tracker",
    summary:
      "Native Android companion app for tracking competitive programming contests and schedules.",
    tags: ["Kotlin", "Jetpack Compose"],
    links: [
      { label: "Source", href: "https://github.com/adityapaul26/CPBuddy" },
    ],
  },
  {
    title: "pingu",
    category: "Android Image Viewer & Quick-Edit Utility",
    summary:
      "Lightweight Android image viewer and quick-edit utility built with Kotlin, Jetpack Compose, and Material 3 (~1.5 MB release APK).",
    tags: ["Kotlin", "Jetpack Compose", "Material 3"],
    links: [{ label: "Source", href: "https://github.com/adityapaul26/Pingu" }],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Project Admin — AlgoScope",
    organization: "GirlScript Summer of Code (GSSoC '26)",
    period: "2026",
    summary:
      "Orchestrating open-source development for AlgoScope: reviewed and merged 210+ pull requests across 97+ contributors, maintaining code quality and architectural consistency (165+ forks, 46+ stars).",
  },
];

export const STACK_ROWS: StackRow[] = [
  {
    category: "Languages",
    items: [
      "C",
      "C++",
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL",
      "Shell Scripting",
    ],
  },
  {
    category: "Frameworks/Libraries",
    items: [
      "React.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "Redis",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Scikit-learn",
    ],
  },
  {
    category: "Databases & DevOps",
    items: [
      "MongoDB",
      "Docker",
      "AWS",
      "GitHub Actions",
      "CI/CD Pipelines",
    ],
  },
  {
    category: "Developer Tools",
    items: [
      "Git",
      "GitHub",
      "Neovim",
      "Tmux",
      "Postman",
      "Linux",
    ],
  },
];

export const FOOTER_LINKS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/adityapaul26", external: true },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/adityapaul26",
    external: true,
  },
  { label: "X", href: "https://x.com/adityapaul26", external: true },
];
