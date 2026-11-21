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
    text: "Hello everybody my name is '' '' . This is day 4 of recording my daily life for our school project. And of course, here’s my assistant … . ",
    bg: "#1b2236"
  },
  {
    id: "AI Introduction",
    speaker: "AI",
    text: "Good morning. Your recording has been initiated. What are we thinking about today?"
  },
  {
    id: "MC 1",
    speaker: "",
    text:"No, I think I'm fine."
  },
  {
    id: "AI 1",
    speaker: "AI",
    text:"Of course. Although, historically, your ability to organize your thoughts has been inconsistent."
  },
  {
    id: "Player Choice 1",
    speaker: "",
    text: "What should he say?",
    choices: [
      { label: "I'm hungry. I think I should eat.", goto: "iEat", add: { trust: 1 } },
      { label: "It's time to prepare for school", goto: "readySchool" }
    ]
  },
  //Choice 1
  {
    id: "iEat",
    speaker: "",
    text: "I'm hungry. I think I should eat."
  },
  {
    id: "iEat_02",
    speaker: "AI",
    text: "A healthy diet for Tuesday consists of a balanced meal with sufficient carbohydrates, protein, and essential nutrients. Based on your nutritional requirements, I recommend—"
  },
  {
    id: "iEat_03",
    speaker: "",
    text: "That sounds good. Thank you."
  },
  {
    id: "iEat_04",
    speaker: "",
    text: "Good morning ma, what's for breakfast?"
  },
  {
    id: "iEat_05",
    speaker: "MOTHER",
    text: "As for Tuesday's menu, Breakfast is ready! We're having garlic rice, scrambled eggs, and steamed fish today. Your father and I are having the same thing."
  },
  {
    id: "iEat_06",
    speaker: "",
    text: "Thanks ma, a perfect meal to start the 2nd day of the week."
  },
  {
    id: "iEat_07",
    speaker: "MOTHER",
    text: "Yes, dear. Just as Big Brother intended. At least I don't have to think too hard about what to prepare every morning."
  },
  {
    id: "iEat_08",
    speaker: "FATHER",
    text: "That's true. I quite like today's menu." 
  },
  {
    id: "iEat_09",
    speaker: "MOTHER",
    text: "I'm glad you do! Now, finish your breakfast. You two wouldn’t want to be late for your respective institutions."
  },
  {
    id: "iEat_08",
    speaker: "",
    text: "Don't worry, Ma. I still have a few minutes before I need to leave.",
    goto: "trainScene"
  },

  //Choice 2
  {
    id: "readySchool",
    speaker: "",
    text: "It's time to prepare for school."
  },
  {
    id: "readySchool_02",
    speaker: "AI",
    text: "Just a reminder, you have an assignment to submit for APMath and Physics today. I have set additional exercises for you to use in preparation for your upcoming exam too."
  },
  {
    id: "readySchool_03",
    speaker: "",
    text: "I should be ready. You've already set my schedule and all."
  },
  {
    id: "readySchool_04",
    speaker: "AI",
    text: "Indeed. Your schedule has been carefully arranged to accomodate your academic obligations and personal needs. Following it would ensure a productive day."
  },

  //SCENE 02 - THE TRAIN
  {
    id: "trainScene",
    speaker: "[RANDO 1]",
    text: "To answer the question, I think the decision to replace the basketball court with a parking facility is a reasonable one. While recreational spaces have their benefits, we must also acknowledge the growing demand for accessible parking in the area." 
  },
  {
    id: "trainScene_02",
    speaker: "[RANDO 2]",
    text: "I agree with that assessment. Although, it would have been more considerate to establish an alternative recreational space before proceeding with the removal." 
  },
  {
    id: "trainScene_03",
    speaker: "[RANDO 1]",
    text: "Certainly. Community welfare should remain a priority. However, we should avoid interpreting every necessary development as a disregard for public interests. Progress often requires adjustments." 
  },
  {
    id: "trainScene_04",
    speaker: "[RANDO 2]",
    text: "Well said. I suppose the concern is not necessarily the development itself, but the manner in which these changes are implemented. A more informed community is generally better equipped to understand such decisions." 
  },
  {
    id: "trainScene_05",
    speaker: "[RANDO 1]",
    text: "Precisely. This is why it is important to rely on verified information rather than emotional responses. An objective assessment allows us to recognize the broader benefits of the initiative." 
  },
  {
    id: "trainScene_06",
    speaker: "[RANDO 2]",
    text: "I appreciate this discussion. It is encouraging to see individuals approach public concerns with reason and mutual understanding." 
  },
  {
    id: "trainScene_07",
    speaker: "[RANDO 1]",
    text: "Likewise. I hope more residents develop this level of awareness. Have a productive day!" 
  },
  {
    id: "trainScene_08",
    speaker: "",
    text: "(''Sad that the neighboorhood basketball court is closing down.'')" 
  },
  {
    id: "trainScene_09",
    speaker: "[FRIEND 1]",
    text: "Hello there!" 
  },
  {
    id: "trainScene_10",
    speaker: "AI",
    text: "(A friendly greeting would be appropriate. Maintain a positive tone and reciprocate the inquiry. Here’s a suggested response: …)" 
  },
  {
    id: "trainScene_11",
    speaker: "",
    text: "Hey! I'm doing quite well, thank you. How about yourself?" 
  },
  {
    id: "trainScene_12",
    speaker: "",
    text: "I'm doing great, actually! Just heading to school. The train seems a little more crowded than usual today, doesn't it?" 
  },
];