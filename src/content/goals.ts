/**
 * "2027, your year": the things you wish for her life. Add, remove or reword freely.
 * emoji is the little icon on each card.
 */
export type Goal = { emoji: string; title: string; text: string };

export const goalsIntro = {
  kicker: "The year I am wishing hardest for",
  heading: "2027 is your life-changing year",
  closing: "And I will be right there, cheering the loudest.",
};

export const goals: Goal[] = [
  { emoji: "✨", title: "A real glow up", text: "Looking even better, feeling even better, and walking in every room like you own it." },
  { emoji: "🌸", title: "A stronger, kinder you", text: "A personality that grows with every month: confident, calm and fearless, while staying exactly as warm as you are." },
  { emoji: "💼", title: "The job you deserve", text: "The right company, the right team, and a salary that finally matches how hard you work." },
  { emoji: "📚", title: "New things to learn", text: "New skills, new courses, new hobbies. Whatever you start, you will be good at it sooner than you think." },
  { emoji: "🏃‍♀️", title: "Run it, win it", text: "Train hard, show up at the start line and cross that finish line in a competition with your name on it." },
  { emoji: "🫶", title: "New friends, good ones", text: "People who match your energy, celebrate your wins and make your days brighter." },
  { emoji: "🌈", title: "Peace and good health", text: "A calm mind and a healthy body, so every goal above feels lighter to chase." },
];
