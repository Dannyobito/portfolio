import type { SkillArchetype } from "@/types";

/**
 * The arsenal — each engineering discipline is channeled through the anime
 * character whose whole deal *is* that discipline.
 */
export const skillArchetypes: SkillArchetype[] = [
  {
    id: "frontend",
    character: "Naruto Uzumaki",
    anime: "Naruto",
    jutsu: "Kage Bunshin: Component Clones",
    discipline: "Frontend Engineering",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Sass"],
    mastery: 95,
    rationale:
      "One well-made component, cloned across an entire product. Loud, energetic interfaces that never give up on the user.",
    quote: "I'm not gonna run away, I never go back on my word!",
    accent: "ember",
  },
  {
    id: "state",
    character: "Shigeo Kageyama",
    anime: "Mob Psycho 100",
    jutsu: "Emotional State Management",
    discipline: "State Management",
    skills: ["TanStack Query", "Redux", "Zustand", "React Query"],
    mastery: 92,
    rationale:
      "Mob's entire arc is managing state under pressure. Server state, client state, derived state — kept calm until it needs to hit 100%.",
    quote: "Progress toward explosion: ???%",
    accent: "cyan",
  },
  {
    id: "fundamentals",
    character: "Rock Lee",
    anime: "Naruto",
    jutsu: "Eight Gates: Pure Fundamentals",
    discipline: "HTML / CSS Mastery",
    skills: ["HTML", "CSS", "Responsive Layout", "Accessibility"],
    mastery: 96,
    rationale:
      "Lee can't use ninjutsu, so he mastered the fundamentals until they beat magic. No framework? No problem.",
    quote: "A dropout will beat a genius through hard work.",
    accent: "gold",
  },
  {
    id: "backend",
    character: "Itachi Uchiha",
    anime: "Naruto",
    jutsu: "Silent Server-Side Genjutsu",
    discipline: "Backend Engineering",
    skills: ["Node.js", "Express", "NestJS", "Python", "Flask"],
    mastery: 82,
    rationale:
      "Does the heavy, thankless work in the background so everything the user sees stays peaceful. You only notice it when it's gone.",
    quote: "The work nobody sees is the work that holds it together.",
    accent: "crimson",
  },
  {
    id: "data",
    character: "Nami",
    anime: "One Piece",
    jutsu: "Chart the Grand Line",
    discipline: "Data & Databases",
    skills: ["PostgreSQL", "MSSQL", "Firebase", "D3", "Recharts"],
    mastery: 85,
    rationale:
      "Navigation is data modeling: read the currents, chart the schema, and steer 7 dashboards' worth of visualization through any weather.",
    quote: "A navigator who can't read the data gets the whole crew lost.",
    accent: "cyan",
  },
  {
    id: "devops",
    character: "Kakashi Hatake",
    anime: "Naruto",
    jutsu: "Copy Ninja: A Thousand Commits",
    discipline: "Version Control & Deployment",
    skills: ["Git", "GitHub", "Azure DevOps", "Docker"],
    mastery: 88,
    rationale:
      "The Copy Ninja literally version-controls jutsu. Branch discipline, reviews as ritual, and deploys that ship on time — fashionably late is for arrivals only.",
    quote: "Sorry I'm late — the pipeline was green though.",
    accent: "gold",
  },
  {
    id: "performance",
    character: "Minato Namikaze",
    anime: "Naruto",
    jutsu: "Flying Raijin: Zero Latency",
    discipline: "Performance Engineering",
    skills: ["Core Web Vitals", "Code Splitting", "Memoization", "High-load UX"],
    mastery: 87,
    rationale:
      "The Yellow Flash arrives before the request finishes. Refactored a national portal to stay fast under thousands of concurrent users.",
    quote: "Fast enough that the loading state never spawns.",
    accent: "ember",
  },
  {
    id: "leadership",
    character: "Monkey D. Luffy",
    anime: "One Piece",
    jutsu: "Captain of the Crew",
    discipline: "Team Leadership",
    skills: ["Code Review", "Architecture Decisions", "Mentoring", "Git Workflows"],
    mastery: 84,
    rationale:
      "Led 5-dev and 4-dev crews to shipped products. A captain doesn't out-code the crew — he makes the crew unstoppable.",
    quote: "I can't do it alone. That's exactly why we're strong.",
    accent: "crimson",
  },
  {
    id: "security",
    character: "Cid Kagenou",
    anime: "The Eminence in Shadow",
    jutsu: "I Am Atomic (Threat Modeling)",
    discipline: "Cybersecurity",
    skills: ["Auth Flows (MSAL / Entra ID)", "OWASP Awareness", "Secure-by-default UI", "Threat Curiosity"],
    mastery: 74,
    rationale:
      "The enthusiast's path: operate from the shadows, think like the attacker, and treat every input as hostile until proven otherwise.",
    quote: "All according to plan. (There was no plan — there was a checklist.)",
    accent: "cyan",
  },
  {
    id: "precision",
    character: "Sasuke Uchiha",
    anime: "Naruto",
    jutsu: "Sharingan: Pixel Perception",
    discipline: "UI Precision",
    skills: ["Pixel-perfect Figma builds", "Design Systems", "Theming Architecture", "Micro-interactions"],
    mastery: 93,
    rationale:
      "The Sharingan sees every detail and copies it exactly. A 1px drift from the design doesn't survive review.",
    quote: "My eyes see everything — including your 17px that should be 16.",
    accent: "crimson",
  },
];

/** Flat tool list for the marquee strip. */
export const toolbelt = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "MSSQL",
  "Docker",
  "TanStack Query",
  "Zustand",
  "Redux",
  "D3",
  "Recharts",
  "Sass",
  "Python",
  "Flask",
  "Firebase",
  "Azure DevOps",
  "Git",
  "Entra ID",
];
