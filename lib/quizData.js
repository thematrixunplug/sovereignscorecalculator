// Single source of truth for the quiz. Edit questions, scoring, and
// archetype copy here — both the quiz page and results page read from this.

export const questions = [
  {
    q: "If your income stopped tomorrow — how long could you comfortably survive without changing anything?",
    options: [
      { label: "A few months maybe. I know I need to change this, but I haven't built anything outside my main income yet.", score: 50 },
      { label: "Honestly, maybe two or three weeks. It's not something I let myself think about.", score: 0 },
      { label: "Long enough that it wouldn't be a crisis. I've deliberately built buffers and income outside the one source the system handed me.", score: 100 },
    ],
  },
  {
    q: "How much of what you believe about the world comes from mainstream news, social media, or algorithms?",
    options: [
      { label: "I've completely rebuilt how I consume information. I have specific sources I trust and I haven't touched mainstream news in a long time.", score: 100 },
      { label: "Probably most of it. I stay informed, but I haven't really questioned where the information comes from.", score: 0 },
      { label: "I know the mainstream narrative is skewed, but I haven't fully replaced it with anything. I still consume more than I should.", score: 50 },
    ],
  },
  {
    q: "When you think about what's possible for your life — where did that picture come from?",
    options: [
      { label: "I've never really traced it back. It just feels like a realistic read of my situation.", score: 0 },
      { label: "I've done the work to trace my beliefs back to their root. The ceiling I operate from now is one I consciously chose — not one I inherited.", score: 100 },
      { label: "I know some of what I was told growing up isn't true. But I still catch those old limits running in the background, and I haven't fully replaced them yet.", score: 50 },
    ],
  },
  {
    q: "How much do you trust that the systems around you — financial, medical, political, food — were built with your freedom in mind?",
    options: [
      { label: "I've educated myself on how each system actually works, and I've made deliberate changes to how I eat, bank, consume, and live as a result.", score: 100 },
      { label: "I don't trust them, but I haven't built anything outside them yet. I'm still largely dependent on the same systems I question.", score: 50 },
      { label: "More than I probably should. It's easier to trust them than to figure out the alternative.", score: 0 },
    ],
  },
  {
    q: "How would you honestly describe the life you're currently living?",
    options: [
      { label: "I can see the default path I was handed, and I know I don't fully want it. But I haven't made the moves yet to actually live differently.", score: 50 },
      { label: "I've made deliberate, tangible choices to step outside the default. How I spend my time, earn my money, and direct my attention is something I've consciously designed.", score: 100 },
      { label: "It mostly runs on autopilot. I show up, I do what's expected, and I try not to think too hard about whether it's what I actually want.", score: 0 },
    ],
  },
];

export const tiers = [
  {
    tag: "PRISONER",
    max: 33,
    name: "The Prisoner",
    blurb: "You're living inside a set of walls you didn't build and have never tested. The systems around you — money, media, belief, routine — run the show, and you've mostly trusted them to. It's not weakness; it's the default everyone is handed. But a cell you've never questioned is still a cell.",
    edge: "Pick the one wall that feels most solid — income, information, or routine — and spend this week just questioning it. Awareness is the first key, and it's the one you're closest to turning.",
    hook: "Your first key is awareness — and most people never find it alone. Get the 7-day Awareness Sequence: one short email a day that walks you through questioning the first wall. Free.",
  },
  {
    tag: "SEEKER",
    max: 67,
    name: "The Seeker",
    blurb: "You've seen the bars. You know the default path isn't the only one, and you've started questioning where your money, information, and beliefs really come from. What you haven't done yet is fully replace the old structures — you're still dependent on systems you no longer trust. You're mid-escape.",
    edge: "Stop questioning and start building. Choose one area — income, information, or daily life — and construct a real alternative this month. Insight without architecture keeps you a Seeker forever.",
    hook: "Insight without architecture keeps you a Seeker forever. Get the Builder's Blueprint: a step-by-step path to replace one borrowed system with one you actually own — sent straight to your inbox.",
  },
  {
    tag: "SOVEREIGN",
    max: 100,
    name: "The Sovereign",
    blurb: "You write your own terms. You've traced your beliefs to their root, built income and buffers outside the one source you were handed, rebuilt how you take in information, and made deliberate changes to how you live. You don't fight the system; you've simply stopped being a piece on its board.",
    edge: "Sovereignty compounds when it's shared. Build something that hands others the keys you found — the people still inside the walls need a map, and you're holding one.",
    hook: "Sovereignty compounds when it's shared. Join the Sovereign Circle — the framework for turning what you've built into a map others can follow. For the few who make it this far.",
  },
];

export function tierForPercent(pct) {
  return tiers.find((t) => pct <= t.max) || tiers[tiers.length - 1];
}

export function tierByTag(tag) {
  return tiers.find((t) => t.tag === tag) || null;
}

export function scoreToPercent(answers) {
  if (!answers.length) return 0;
  const total = answers.reduce((s, x) => s + (x || 0), 0);
  return Math.round(total / questions.length);
}
