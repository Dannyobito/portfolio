import type { SideProject } from "@/types";

/** The training grounds — side quests and early work, newest first. */
export const sideProjects: SideProject[] = [
  {
    slug: "git-diff-viewer",
    title: "Large-file Diff Viewer",
    year: "2025",
    blurb:
      "Side-by-side, inline and word-level text diffs that stay smooth on huge files: Myers diffing runs in a Web Worker that streams progress, and rows render virtually. Built in a day.",
    stack: ["Next.js", "Web Workers", "jsdiff", "react-window"],
  },
  {
    slug: "network-anomaly-detection",
    title: "Network Anomaly Detection",
    year: "2024",
    blurb:
      "Final-year project: a seven-class network-intrusion classifier on CIC-IDS2017 — feature selection, four models compared — served from Flask to a React dashboard of detected attacks.",
    stack: ["Python", "scikit-learn", "XGBoost", "Flask", "React", "Chart.js"],
  },
  {
    slug: "spootify-api",
    title: "Spootify API",
    year: "2024",
    blurb:
      "A music-streaming API with role-guarded admin routes, cloud uploads and proxied streaming.",
    stack: ["NestJS", "TypeORM", "PostgreSQL", "Cloudinary"],
  },
  {
    slug: "fit-me",
    title: "fit-me",
    year: "2023",
    blurb:
      "A clothing storefront with Firebase auth, memoized Redux selectors over normalized shop data, and a persisted cart.",
    stack: ["React", "Redux", "Reselect", "Firebase", "SCSS"],
  },
  {
    slug: "smartbrain",
    title: "SmartBrain",
    year: "2023",
    blurb:
      "Face detection on any image URL, with accounts, hashed passwords and the vision API proxied through my own Express server.",
    stack: ["React", "Express", "Knex", "PostgreSQL"],
  },
  {
    slug: "robofriends",
    title: "RoboFriends",
    year: "2023",
    blurb: "A searchable robot directory, rebuilt three ways — classes, hooks and Redux — to compare the patterns.",
    stack: ["React", "Redux"],
    links: { live: "https://dannyobito.github.io/robofriends" },
  },
  {
    slug: "vanilla-js-trio",
    title: "Vanilla JS trio",
    year: "2023",
    blurb: "A joke-telling voice app, a light/dark theme switcher and a picture-in-picture launcher — no frameworks.",
    stack: ["JavaScript", "VoiceRSS API", "CSS"],
  },
];
