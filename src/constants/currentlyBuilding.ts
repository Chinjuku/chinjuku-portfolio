export interface BuildingItem {
  /** matches a project in projects.ts (for the case-study link) */
  slug: string;
  name: string;
  url: string;
  status: "live" | "in-progress";
  summary: string;
  workingOn: string;
  stack: string[];
  /** desktop screenshots shown in the preview frame */
  shots: string[];
  /** true when the real site may be loaded in an iframe ("Try it here") */
  embeddable: boolean;
}

export interface CurrentlyBuilding {
  updated: string;
  items: BuildingItem[];
  interests: string[];
}

export const CURRENTLY_BUILDING: CurrentlyBuilding = {
  updated: "Dec 2026",
  items: [
    {
      slug: "beatdrop",
      name: "BeatDrop",
      url: "https://beatdrop-self.vercel.app",
      status: "live",
      summary: "Song-guessing game from short clips, Thai and international.",
      workingOn: "Daily Challenge archive and smoother mobile audio",
      stack: ["Next.js", "TypeScript", "Upstash Redis", "PostgreSQL"],
      shots: ["play", "guesser", "daily", "room"].map((s) => `/projects/beatdrop/${s}.png`),
      embeddable: true,
    },
    {
      slug: "subbricks",
      name: "SubBricks",
      // desktop app + Chrome extension, not deployed on the web: link to the repo
      url: "https://github.com/Chinjuku/SubBrick",
      status: "in-progress",
      summary: "Learn English words from subtitles, review them, build a pixel house.",
      workingOn: "Chrome extension for Netflix, Disney+ and HBO Max subtitles",
      stack: ["React", "Vite", "Electron", "Chrome Extension"],
      shots: ["clip-stage", "home", "ext-youtube-word-popup", "review"].map((s) => `/projects/subbricks/${s}.jpg`),
      embeddable: false,
    },
  ],
  interests: ["AI tools in everyday development", "Real-time multiplayer on the web", "Personal finance tooling"],
};
