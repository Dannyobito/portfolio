import type { CreedQuote, Interest } from "@/types";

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

/**
 * Lines the characters actually say (wording follows the common English
 * translations), each doubling as an engineering value on the About page.
 */
export const creedQuotes: CreedQuote[] = [
  {
    value: "Outwork the genius",
    character: "Rock Lee",
    anime: "Naruto",
    line: {
      kind: "canon",
      text: "A dropout will beat a genius through hard work.",
      source: "Lee vs Neji",
    },
  },
  {
    value: "Question the defaults",
    character: "Itachi Uchiha",
    anime: "Naruto",
    line: {
      kind: "canon",
      text: "People live their lives bound by what they accept as correct and true.",
      source: "to Sasuke",
    },
  },
  {
    value: "Stay level at 99%",
    character: "Reigen Arataka",
    anime: "Mob Psycho 100",
    line: {
      kind: "canon",
      text: "We were born with special powers, but we mustn't let it get to our heads and think we're special.",
      source: "to Mob",
    },
  },
  {
    value: "Bring the crew along",
    character: "Monkey D. Luffy",
    anime: "One Piece",
    line: {
      kind: "canon",
      text: "I don't want to conquer anything. The one with the most freedom on the sea is the Pirate King.",
      source: "Sabaody Archipelago",
    },
  },
];
