import type { Interest } from "@/types";

export const interests: Interest[] = [
  {
    id: "anime",
    title: "Anime",
    kanji: "漫",
    tagline: "Named after an Uchiha. It was never going to be casual.",
    body: "Naruto, One Piece, Mob Psycho 100, The Eminence in Shadow. Stories about ordinary people training until the impossible looks routine — which is also just software engineering.",
  },
  {
    id: "music",
    title: "Music",
    kanji: "音",
    tagline: "Code compiles better with a soundtrack.",
    body: "Deep-focus playlists for architecture work, something louder for shipping deadlines. The Hidden Sound Village would have recruited me for the headphones alone.",
  },
  {
    id: "basketball",
    title: "Basketball",
    kanji: "球",
    tagline: "Point-guard brain: vision, tempo, assists.",
    body: "Court awareness translates directly to team leadership — read the floor, make the pass, take the shot when the clock demands it. The 'o' in the logo has always been a basketball.",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    kanji: "影",
    tagline: "Operating from the shadows, ethically.",
    body: "An obsession with how things break: auth flows, threat models, hostile inputs — which is how I ended up closing an account-takeover path in a wallet backend and a path-traversal hole in a government upload service. Every form I build assumes someone out there is having a mischievous day.",
  },
];

/** Character quotes that double as engineering values — used on the About page. */
export const creedQuotes = [
  {
    value: "Outwork the genius",
    character: "Rock Lee",
    anime: "Naruto",
    line: "A dropout will beat a genius through hard work.",
  },
  {
    value: "See ten moves ahead",
    character: "Itachi Uchiha",
    anime: "Naruto",
    line: "People live their lives bound by what they accept as correct. Question it.",
  },
  {
    value: "Stay level at 99%",
    character: "Shigeo Kageyama",
    anime: "Mob Psycho 100",
    line: "When everyone is telling you you're special, it's important to stay ordinary.",
  },
  {
    value: "Bring the crew along",
    character: "Monkey D. Luffy",
    anime: "One Piece",
    line: "I don't want to conquer anything. The one with the most freedom wins.",
  },
];
