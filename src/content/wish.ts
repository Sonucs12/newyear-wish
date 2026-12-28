/**
 * Main text of the site: name, gate, letter, lantern wishes, closing.
 * The other editable lists are next to this file:
 *   memories.ts   the road, with WhatsApp screenshots
 *   goals.ts      the 2027 wishes for her life
 *   questions.ts  the questions and buttons she answers
 */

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
    kicker: "2026 with you",
    heading: "Our road this year",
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

  closing: "Happy New Year. I am so glad you are my friend.",
};

export type Wish = typeof wish;
