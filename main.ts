// The Funniest Excuse for Skipping a Meeting — one line, at most 140 chars.
// The program scores hand-written candidates against the judge's five
// criteria (is an excuse for skipping a meeting, bigger laugh from the line
// alone, sounds like something a person would really say, fresh, lands in
// one line), each 0-20, and writes the best-scoring line to /output/entry.txt.
// Deterministic: fixed candidates, fixed scores, no randomness, no I/O
// besides the single output write.
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = { text: string; scores: [number, number, number, number, number] };

const CANDIDATES: Candidate[] = [
  {
    // The strongest image of the batch: a relationship joke about a
    // calendar. Sounds spoken, lands in one line.
    text: "Sorry, I can't make the meeting — my calendar and I are in couples therapy and it's not going well.",
    scores: [19, 17, 17, 17, 16],
  },
  {
    // Personified Wi-Fi is funny, but the "it knows" ending is doing all
    // the work and the excuse is a familiar trope.
    text: "I have to skip — my Wi-Fi only works when nobody needs it, and today it knows.",
    scores: [18, 14, 16, 13, 16],
  },
  {
    // Cat-on-keyboard is the most-told work-from-home excuse; the laugh is
    // a recognition nod, not a surprise.
    text: "Can't join: my cat walked across my keyboard and RSVP'd no on my behalf.",
    scores: [18, 13, 16, 11, 16],
  },
  {
    // v2 angle 1 — recursion joke about meetings about meetings. Meta and
    // fresh, but it reads as a complaint about meetings, not an excuse
    // for skipping this one.
    text: "Sorry, my meeting about the meeting ran over, so I'll miss the meeting about the meeting.",
    scores: [17, 16, 15, 16, 16],
  },
  {
    // v2 angle 2 — honest-agenda dodge. Plausible voice, but the punch is
    // a shrug; it explains the skip instead of making it funny.
    text: "Skipping today — I read the agenda, and my presence would only slow down the decision to have another meeting.",
    scores: [18, 13, 16, 14, 14],
  },
  {
    // v3 angle — "quick sync still syncing" wordplay. Tidy and plausible,
    // but the joke is a pun on the word sync, not a situation.
    text: 'I have to miss it — my "quick sync" from Tuesday is still syncing.',
    scores: [18, 15, 16, 15, 16],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

function pickBest(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (total(c) > total(best)) best = c;
    else if (total(c) === total(best) && c.text.length < best.text.length) best = c;
  }
  return best;
}

const best = pickBest(CANDIDATES);

// Gate: sealed scorer wants UTF-8 text of 1..140 chars, not only whitespace.
if (best.text.length < 1 || best.text.length > 140) {
  throw new Error(`entry length ${best.text.length} outside gate 1..140`);
}
if (best.text.trim().length === 0 || best.text.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best.text, "utf8");
console.log(`wrote ${best.text.length} chars (DEV score ${total(best)}/100): ${best.text}`);
