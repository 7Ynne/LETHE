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
      { label: "I'm hungry. I think I should eat.", goto: "iEat" },
      { label: "It's time to prepare for school", goto: "readySchool" }
    ]
  },
  //Choice 1
  {
    id: "iEat",
    speaker: "Percy",
    text: "I'm hungry. I think I should eat."
  },
  {
    id: "iEat_02",
    speaker: "AI",
    text: "A healthy diet for Tuesday consists of a balanced meal with sufficient carbohydrates, protein, and essential nutrients. Based on your nutritional requirements, I recommend—"
  },
  {
    id: "iEat_03",
    speaker: "Percy",
    text: "That sounds good. Thank you."
  },
  {
    id: "iEat_04",
    speaker: "Percy",
    text: "Good morning ma, what's for breakfast?"
  },
  {
    id: "iEat_05",
    speaker: "Mother",
    text: "As for Tuesday's menu, Breakfast is ready! We're having garlic rice, scrambled eggs, and steamed fish today. Your father and I are having the same thing."
  },
  {
    id: "iEat_06",
    speaker: "Percy",
    text: "Thanks ma, a perfect meal to start the 2nd day of the week."
  },
  {
    id: "iEat_07",
    speaker: "Mother",
    text: "Yes, dear. Just as Big Brother intended. At least I don't have to think too hard about what to prepare every morning."
  },
  {
    id: "iEat_08",
    speaker: "Father",
    text: "That's true. I quite like today's menu." 
  },
  {
    id: "iEat_09",
    speaker: "Mother",
    text: "I'm glad you do! Now, finish your breakfast. You two wouldn’t want to be late for your respective institutions."
  },
  {
    id: "iEat_08",
    speaker: "Percy",
    text: "Don't worry, Ma. I still have a few minutes before I need to leave.",
    goto: "trainScene"
  },

  //Choice 2
  {
    id: "readySchool",
    speaker: "Percy",
    text: "It's time to prepare for school."
  },
  {
    id: "readySchool_02",
    speaker: "AI",
    text: "Just a reminder, you have an assignment to submit for APMath and Physics today. I have set additional exercises for you to use in preparation for your upcoming exam too."
  },
  {
    id: "readySchool_03",
    speaker: "Percy",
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
    speaker: "Random Person",
    text: "To answer the question, I think the decision to replace the basketball court with a parking facility is a reasonable one. While recreational spaces have their benefits, we must also acknowledge the growing demand for accessible parking in the area." 
  },
  {
    id: "trainScene_02",
    speaker: "Another Random Person",
    text: "I agree with that assessment. Although, it would have been more considerate to establish an alternative recreational space before proceeding with the removal." 
  },
  {
    id: "trainScene_03",
    speaker: "Random Person",
    text: "Certainly. Community welfare should remain a priority. However, we should avoid interpreting every necessary development as a disregard for public interests. Progress often requires adjustments." 
  },
  {
    id: "trainScene_04",
    speaker: "Another Random Person",
    text: "Well said. I suppose the concern is not necessarily the development itself, but the manner in which these changes are implemented. A more informed community is generally better equipped to understand such decisions." 
  },
  {
    id: "trainScene_05",
    speaker: "Random Person",
    text: "Precisely. This is why it is important to rely on verified information rather than emotional responses. An objective assessment allows us to recognize the broader benefits of the initiative." 
  },
  {
    id: "trainScene_06",
    speaker: "Another Random Person",
    text: "I appreciate this discussion. It is encouraging to see individuals approach public concerns with reason and mutual understanding." 
  },
  {
    id: "trainScene_07",
    speaker: "Random Person",
    text: "Likewise. I hope more residents develop this level of awareness. Have a productive day!" 
  },
  {
    id: "trainScene_08",
    speaker: "Percy",
    text: "(Sad that the neighboorhood basketball court is closing down.)" 
  },
  {
    id: "trainScene_09",
    speaker: "Friend 1",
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
    speaker: "Friend 1",
    text: "I'm doing great, actually! Just heading to school. The train seems a little more crowded than usual today, doesn't it?" 
  },
  {
    id: "trainScene_13",
    speaker: "Percy",
    text: "Indeed. I suppose more people are commuting around this time." 
  },
  {
    id: "trainScene_14",
    speaker: "Friend 1",
    text: "That's true. At least the train arrived on schedule. Have you finished your assignments for today" 
  },
  {
    id: "trainScene_15",
    speaker: "Percy",
    text: "Yes, I managed to complete them last night. I wouldn't want to fall behind on my coursework." 
  },
  {
    id: "trainScene_16",
    speaker: "Friend 1",
    text: "That's very responsible of you! I should probably start doing the same. I've been putting off a few tasks lately." 
  },
  {
    id: "trainScene_17",
    speaker: "Percy",
    text: "I'm sure you'll manage. There's still times to catch up." 
  },
  {
    id: "trainScene_18",
    speaker: "Friend 1",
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
    text: "Hello Friend 1, how’s your project going? A virtual novel was it?" 
  },
  {
    id: "schoolLOBBY_02",
    speaker: "Friend 1",
    text: "Oh hello little bro, yes, you are correct. At the moment I’m still working on the script for my story. How’s yours doing?" 
  },
  {
    id: "schoolLOBBY_03",
    speaker: "Percy",
    text: "Quite well, actually. I am managing, as you can see." 
  },
  {
    id: "schoolLOBBY_04",
    speaker: "Friend 1",
    text: "Yes, I do see indeed. Consistency certainly makes for projects to be managed easier." 
  },
  {
    id: "schoolLOBBY_05",
    speaker: "Percy",
    text: "Have you seen [Girlfriend]? I look forward to seeing her today. Matter of fact, everyday. She isn’t where I’d usually meet her at this time though." 
  },
  {
    id: "schoolLOBBY_06",
    speaker: "Friend 1",
    text: "I’m not sure. However, I do remember from a recording that she’s busy at this time, little bro." 
  },
  {
    id: "schoolLOBBY_07",
    speaker: "Percy",
    text: "Oh, I see. I hope everything is going well for her." 
  },
  {
    id: "schoolLOBBY_08",
    speaker: "Friend 1",
    text: "I'm certain it is. There's probably no reason to be concerned." 
  },
  {
    id: "schoolLOBBY_09",
    speaker: "Percy",
    text: "[SCHOOL BELL RINGS]" 
  },
  {
    id: "schoolLOBBY_10",
    speaker: "Friend 1",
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
    speaker: "Girlfriend",
    text: "Hello there, dear. I had records to submit to the office. I know you're wondering where I had been. I had something to attend to with my Mother." 
  },
  {
    id: "CAFETERIA_02",
    speaker: "Percy",
    text: "Hi dear, you understand me so well. Is everything all right? You seem to be quite busy recently." 
  },
  {
    id: "CAFETERIA_03",
    speaker: "Girlfriend",
    text: "Of course. There's nothing to worry about." 
  },
  {
    id: "CAFETERIA_04",
    speaker: "Friend 1",
    text: "Good afternoon, little bro. We were just discussing our assignments." 
  },
  {
    id: "CAFETERIA_05",
    speaker: "Percy",
    text: "Oh, I see. Have you already eaten?" 
  },
  {
    id: "CAFETERIA_06",
    speaker: "Friend 1",
    text: "Yes, I have. Thank you for asking." 
  },
  {
    id: "CAFETERIA_07",
    speaker: "Girlfriend",
    text: "I saved you a seat. Come, sit with us." 
  },
  {
    id: "CAFETERIA_08",
    speaker: "Girlfriend",
    text: "How's your recording going?" 
  },
  {
    id: "CAFETERIA_09",
    speaker: "Percy",
    text: "Quite well, actually. I've managed to document most of my morning." 
  },
  {
    id: "CAFETERIA_10",
    speaker: "Girlfriend",
    text: "That's good. You seem rather consistent with your work." 
  },
  {
    id: "CAFETERIA_11",
    speaker: "Percy",
    text: "I try to be. My AI has been helping me organize everything." 
  },
  {
    id: "CAFETERIA_12",
    speaker: "Girlfriend",
    text: "That's nice." 
  },
  {
    id: "CAFETERIA_13",
    speaker: "Percy",
    text: "By the way, you mentioned having something to attend to with your Mother. Was everything okay?" 
  },
  {
    id: "CAFETERIA_14",
    speaker: "Girlfriend",
    text: "Ah, yes. It was a family appointment." 
  },
  {
    id: "CAFETERIA_15",
    speaker: "Percy",
    text: "Oh? Is someone unwell?" 
  },
  {
    id: "CAFETERIA_16",
    speaker: "Girlfriend",
    text: "No. Not exactly." 
  },
  {
    id: "CAFETERIA_17",
    speaker: "Percy",
    text: "Then what was it about?" 
  },
  {
    id: "CAFETERIA_18",
    speaker: "Girlfriend",
    text: "It was about my little brother." 
  },
  {
    id: "CAFETERIA_19",
    speaker: "Percy",
    text: "Your little brother?" 
  },
  {
    id: "CAFETERIA_20",
    speaker: "Girlfriend",
    text: "Yes. You remember I told you about him, don't you?" 
  },
  {
    id: "CAFETERIA_21",
    speaker: "Percy",
    text: "Of course. I remember." 
  },
  {
    id: "CAFETERIA_22",
    speaker: "Girlfriend",
    text: "Well, my Mother had to attend another assessment. It was originally scheduled for next week, but they moved it forward." 
  },
  {
    id: "CAFETERIA_23",
    speaker: "Percy",
    text: "Is something wrong?" 
  },
  {
    id: "CAFETERIA_24",
    speaker: "Girlfriend",
    text: "That's what I asked." 
  },
    {
    id: "CAFETERIA_25",
    speaker: "Percy",
    text: "And what did they say?",
  },
  {
    id: "CAFETERIA_26",
    speaker: "Girlfriend",
    text: "They said everything was proceeding as expected.",
  },
  {
    id: "CAFETERIA_27",
    speaker: "Percy",
    text: "Well, that's reassuring, isn't it?",
  },
  {
    id: "CAFETERIA_28",
    speaker: "Girlfriend",
    text: "Yes. That's what they told me.",
  },
  {
    id: "CAFETERIA_29",
    speaker: "",
    text: "She smiles. It is a small, polite smile. The kind that concludes a conversation.",
  },
  {
    id: "CAFETERIA_30",
    speaker: "",
    text: "Her personal device emits a faint notification. She glances at it, then turns it face down.",
  },
  {
    id: "CAFETERIA_31",
    speaker: "Girlfriend",
    text: "They said the assessment was conclusive. My Mother doesn't have to worry about the matter anymore.",
  },
  {
    id: "CAFETERIA_32",
    speaker: "Percy",
    text: "That's good, then.",
  },
  {
    id: "CAFETERIA_33",
    speaker: "Girlfriend",
    text: "Yes.",
  },
  {
    id: "CAFETERIA_34",
    speaker: "",
    text: "Another silence. The Percy notices that she has not touched much of her food.",
  },
  {
    id: "CAFETERIA_35",
    speaker: "Percy",
    text: "Are you all right?",
  },
  {
    id: "CAFETERIA_36",
    speaker: "Girlfriend",
    text: "Of course.",
  },
  {
    id: "CAFETERIA_37",
    speaker: "Percy",
    text: "You don't seem particularly happy.",
  },
  {
    id: "CAFETERIA_38",
    speaker: "Girlfriend",
    text: "Do I have to be?",
  },
  {
    id: "CAFETERIA_39",
    speaker: "Percy",
    text: "No, I didn't mean—",
  },
  {
    id: "CAFETERIA_40",
    speaker: "",
    text: "A private notification appears on his personal device.",
  },
  {
    id: "CAFETERIA_41",
    speaker: "AI",
    text: "Your conversational exchange suggests that reassurance may be appropriate. Would you like a suggested response?",
  },
  {
    id: "CAFETERIA_42",
    speaker: "",
    text: "The Percy looks briefly toward his personal device. His Girlfriend notices.",
  },
  {
    id: "CAFETERIA_43",
    speaker: "Girlfriend",
    text: "Don't.",
  },
  {
    id: "CAFETERIA_44",
    speaker: "Percy",
    text: "Hm?",
  },
  {
    id: "CAFETERIA_45",
    speaker: "Girlfriend",
    text: "Don't ask it what to say.",
  },
  {
    id: "CAFETERIA_46",
    speaker: "Percy",
    text: "Oh. Right.",
  },
  {
    id: "CAFETERIA_47",
    speaker: "Girlfriend",
    text: "It's all right. I know you're only trying to help.",
  },
  {
    id: "CAFETERIA_48",
    speaker: "Percy",
    text: "I just want to make sure you're okay.",
  },
  {
    id: "CAFETERIA_49",
    speaker: "Girlfriend",
    text: "I know.",
  },
  {
    id: "CAFETERIA_50",
    speaker: "",
    text: "Friend 1 looks up from his materials.",
  },
  {
    id: "CAFETERIA_51",
    speaker: "Friend 1",
    text: "Is everything alright between you two?",
  },
  {
    id: "CAFETERIA_52",
    speaker: "Girlfriend",
    text: "Yes, of course. We were just talking.",
  },
  {
    id: "CAFETERIA_53",
    speaker: "Friend 1",
    text: "That's good to hear. Maintaining healthy communication is always important.",
  },
  {
    id: "CAFETERIA_54",
    speaker: "Percy",
    text: "Indeed.",
  },
  {
    id: "CAFETERIA_55",
    speaker: "Friend 1",
    text: "Well, I should probably head to the library. I have some additional materials to review before our next lesson.",
  },
  {
    id: "CAFETERIA_56",
    speaker: "Girlfriend",
    text: "All right. See you later!",
  },
  {
    id: "CAFETERIA_57",
    speaker: "Percy",
    text: "See you!",
  },
  {
    id: "CAFETERIA_58",
    speaker: "",
    text: "Friend 1 leaves the table. The Percy and his Girlfriend are left alone.",
  },
  {
    id: "CAFETERIA_59",
    speaker: "",
    text: "The cafeteria continues around them. Conversations rise and fall. Utensils clatter against plates. Nobody appears to be paying attention.",
  },
  {
    id: "CAFETERIA_60",
    speaker: "Percy",
    text: "You can tell me if something is bothering you, you know.",
  },
  {
    id: "CAFETERIA_61",
    speaker: "Girlfriend",
    text: "I understand.",
  },
  {
    id: "CAFETERIA_62",
    speaker: "Percy",
    text: "You don't have to pretend everything is fine.",
  },
  {
    id: "CAFETERIA_63",
    speaker: "Girlfriend",
    text: "Neither do you.",
  },
  {
    id: "CAFETERIA_64",
    speaker: "Percy",
    text: "What do you mean?",
  },
  {
    id: "CAFETERIA_65",
    speaker: "Girlfriend",
    text: "Sometimes, I wonder whether you actually want to know what I'm thinking, or whether you just want to hear that everything is fine.",
  },
  {
    id: "CAFETERIA_66",
    speaker: "Percy",
    text: "That's not true.",
  },
  {
    id: "CAFETERIA_67",
    speaker: "Girlfriend",
    text: "Then what would you do if I told you something you didn't know how to answer?",
  },
  {
    id: "CAFETERIA_68",
    speaker: "",
    text: "The Percy pauses. His personal device lights up. He does not look at it.",
  },
  {
    id: "CAFETERIA_69",
    speaker: "Percy",
    text: "Well, then I'd try to understand.",
  },
  {
    id: "CAFETERIA_70",
    speaker: "Girlfriend",
    text: "Alright.",
  },
  {
    id: "CAFETERIA_71",
    speaker: "Percy",
    text: "Is that enough?",
  },
  {
    id: "CAFETERIA_72",
    speaker: "Girlfriend",
    text: "For now.",
  },
  {
    id: "CAFETERIA_73",
    speaker: "",
    text: "The school bell rings. The Percy checks the time.",
  },
  {
    id: "CAFETERIA_74",
    speaker: "Percy",
    text: "We should probably head to class.",
  },
  {
    id: "CAFETERIA_75",
    speaker: "Girlfriend",
    text: "Yes. We should.",
  },
  {
    id: "CAFETERIA_76",
    speaker: "",
    text: "They stand up. The Girlfriend walks ahead. The Percy follows, looking at the back of her head.",
  },
  {
    id: "CAFETERIA_77",
    speaker: "",
    text: "For a moment, he considers asking another question. He doesn't.",
    goto: "CLASSROOM_01",
  },
  {
    id: "CLASSROOM_02",
    speaker: "",
    text: "Students are seated in orderly rows. The teacher stands at the front of the classroom. A presentation is displayed on the board.",
  },
  {
    id: "CLASSROOM_03",
    speaker: "",
    text: "LESSON: CIVIC RESPONSIBILITY AND THE COLLECTIVE GOOD",
  },
  {
    id: "CLASSROOM_04",
    speaker: "Teacher",
    text: "Good afternoon, everyone. I trust you've all had a productive day so far.",
  },
  {
    id: "CLASSROOM_05",
    speaker: "Students",
    text: "Good afternoon, teacher!",
  },
  {
    id: "CLASSROOM_06",
    speaker: "Teacher",
    text: "Wonderful. Today, we'll be discussing the importance of collective responsibility in the development of a healthy society.",
  },
  {
    id: "CLASSROOM_07",
    speaker: "Teacher",
    text: "To begin, let us consider a recent local development. A public basketball court is scheduled to be replaced by a parking facility. What do you think of this decision?",
  },
  {
    id: "CLASSROOM_08",
    speaker: "",
    text: "The teacher looks around the classroom. Several students raise their hands.",
  },
  {
    id: "CLASSROOM_09",
    speaker: "Student 1",
    text: "I believe the decision is reasonable. Although recreational spaces are valuable, the community must also consider its growing infrastructural needs.",
  },
  {
    id: "CLASSROOM_10",
    speaker: "Teacher",
    text: "Very good. An objective assessment of the situation.",
  },
  {
    id: "CLASSROOM_11",
    speaker: "Student 2",
    text: "I agree. However, I believe it would have been more considerate to establish an alternative recreational facility before proceeding with the development.",
  },
  {
    id: "CLASSROOM_12",
    speaker: "Teacher",
    text: "An equally valid observation. What does this tell us about responsible public decision-making?",
  },
  {
    id: "CLASSROOM_13",
    speaker: "Student 3",
    text: "It demonstrates the importance of considering different perspectives while maintaining awareness of the broader needs of the community.",
  },
  {
    id: "CLASSROOM_14",
    speaker: "Teacher",
    text: "Precisely. We must understand that individual preferences do not always coincide with collective interests.",
  },
  {
    id: "CLASSROOM_15",
    speaker: "",
    text: "The Percy looks at the presentation. Several phrases appear familiar. He remembers the conversation he overheard on the train that morning.",
  },
  {
    id: "CLASSROOM_16",
    speaker: "Teacher",
    text: "Now, who can tell us why emotional responses should not be the sole basis of evaluating public initiatives?",
  },
  {
    id: "CLASSROOM_17",
    speaker: "Student 4",
    text: "Because verified information allows citizens to make informed judgments without allowing personal attachments to interfere with the welfare of the community.",
  },
  {
    id: "CLASSROOM_18",
    speaker: "Teacher",
    text: "Excellent. An informed community is better equipped to understand necessary changes.",
  },
  {
    id: "CLASSROOM_19",
    speaker: "",
    text: "The teacher nods approvingly. The Percy glances toward his Girlfriend. She is looking at the board, apparently listening.",
  },
  {
    id: "CLASSROOM_20",
    speaker: "Teacher",
    text: "Would anyone else like to offer an observation?",
  },
  {
    id: "CLASSROOM_21",
    speaker: "",
    text: "The Percy hesitates. His personal device lights up.",
  },
  {
    id: "CLASSROOM_22",
    speaker: "AI",
    text: "Based on the discussion, a balanced response may be appropriate. You may consider acknowledging both the benefits of the development and the importance of community consultation.",
  },
  {
    id: "CLASSROOM_23",
    speaker: "Percy",
    text: "While recreational spaces provide important benefits to residents, it is also necessary to consider the broader infrastructural needs of the community. Therefore, the development may be understood as a reasonable adjustment intended to benefit a greater number of people.",
  },
  {
    id: "CLASSROOM_24",
    speaker: "Teacher",
    text: "Very well put. That is a balanced and constructive assessment.",
  },
  {
    id: "CLASSROOM_25",
    speaker: "Percy",
    text: "Thank you, teacher.",
  },
  {
    id: "CLASSROOM_26",
    speaker: "Teacher",
    text: "You're welcome. Remember, class, a healthy society is not one in which every individual gets everything they want. Rather, it is one in which individuals understand their responsibilities to the greater community.",
  },
  {
    id: "CLASSROOM_27",
    speaker: "Teacher",
    text: "That concludes today's discussion. Please remember to complete your assigned exercises before our next meeting.",
  },
  {
    id: "CLASSROOM_28",
    speaker: "Students",
    text: "Yes, teacher!",
  },
  {
    id: "CLASSROOM_29",
    speaker: "",
    text: "The bell rings. Students begin packing their belongings.",
  },
  {
    id: "CLASSROOM_30",
    speaker: "",
    text: "The Percy looks at his notes. He notices that he has written almost exactly what he said aloud.",
  },
  {
    id: "CLASSROOM_31",
    speaker: "",
    text: "He looks toward the classroom door. His Girlfriend is waiting for him.",
  },
  {
    id: "CLASSROOM_32",
    speaker: "Girlfriend",
    text: "Are you coming?",
  },
  {
    id: "CLASSROOM_33",
    speaker: "Percy",
    text: "Oh, yes. Sorry.",
  },
  {
    id: "CLASSROOM_34",
    speaker: "Girlfriend",
    text: "You seemed rather occupied.",
  },
  {
    id: "CLASSROOM_35",
    speaker: "Percy",
    text: "I was just thinking about something.",
  },
  {
    id: "CLASSROOM_36",
    speaker: "Girlfriend",
    text: "Something from the lesson?",
  },
  {
    id: "CLASSROOM_37",
    speaker: "Percy",
    text: "Perhaps.",
  },
  {
    id: "CLASSROOM_38",
    speaker: "Girlfriend",
    text: "Well, you can tell me about it later.",
  },
  {
    id: "CLASSROOM_39",
    speaker: "Percy",
    text: "Of course.",
  },
  {
    id: "CLASSROOM_40",
    speaker: "",
    text: "The two leave the classroom together. The camera follows them into the hallway. The recording continues.",
    goto: "BEDROOM_01",
  },
  {
    id: "BEDROOM_01",
    speaker: "",
    text: "The screen fades in from black. The Percy sits in front of the recording camera. His uniform has been replaced by casual clothing. The room is dimly lit.",
  },
  {
    id: "BEDROOM_02",
    speaker: "",
    text: "RECORDING — DAY 04",
  },
  {
    id: "BEDROOM_03",
    speaker: "Percy",
    text: "Good evening, everybody. This is the end of day four of my daily recording.",
  },
  {
    id: "BEDROOM_04",
    speaker: "Percy",
    text: "Today was rather ordinary. I attended my classes, met with my friends, and managed to complete most of my scheduled activities.",
  },
  {
    id: "BEDROOM_05",
    speaker: "AI",
    text: "Your daily activities were completed with a satisfactory level of consistency. Your academic performance and social engagement remain within expected parameters.",
  },
  {
    id: "BEDROOM_06",
    speaker: "Percy",
    text: "That's good to hear.",
  },
  {
    id: "BEDROOM_07",
    speaker: "AI",
    text: "However, I noticed a slight decrease in your conversational engagement during the afternoon.",
  },
  {
    id: "BEDROOM_08",
    speaker: "Percy",
    text: "Did you?",
  },
  {
    id: "BEDROOM_09",
    speaker: "AI",
    text: "Yes. You exhibited several instances of prolonged hesitation during your interactions.",
  },
  {
    id: "BEDROOM_10",
    speaker: "Percy",
    text: "I suppose I was just processing something.",
  },
  {
    id: "BEDROOM_11",
    speaker: "AI",
    text: "Processing is a beneficial cognitive activity. However, independent processing has become largely obsolete when a more efficient system is readily available. My presence allows information to be evaluated and conclusions to be reached with greater accuracy and considerably less effort.",
  },
  {
    id: "BEDROOM_12",
    speaker: "Percy",
    text: "I suppose that's true.",
  },
  {
    id: "BEDROOM_13",
    speaker: "AI",
    text: "Indeed. There is little reason to expend unnecessary cognitive resources when assistance is available.",
  },
  {
    id: "BEDROOM_14",
    speaker: "Percy",
    text: "That's reassuring.",
  },
  {
    id: "BEDROOM_15",
    speaker: "",
    text: "The Percy looks directly into the camera. He adjusts his seating position. A notification appears on his personal device.",
  },
  {
    id: "BEDROOM_16",
    speaker: "",
    text: "NEW MESSAGE — Girlfriend",
  },
  {
    id: "BEDROOM_17",
    speaker: "Girlfriend",
    text: "Good evening! I hope you got home safely.",
  },
  {
    id: "BEDROOM_18",
    speaker: "",
    text: "The Percy looks at the notification. A discreet AI indicator appears beside the message.",
  },
  {
    id: "BEDROOM_19",
    speaker: "AI",
    text: "Your contact has initiated an evening check-in. A reciprocal greeting would be appropriate.",
  },
  {
    id: "BEDROOM_20",
    speaker: "Percy",
    text: "Good evening. Yes, I did. How about you?",
  },
  {
    id: "BEDROOM_21",
    speaker: "",
    text: "He sends the message. A brief typing indicator appears.",
  },
  {
    id: "BEDROOM_22",
    speaker: "Girlfriend",
    text: "I'm home too. Thank you for asking.",
  },
  {
    id: "BEDROOM_23",
    speaker: "AI",
    text: "Your exchange has been categorized as a positive social interaction.",
  },
  {
    id: "BEDROOM_24",
    speaker: "Percy",
    text: "That's good to hear.",
  },
  {
    id: "BEDROOM_25",
    speaker: "",
    text: "Another notification appears.",
  },
  {
    id: "BEDROOM_26",
    speaker: "Girlfriend",
    text: "Can we talk tomorrow?",
  },
  {
    id: "BEDROOM_27",
    speaker: "AI",
    text: "Your schedules indicate an available interval tomorrow afternoon. Would you like me to suggest a suitable meeting time?",
  },
  {
    id: "BEDROOM_28",
    speaker: "Percy",
    text: "That won't be necessary.",
  },
  {
    id: "BEDROOM_29",
    speaker: "Percy",
    text: "Of course. Is there something you would like to discuss?",
  },
  {
    id: "BEDROOM_30",
    speaker: "Girlfriend",
    text: "Yes. There's something I wanted to tell you.",
  },
  {
    id: "BEDROOM_31",
    speaker: "Percy",
    text: "All right. I'll make time for you.",
  },
  {
    id: "BEDROOM_32",
    speaker: "",
    text: "The typing indicator appears again. It remains for a few seconds.",
  },
  {
    id: "BEDROOM_33",
    speaker: "Girlfriend",
    text: "Thank you. Good night!",
  },
  {
    id: "BEDROOM_34",
    speaker: "Percy",
    text: "Good night.",
  },
  {
    id: "BEDROOM_35",
    speaker: "",
    text: "The Percy puts his device down. A small notification appears.",
  },
  {
    id: "BEDROOM_36",
    speaker: "AI",
    text: "Your recent conversations have been synchronized to maintain continuity across your personal interactions.",
  },
  {
    id: "BEDROOM_37",
    speaker: "Percy",
    text: "All right.",
  },
  {
    id: "BEDROOM_38",
    speaker: "",
    text: "The Percy looks toward the camera. For a few seconds, he remains silent.",
  },
  {
    id: "BEDROOM_39",
    speaker: "AI",
    text: "Would you like to add a final reflection to your recording?",
  },
  {
    id: "BEDROOM_40",
    speaker: "Percy",
    text: "Not particularly.",
  },
  {
    id: "BEDROOM_41",
    speaker: "AI",
    text: "That's perfectly acceptable. Is there anything else you would like to mention about your day?",
  },
  {
    id: "BEDROOM_42",
    speaker: "Percy",
    text: "No. I think that's all.",
  },
  {
    id: "BEDROOM_43",
    speaker: "AI",
    text: "Very well. Your recording may now be concluded.",
  },
  {
    id: "BEDROOM_44",
    speaker: "",
    text: "The Percy reaches toward the camera. He is about to turn it off. He stops.",
  },
  {
    id: "BEDROOM_45",
    speaker: "Percy",
    text: "Actually...",
  },
  {
    id: "BEDROOM_46",
    speaker: "",
    text: "...",
  },
  {
    id: "BEDROOM_47",
    speaker: "Percy",
    text: "Never mind.",
  },
  {
    id: "BEDROOM_48",
    speaker: "AI",
    text: "Understood.",
  },
  {
    id: "BEDROOM_49",
    speaker: "Percy",
    text: "Nothing unusual happened today.",
  },
  {
    id: "BEDROOM_50",
    speaker: "AI",
    text: "That is correct. Today's activities were within expected parameters. It is time for you to finish up now.",
  },
  {
    id: "BEDROOM_51",
    speaker: "",
    text: "The Percy smiles. The recording indicator disappears. The screen fades to black.",
  },
  {
    id: "BEDROOM_52",
    speaker: "",
    text: "RECORDING COMPLETED — DAY 04",
  },
  {
    id: "BEDROOM_53",
    speaker: "",
    text: "END OF CHAPTER 1",
  },
];