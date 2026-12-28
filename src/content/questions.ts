/**
 * The questions she answers at the end. Her answers are saved to Firebase and
 * shown on the /responses page (PIN protected).
 *
 * - each question has buttons (options)
 * - `reply` is the short line she sees after tapping that button (optional)
 * - keep ids short and never change an id after she has answered (the saved answers use it)
 */
export type QuestionOption = { id: string; emoji?: string; label: string; reply?: string };
export type Question = { id: string; text: string; options: QuestionOption[] };

export const questionsIntro = {
  kicker: "Your turn",
  heading: "A few questions for you",
  note: "Tap an answer. I will see it. 💛",
  next: "Next",
  finish: "Almost done",
};

export const questions: Question[] = [
  {
    id: "feel",
    text: "How did this surprise make you feel?",
    options: [
      { id: "emotional", emoji: "🥹", label: "Emotional", reply: "That is all I wanted. You deserve every kind word here." },
      { id: "happy", emoji: "😊", label: "So happy", reply: "Your smile is the best New Year gift for me." },
      { id: "laugh", emoji: "😂", label: "I laughed a lot", reply: "Mission complete. Laughing together is our thing." },
      { id: "speechless", emoji: "😶", label: "Speechless", reply: "Then my work is done. 😄" },
    ],
  },
  {
    id: "memory",
    text: "Which memory is your favourite?",
    options: [
      { id: "first", emoji: "💬", label: "Our first chat" },
      { id: "jokes", emoji: "🤣", label: "Our jokes" },
      { id: "support", emoji: "🤝", label: "When we showed up for each other" },
      { id: "all", emoji: "💛", label: "All of them" },
    ],
  },
  {
    id: "goal",
    text: "What do you want most in 2027?",
    options: [
      { id: "job", emoji: "💼", label: "My dream job", reply: "Then we start preparing today. I will help with anything." },
      { id: "glow", emoji: "✨", label: "A glow up", reply: "It is already starting. Trust me." },
      { id: "run", emoji: "🏃‍♀️", label: "Win a running race", reply: "Count me in as your number one fan at the finish line." },
      { id: "learn", emoji: "📚", label: "Learn something new", reply: "Tell me what, and I will learn it with you." },
    ],
  },
  {
    id: "treat",
    text: "Where is my New Year treat?",
    options: [
      { id: "i-pay", emoji: "🍰", label: "You owe me one", reply: "Deal. The first treat of 2027 is on me." },
      { id: "i-pay-too", emoji: "🍕", label: "Let us go together", reply: "Perfect. Pick the place and the day." },
      { id: "hug", emoji: "🤗", label: "A big hug is enough", reply: "Hug sent, no limit. Squeeze as tight as you like." },
    ],
  },
];

export const messageStep = {
  label: "Write a few words back to me",
  placeholder: "Anything you want to say...",
  send: "Send to my friend 💌",
  sending: "Sending...",
  sent: "Sent. Thank you, truly. I will read every word. 💛",
  retry: "Could not send. Please check your internet and try again.",
};
