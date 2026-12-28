/**
 * Everything personal lives in this one file.
 * Change the text, the name and the photo here; no component needs to be touched.
 */
export type Milestone = { title: string; text: string };
export type Reply = { id: string; emoji: string; label: string; answer: string };

export const wish = {
  year: 2027,
  previousYear: 2026,

  friend: {
    /** Her name. Its letters are used to draw her photo. */
    name: "Aanya",
    /** A photo in /public. Put her picture there (a clear face on a plain background works best). */
    photo: "/her.jpg",
  },

  /** Who the wish is from, and an optional WhatsApp number (country code, digits only) for her reply. */
  from: { name: "Sonu", replyPhone: "" },

  gate: {
    hint: "I made something for you",
    button: "Open your surprise",
  },

  hero: {
    title: "Happy New Year",
    caption: "This picture is made only from the letters of your name.",
  },

  letter: {
    heading: "A little letter",
    paragraphs: [
      "Another year is ending, and when I look back, so many of my good days have you in them.",
      "Thank you for the long talks, for the silly jokes nobody else gets, and for staying when I was not at my best.",
      "You never make a big show of it, but you are the kind of friend who makes everything feel lighter.",
      "I hope 2027 gives you everything you quietly work for, and that it is gentle with your heart.",
    ],
    signOff: "Always yours, as your friend",
  },

  journey: {
    heading: "Our road this year",
    milestones: [
      { title: "The day we got closer", text: "That ordinary day that turned into one of my favourite memories." },
      { title: "When you showed up", text: "You came when I needed someone and never made me ask twice." },
      { title: "The laughs we still talk about", text: "The jokes that only make sense to the two of us." },
      { title: "The year ahead", text: "More trips, more late-night chats, more of us. This road is not ending." },
    ] satisfies Milestone[],
  },

  wishes: {
    heading: "My wishes for you in 2027",
    hint: "Tap a lantern",
    items: [
      "May every worry you carry this year turn out smaller than it looked.",
      "May you get the success you have earned many times over.",
      "May your days have more laughter than you expect.",
      "May you feel as loved as you make everyone else feel.",
      "May you always have a friend to call. I am just a call away.",
    ],
  },

  reply: {
    heading: "So, how did it feel?",
    note: "Tap one. I will know. 💛",
    options: [
      { id: "love", emoji: "🥹", label: "This made me emotional", answer: "That is all I wanted. You deserve every kind word here." },
      { id: "hug", emoji: "🤗", label: "Send me a big hug", answer: "Hug sent, with no limit. Squeeze as tight as you like." },
      { id: "treat", emoji: "🍰", label: "You owe me a treat", answer: "Deal. First treat of 2027 is on me." },
      { id: "thanks", emoji: "💛", label: "Thank you, truly", answer: "No thanks needed. You are my person." },
    ] satisfies Reply[],
    writeBack: "Write a few words back",
    send: "Send my reply",
  },

  closing: "Happy New Year. I am so glad you are my friend.",
};

export type Wish = typeof wish;
