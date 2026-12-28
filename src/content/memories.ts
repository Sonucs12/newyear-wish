/**
 * The road. One entry = one stop, with a floating stack of WhatsApp cards under it.
 *
 * To use your own screenshots:
 *   1. put the picture in /public/memories (for example public/memories/first-message.jpg)
 *   2. set  image: "/memories/first-message.jpg"  on the card
 * If the picture is missing, the card shows the chat bubbles from `lines` instead.
 * Add as many cards per stop as you like. She swipes or taps to see the next one.
 */
export type ChatLine = { from: "me" | "her"; text: string; time?: string };
export type MemoryCard = { image?: string; lines?: ChatLine[]; date?: string; caption?: string };
export type Memory = { title: string; text: string; cards: MemoryCard[] };

export const memories: Memory[] = [
  {
    title: "Where it started",
    text: "Our very first messages. I did not know they would turn into this.",
    cards: [
      {
        image: "/memories/first-message.jpg",
        date: "Our first chat",
        lines: [
          { from: "me", text: "Hi, is this you?", time: "9:41 pm" },
          { from: "her", text: "Yes! Who is this? 😄", time: "9:42 pm" },
          { from: "me", text: "Just a friend, for now.", time: "9:42 pm" },
        ],
      },
      {
        image: "/memories/first-call.jpg",
        date: "That first long talk",
        lines: [
          { from: "her", text: "Wait, it is 3 am already?", time: "3:02 am" },
          { from: "me", text: "Five more minutes. 😅", time: "3:03 am" },
        ],
      },
    ],
  },
  {
    title: "The laughs we still talk about",
    text: "The jokes that only make sense to the two of us.",
    cards: [
      {
        image: "/memories/joke-1.jpg",
        date: "Our joke",
        lines: [
          { from: "her", text: "I cannot stop laughing 😭", time: "11:20 pm" },
          { from: "me", text: "Never bring that up again 😂", time: "11:21 pm" },
        ],
      },
      {
        image: "/memories/joke-2.jpg",
        date: "Another one",
        lines: [
          { from: "me", text: "You started it.", time: "6:10 pm" },
          { from: "her", text: "And I would do it again.", time: "6:10 pm" },
        ],
      },
      {
        image: "/memories/joke-3.jpg",
        date: "Still funny",
        lines: [{ from: "her", text: "Send the voice note again 🤣", time: "1:15 pm" }],
      },
    ],
  },
  {
    title: "When you showed up",
    text: "You came when I needed someone and never made me ask twice.",
    cards: [
      {
        image: "/memories/showed-up.jpg",
        date: "A hard day",
        lines: [
          { from: "her", text: "Where are you? I am coming.", time: "8:05 pm" },
          { from: "me", text: "Thank you. Really.", time: "8:06 pm" },
        ],
      },
    ],
  },
  {
    title: "The year ahead",
    text: "More trips, more late-night chats, more of us. This road is not ending.",
    cards: [
      {
        image: "/memories/plan.jpg",
        date: "Our plan",
        lines: [
          { from: "me", text: "2027 trip, yes or yes?", time: "10:30 pm" },
          { from: "her", text: "Yes. Pack your bags. ✈️", time: "10:31 pm" },
        ],
      },
    ],
  },
];
