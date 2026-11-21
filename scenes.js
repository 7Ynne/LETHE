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
    text: "Hello everybody my name is Percy. This is day 4 of recording my daily life for our school project. And of course, here’s my assistant … . ",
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
    speaker: "PERCY",
    text: "I'm hungry. I think I should eat."
  },
  {
    id: "iEat_02",
    speaker: "AI",
    text: "A healthy diet for Tuesday consists of a balanced meal with sufficient carbohydrates, protein, and essential nutrients. Based on your nutritional requirements, I recommend—"
  },
  {
    id: "iEat_03",
    speaker: "PERCY",
    text: "That sounds good. Thank you."
  },
  {
    id: "iEat_04",
    speaker: "PERCY",
    text: "Good morning ma, what's for breakfast?"
  },
  {
    id: "iEat_05",
    speaker: "MOTHER",
    text: "As for Tuesday's menu, Breakfast is ready! We're having garlic rice, scrambled eggs, and steamed fish today. Your father and I are having the same thing."
  },
  {
    id: "iEat_06",
    speaker: "PERCY",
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
    speaker: "PERCY",
    text: "Don't worry, Ma. I still have a few minutes before I need to leave.",
    goto: "trainScene"
  },

  //Choice 2
  {
    id: "readySchool",
    speaker: "PERCY",
    text: "It's time to prepare for school."
  },
  {
    id: "readySchool_02",
    speaker: "AI",
    text: "Just a reminder, you have an assignment to submit for APMath and Physics today. I have set additional exercises for you to use in preparation for your upcoming exam too."
  },
  {
    id: "readySchool_03",
    speaker: "PERCY",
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
    speaker: "Percy",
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
    speaker: "Percy",
    text: "Hey! I'm doing quite well, thank you. How about yourself?" 
  },
  {
    id: "trainScene_12",
    speaker: "FRIEND 1",
    text: "I'm doing great, actually! Just heading to school. The train seems a little more crowded than usual today, doesn't it?" 
  },
  {
    id: "trainScene_13",
    speaker: "Percy",
    text: "Indeed. I suppose more people are commuting around this time." 
  },
  {
    id: "trainScene_14",
    speaker: "FRIEND 1",
    text: "That's true. At least the train arrived on schedule. Have you finished your assignments for today" 
  },
  {
    id: "trainScene_15",
    speaker: "Percy",
    text: "Yes, I managed to complete them last night. I wouldn't want to fall behind on my coursework." 
  },
  {
    id: "trainScene_16",
    speaker: "FRIEND 1",
    text: "That's very responsible of you! I should probably start doing the same. I've been putting off a few tasks lately." 
  },
  {
    id: "trainScene_17",
    speaker: "Percy",
    text: "I'm sure you'll manage. There's still times to catch up." 
  },
  {
    id: "trainScene_18",
    speaker: "FRIEND 1",
    text: "Well, I will be off now. I will see you after classes so that we can help fill out your project." 
  },
  {
    id: "trainScene_19",
    speaker: "Percy",
    text: "See you soon." 
  },

  //SCENE 03 - SCHOOL LOBBY
  {
    id: "schoolLOBBY",
    speaker: "Percy",
    text: "Hello friend 2, how’s your project going? A virtual novel was it?" 
  },
  {
    id: "schoolLOBBY_02",
    speaker: "FRIEND 2",
    text: "Oh hello little bro, yes, you are correct. At the moment I’m still working on the script for my story. How’s yours doing?" 
  },
  {
    id: "schoolLOBBY_03",
    speaker: "Percy",
    text: "Quite well, actually. I am managing, as you can see." 
  },
  {
    id: "schoolLOBBY_04",
    speaker: "FRIEND 2",
    text: "Yes, I do see indeed. Consistency certainly makes for projects to be managed easier." 
  },
  {
    id: "schoolLOBBY_05",
    speaker: "Percy",
    text: "Have you seen [girlfriend]? I look forward to seeing her today. Matter of fact, everyday. She isn’t where I’d usually meet her at this time though." 
  },
  {
    id: "schoolLOBBY_06",
    speaker: "FRIEND 2",
    text: "I’m not sure. However, I do remember from a recording that she’s busy at this time, little bro." 
  },
  {
    id: "schoolLOBBY_07",
    speaker: "Percy",
    text: "Oh, I see. I hope everything is going well for her." 
  },
  {
    id: "schoolLOBBY_08",
    speaker: "FRIEND 2",
    text: "I'm certain it is. There's probably no reason to be concerned." 
  },
  {
    id: "schoolLOBBY_09",
    speaker: "Percy",
    text: "[SCHOOL BELL RINGS]" 
  },
  {
    id: "schoolLOBBY_10",
    speaker: "FRIEND 2",
    text: "Well, we should probably head inside. We wouldn't want to be late for class. Big Brother would find it undesirable." 
  },
  {
    id: "schoolLOBBY_11",
    speaker: "Percy",
    text: "Amen." 
  },

  //SCENE 04 - CAFETERIA

  {
    id: "CAFETERIA",
    speaker: "GIRLFRIEND",
    text: "Hello there, dear. I had records to submit to the office. I know you're wondering where I had been. I had something to attend to with my mother." 
  },
  {
    id: "CAFETERIA_02",
    speaker: "Percy",
    text: "Hi dear, you understand me so well. Is everything all right? You seem to be quite busy recently." 
  },
  {
    id: "CAFETERIA_03",
    speaker: "GIRLFRIEND",
    text: "Of course. There's nothing to worry about." 
  },
  {
    id: "CAFETERIA_04",
    speaker: "FRIEND 2",
    text: "Good afternoon, little bro. We were just discussing our assignments." 
  },
  {
    id: "CAFETERIA_05",
    speaker: "Percy",
    text: "Oh, I see. Have you already eaten?" 
  },
  {
    id: "CAFETERIA_06",
    speaker: "FRIEND 2",
    text: "Yes, I have. Thank you for asking." 
  },
  {
    id: "CAFETERIA_07",
    speaker: "GIRLFRIEND",
    text: "I saved you a seat. Come, sit with us." 
  },
  {
    id: "CAFETERIA_08",
    speaker: "GIRLFRIEND",
    text: "How's your recording going?" 
  },
  {
    id: "CAFETERIA_09",
    speaker: "Percy",
    text: "Quite well, actually. I've managed to document most of my morning." 
  },
  {
    id: "CAFETERIA_10",
    speaker: "GIRLFRIEND",
    text: "That's good. You seem rather consistent with your work." 
  },
  {
    id: "CAFETERIA_11",
    speaker: "Percy",
    text: "I try to be. My guide has been helping me organize everything." 
  },
  {
    id: "CAFETERIA_12",
    speaker: "GIRLFRIEND",
    text: "That's nice." 
  },
  {
    id: "CAFETERIA_13",
    speaker: "Percy",
    text: "By the way, you mentioned having something to attend to with your mother. Was everything okay?" 
  },
  {
    id: "CAFETERIA_14",
    speaker: "GIRLFRIEND",
    text: "Ah, yes. It was a family appointment." 
  },
  {
    id: "CAFETERIA_15",
    speaker: "Percy",
    text: "Oh? Is someone unwell?" 
  },
  {
    id: "CAFETERIA_16",
    speaker: "GIRLFRIEND",
    text: "No. Not exactly." 
  },
  {
    id: "CAFETERIA_17",
    speaker: "Percy",
    text: "Then what was it about?" 
  },
  {
    id: "CAFETERIA_18",
    speaker: "GIRLFRIEND",
    text: "It was about my little brother." 
  },
  {
    id: "CAFETERIA_19",
    speaker: "Percy",
    text: "Your little brother?" 
  },
  {
    id: "CAFETERIA_20",
    speaker: "GIRLFRIEND",
    text: "Yes. You remember I told you about him, don't you?" 
  },
  {
    id: "CAFETERIA_21",
    speaker: "Percy",
    text: "Of course. I remember." 
  },
  {
    id: "CAFETERIA_22",
    speaker: "GIRLFRIEND",
    text: "Well, my mother had to attend another assessment. It was originally scheduled for next week, but they moved it forward." 
  },
  {
    id: "CAFETERIA_23",
    speaker: "Percy",
    text: "Is something wrong?" 
  },
  {
    id: "CAFETERIA_24",
    speaker: "GIRLFRIEND",
    text: "That's what I asked." 
  },
];