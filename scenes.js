/*
  Placeholder story so you can test the engine. Replace it with your own.

  Every scene can have:
    id       unique name (required)
    speaker  name shown above the text (leave "" for narration)
    text     the line to show. Can be a function: (flags) => "text"
    bg       a CSS color ("#1b2236") or an image path ("images/park.png").
             Leave it out to keep the previous background.
    goto     id of the scene to jump to. Can be a function: (flags) => id.
             Leave it out to continue with the next scene in this array.
    choices  array of { label, goto, set, add }
               set: { flag: value }   assigns flags
               add: { flag: number }  adds to a numeric flag
*/
const scenes = [
  {
    id: "start",
    speaker: "",
    text: "The last train had already left. You were alone on the platform.",
    bg: "#1b2236"
  },
  {
    id: "meet",
    speaker: "Mia",
    text: "Hey. You look lost. Are you coming?"
  },
  {
    id: "ask",
    speaker: "Mia",
    text: "There's a night cafe two streets over. Or we can wait here for the morning train.",
    choices: [
      { label: "Go to the cafe", goto: "cafe_01", add: { trust: 1 } },
      { label: "Wait for the morning train", goto: "platform_01" }
    ]
  },

  // Cafe route
  {
    id: "cafe_01",
    speaker: "Mia",
    text: "Good call. The coffee is terrible, but the pie is worth it.",
    bg: "#3a2a1f"
  },
  {
    id: "cafe_02",
    speaker: "",
    text: "You talk until the windows turn pale.",
    goto: "ending"
  },

  // Platform route
  {
    id: "platform_01",
    speaker: "Mia",
    text: "Alright. I'll wait with you, then.",
    bg: "#17202e"
  },
  {
    id: "platform_02",
    speaker: "",
    text: "Neither of you says much. The first train arrives at dawn.",
    goto: "ending"
  },

  // Ending reads a flag set earlier
  {
    id: "ending",
    speaker: "Mia",
    text: (flags) => flags.trust
      ? "See you tomorrow? Same cafe, same terrible coffee."
      : "Well, take care out there."
  }
];