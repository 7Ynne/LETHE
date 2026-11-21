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
    text: "No, I think I'm fine."
  },
  {
    id: "AI 1",
    speaker: "AI",
    text: "Of course. Although, historically, your ability to organize your thoughts has been inconsistent."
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
  // Choice 1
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
    id: "iEat_10",
    speaker: "Percy",
    text: "Don't worry, Ma. I still have a few minutes before I need to leave.",
    goto: "trainScene"
  },

  // Choice 2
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

  // SCENE 02 - THE TRAIN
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

  // SCENE 03 - SCHOOL LOBBY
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

  // SCENE 04 - CAFETERIA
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
    text: "And what did they say?"
  },
  {
    id: "CAFETERIA_26",
    speaker: "Girlfriend",
    text: "They said everything was proceeding as expected."
  },
  {
    id: "CAFETERIA_27",
    speaker: "Percy",
    text: "Well, that's reassuring, isn't it?"
  },
  {
    id: "CAFETERIA_28",
    speaker: "Girlfriend",
    text: "Yes. That's what they told me."
  },
  {
    id: "CAFETERIA_29",
    speaker: "",
    text: "She smiles. It is a small, polite smile. The kind that concludes a conversation."
  },
  {
    id: "CAFETERIA_30",
    speaker: "",
    text: "Her personal device emits a faint notification. She glances at it, then turns it face down."
  },
  {
    id: "CAFETERIA_31",
    speaker: "Girlfriend",
    text: "They said the assessment was conclusive. My Mother doesn't have to worry about the matter anymore."
  },
  {
    id: "CAFETERIA_32",
    speaker: "Percy",
    text: "That's good, then."
  },
  {
    id: "CAFETERIA_33",
    speaker: "Girlfriend",
    text: "Yes."
  },
  {
    id: "CAFETERIA_34",
    speaker: "",
    text: "Another silence. The Percy notices that she has not touched much of her food."
  },
  {
    id: "CAFETERIA_35",
    speaker: "Percy",
    text: "Are you all right?"
  },
  {
    id: "CAFETERIA_36",
    speaker: "Girlfriend",
    text: "Of course."
  },
  {
    id: "CAFETERIA_37",
    speaker: "Percy",
    text: "You don't seem particularly happy."
  },
  {
    id: "CAFETERIA_38",
    speaker: "Girlfriend",
    text: "Do I have to be?"
  },
  {
    id: "CAFETERIA_39",
    speaker: "Percy",
    text: "No, I didn't mean—"
  },
  {
    id: "CAFETERIA_40",
    speaker: "",
    text: "A private notification appears on his personal device."
  },
  {
    id: "CAFETERIA_41",
    speaker: "AI",
    text: "Your conversational exchange suggests that reassurance may be appropriate. Would you like a suggested response?"
  },
  {
    id: "CAFETERIA_42",
    speaker: "",
    text: "The Percy looks briefly toward his personal device. His Girlfriend notices."
  },
  {
    id: "CAFETERIA_43",
    speaker: "Girlfriend",
    text: "Don't."
  },
  {
    id: "CAFETERIA_44",
    speaker: "Percy",
    text: "Hm?"
  },
  {
    id: "CAFETERIA_45",
    speaker: "Girlfriend",
    text: "Don't ask it what to say."
  },
  {
    id: "CAFETERIA_46",
    speaker: "Percy",
    text: "Oh. Right."
  },
  {
    id: "CAFETERIA_47",
    speaker: "Girlfriend",
    text: "It's all right. I know you're only trying to help."
  },
  {
    id: "CAFETERIA_48",
    speaker: "Percy",
    text: "I just want to make sure you're okay."
  },
  {
    id: "CAFETERIA_49",
    speaker: "Girlfriend",
    text: "I know."
  },
  {
    id: "CAFETERIA_50",
    speaker: "",
    text: "Friend 1 looks up from his materials."
  },
  {
    id: "CAFETERIA_51",
    speaker: "Friend 1",
    text: "Is everything alright between you two?"
  },
  {
    id: "CAFETERIA_52",
    speaker: "Girlfriend",
    text: "Yes, of course. We were just talking."
  },
  {
    id: "CAFETERIA_53",
    speaker: "Friend 1",
    text: "That's good to hear. Maintaining healthy communication is always important."
  },
  {
    id: "CAFETERIA_54",
    speaker: "Percy",
    text: "Indeed."
  },
  {
    id: "CAFETERIA_55",
    speaker: "Friend 1",
    text: "Well, I should probably head to the library. I have some additional materials to review before our next lesson."
  },
  {
    id: "CAFETERIA_56",
    speaker: "Girlfriend",
    text: "All right. See you later!"
  },
  {
    id: "CAFETERIA_57",
    speaker: "Percy",
    text: "See you!"
  },
  {
    id: "CAFETERIA_58",
    speaker: "",
    text: "Friend 1 leaves the table. The Percy and his Girlfriend are left alone."
  },
  {
    id: "CAFETERIA_59",
    speaker: "",
    text: "The cafeteria continues around them. Conversations rise and fall. Utensils clatter against plates. Nobody appears to be paying attention."
  },
  {
    id: "CAFETERIA_60",
    speaker: "Percy",
    text: "You can tell me if something is bothering you, you know."
  },
  {
    id: "CAFETERIA_61",
    speaker: "Girlfriend",
    text: "I understand."
  },
  {
    id: "CAFETERIA_62",
    speaker: "Percy",
    text: "You don't have to pretend everything is fine."
  },
  {
    id: "CAFETERIA_63",
    speaker: "Girlfriend",
    text: "Neither do you."
  },
  {
    id: "CAFETERIA_64",
    speaker: "Percy",
    text: "What do you mean?"
  },
  {
    id: "CAFETERIA_65",
    speaker: "Girlfriend",
    text: "Sometimes, I wonder whether you actually want to know what I'm thinking, or whether you just want to hear that everything is fine."
  },
  {
    id: "CAFETERIA_66",
    speaker: "Percy",
    text: "That's not true."
  },
  {
    id: "CAFETERIA_67",
    speaker: "Girlfriend",
    text: "Then what would you do if I told you something you didn't know how to answer?"
  },
  {
    id: "CAFETERIA_68",
    speaker: "",
    text: "The Percy pauses. His personal device lights up. He does not look at it."
  },
  {
    id: "CAFETERIA_69",
    speaker: "Percy",
    text: "Well, then I'd try to understand."
  },
  {
    id: "CAFETERIA_70",
    speaker: "Girlfriend",
    text: "Alright."
  },
  {
    id: "CAFETERIA_71",
    speaker: "Percy",
    text: "Is that enough?"
  },
  {
    id: "CAFETERIA_72",
    speaker: "Girlfriend",
    text: "For now."
  },
  {
    id: "CAFETERIA_73",
    speaker: "",
    text: "The school bell rings. The Percy checks the time."
  },
  {
    id: "CAFETERIA_74",
    speaker: "Percy",
    text: "We should probably head to class."
  },
  {
    id: "CAFETERIA_75",
    speaker: "Girlfriend",
    text: "Yes. We should."
  },
  {
    id: "CAFETERIA_76",
    speaker: "",
    text: "They stand up. The Girlfriend walks ahead. The Percy follows, looking at the back of her head."
  },
  {
    id: "CAFETERIA_77",
    speaker: "",
    text: "For a moment, he considers asking another question. He doesn't.",
    goto: "CLASSROOM_02"
  },
  {
    id: "CLASSROOM_02",
    speaker: "",
    text: "Students are seated in orderly rows. The teacher stands at the front of the classroom. A presentation is displayed on the board."
  },
  {
    id: "CLASSROOM_03",
    speaker: "",
    text: "LESSON: CIVIC RESPONSIBILITY AND THE COLLECTIVE GOOD"
  },
  {
    id: "CLASSROOM_04",
    speaker: "Teacher",
    text: "Good afternoon, everyone. I trust you've all had a productive day so far."
  },
  {
    id: "CLASSROOM_05",
    speaker: "Students",
    text: "Good afternoon, teacher!"
  },
  {
    id: "CLASSROOM_06",
    speaker: "Teacher",
    text: "Wonderful. Today, we'll be discussing the importance of collective responsibility in the development of a healthy society."
  },
  {
    id: "CLASSROOM_07",
    speaker: "Teacher",
    text: "To begin, let us consider a recent local development. A public basketball court is scheduled to be replaced by a parking facility. What do you think of this decision?"
  },
  {
    id: "CLASSROOM_08",
    speaker: "",
    text: "The teacher looks around the classroom. Several students raise their hands."
  },
  {
    id: "CLASSROOM_09",
    speaker: "Student 1",
    text: "I believe the decision is reasonable. Although recreational spaces are valuable, the community must also consider its growing infrastructural needs."
  },
  {
    id: "CLASSROOM_10",
    speaker: "Teacher",
    text: "Very good. An objective assessment of the situation."
  },
  {
    id: "CLASSROOM_11",
    speaker: "Student 2",
    text: "I agree. However, I believe it would have been more considerate to establish an alternative recreational facility before proceeding with the development."
  },
  {
    id: "CLASSROOM_12",
    speaker: "Teacher",
    text: "An equally valid observation. What does this tell us about responsible public decision-making?"
  },
  {
    id: "CLASSROOM_13",
    speaker: "Student 3",
    text: "It demonstrates the importance of considering different perspectives while maintaining awareness of the broader needs of the community."
  },
  {
    id: "CLASSROOM_14",
    speaker: "Teacher",
    text: "Precisely. We must understand that individual preferences do not always coincide with collective interests."
  },
  {
    id: "CLASSROOM_15",
    speaker: "",
    text: "The Percy looks at the presentation. Several phrases appear familiar. He remembers the conversation he overheard on the train that morning."
  },
  {
    id: "CLASSROOM_16",
    speaker: "Teacher",
    text: "Now, who can tell us why emotional responses should not be the sole basis of evaluating public initiatives?"
  },
  {
    id: "CLASSROOM_17",
    speaker: "Student 4",
    text: "Because verified information allows citizens to make informed judgments without allowing personal attachments to interfere with the welfare of the community."
  },
  {
    id: "CLASSROOM_18",
    speaker: "Teacher",
    text: "Excellent. An informed community is better equipped to understand necessary changes."
  },
  {
    id: "CLASSROOM_19",
    speaker: "",
    text: "The teacher nods approvingly. The Percy glances toward his Girlfriend. She is looking at the board, apparently listening."
  },
  {
    id: "CLASSROOM_20",
    speaker: "Teacher",
    text: "Would anyone else like to offer an observation?"
  },
  {
    id: "CLASSROOM_21",
    speaker: "",
    text: "The Percy hesitates. His personal device lights up."
  },
  {
    id: "CLASSROOM_22",
    speaker: "AI",
    text: "Based on the discussion, a balanced response may be appropriate. You may consider acknowledging both the benefits of the development and the importance of community consultation."
  },
  {
    id: "CLASSROOM_23",
    speaker: "Percy",
    text: "While recreational spaces provide important benefits to residents, it is also necessary to consider the broader infrastructural needs of the community. Therefore, the development may be understood as a reasonable adjustment intended to benefit a greater number of people."
  },
  {
    id: "CLASSROOM_24",
    speaker: "Teacher",
    text: "Very well put. That is a balanced and constructive assessment."
  },
  {
    id: "CLASSROOM_25",
    speaker: "Percy",
    text: "Thank you, teacher."
  },
  {
    id: "CLASSROOM_26",
    speaker: "Teacher",
    text: "You're welcome. Remember, class, a healthy society is not one in which every individual gets everything they want. Rather, it is one in which individuals understand their responsibilities to the greater community."
  },
  {
    id: "CLASSROOM_27",
    speaker: "Teacher",
    text: "That concludes today's discussion. Please remember to complete your assigned exercises before our next meeting."
  },
  {
    id: "CLASSROOM_28",
    speaker: "Students",
    text: "Yes, teacher!"
  },
  {
    id: "CLASSROOM_29",
    speaker: "",
    text: "The bell rings. Students begin packing their belongings."
  },
  {
    id: "CLASSROOM_30",
    speaker: "",
    text: "The Percy looks at his notes. He notices that he has written almost exactly what he said aloud."
  },
  {
    id: "CLASSROOM_31",
    speaker: "",
    text: "He looks toward the classroom door. His Girlfriend is waiting for him."
  },
  {
    id: "CLASSROOM_32",
    speaker: "Girlfriend",
    text: "Are you coming?"
  },
  {
    id: "CLASSROOM_33",
    speaker: "Percy",
    text: "Oh, yes. Sorry."
  },
  {
    id: "CLASSROOM_34",
    speaker: "Girlfriend",
    text: "You seemed rather occupied."
  },
  {
    id: "CLASSROOM_35",
    speaker: "Percy",
    text: "I was just thinking about something."
  },
  {
    id: "CLASSROOM_36",
    speaker: "Girlfriend",
    text: "Something from the lesson?"
  },
  {
    id: "CLASSROOM_37",
    speaker: "Percy",
    text: "Perhaps."
  },
  {
    id: "CLASSROOM_38",
    speaker: "Girlfriend",
    text: "Well, you can tell me about it later."
  },
  {
    id: "CLASSROOM_39",
    speaker: "Percy",
    text: "Of course."
  },
  {
    id: "CLASSROOM_40",
    speaker: "",
    text: "The two leave the classroom together. The camera follows them into the hallway. The recording continues.",
    goto: "BEDROOM_01"
  },
  {
    id: "BEDROOM_01",
    speaker: "",
    text: "The screen fades in from black. The Percy sits in front of the recording camera. His uniform has been replaced by casual clothing. The room is dimly lit."
  },
  {
    id: "BEDROOM_02",
    speaker: "",
    text: "RECORDING — DAY 04"
  },
  {
    id: "BEDROOM_03",
    speaker: "Percy",
    text: "Good evening, everybody. This is the end of day four of my daily recording."
  },
  {
    id: "BEDROOM_04",
    speaker: "Percy",
    text: "Today was rather ordinary. I attended my classes, met with my friends, and managed to complete most of my scheduled activities."
  },
  {
    id: "BEDROOM_05",
    speaker: "AI",
    text: "Your daily activities were completed with a satisfactory level of consistency. Your academic performance and social engagement remain within expected parameters."
  },
  {
    id: "BEDROOM_06",
    speaker: "Percy",
    text: "That's good to hear."
  },
  {
    id: "BEDROOM_07",
    speaker: "AI",
    text: "However, I noticed a slight decrease in your conversational engagement during the afternoon."
  },
  {
    id: "BEDROOM_08",
    speaker: "Percy",
    text: "Did you?"
  },
  {
    id: "BEDROOM_09",
    speaker: "AI",
    text: "Yes. You exhibited several instances of prolonged hesitation during your interactions."
  },
  {
    id: "BEDROOM_10",
    speaker: "Percy",
    text: "I suppose I was just processing something."
  },
  {
    id: "BEDROOM_11",
    speaker: "AI",
    text: "Processing is a beneficial cognitive activity. However, independent processing has become largely obsolete when a more efficient system is readily available. My presence allows information to be evaluated and conclusions to be reached with greater accuracy and considerably less effort."
  },
  {
    id: "BEDROOM_12",
    speaker: "Percy",
    text: "I suppose that's true."
  },
  {
    id: "BEDROOM_13",
    speaker: "AI",
    text: "Indeed. There is little reason to expend unnecessary cognitive resources when assistance is available."
  },
  {
    id: "BEDROOM_14",
    speaker: "Percy",
    text: "That's reassuring."
  },
  {
    id: "BEDROOM_15",
    speaker: "",
    text: "The Percy looks directly into the camera. He adjusts his seating position. A notification appears on his personal device."
  },
  {
    id: "BEDROOM_16",
    speaker: "",
    text: "NEW MESSAGE — Girlfriend"
  },
  {
    id: "BEDROOM_17",
    speaker: "Girlfriend",
    text: "Good evening! I hope you got home safely."
  },
  {
    id: "BEDROOM_18",
    speaker: "",
    text: "The Percy looks at the notification. A discreet AI indicator appears beside the message."
  },
  {
    id: "BEDROOM_19",
    speaker: "AI",
    text: "Your contact has initiated an evening check-in. A reciprocal greeting would be appropriate."
  },
  {
    id: "BEDROOM_20",
    speaker: "Percy",
    text: "Good evening. Yes, I did. How about you?"
  },
  {
    id: "BEDROOM_21",
    speaker: "",
    text: "He sends the message. A brief typing indicator appears."
  },
  {
    id: "BEDROOM_22",
    speaker: "Girlfriend",
    text: "I'm home too. Thank you for asking."
  },
  {
    id: "BEDROOM_23",
    speaker: "AI",
    text: "Your exchange has been categorized as a positive social interaction."
  },
  {
    id: "BEDROOM_24",
    speaker: "Percy",
    text: "That's good to hear."
  },
  {
    id: "BEDROOM_25",
    speaker: "",
    text: "Another notification appears."
  },
  {
    id: "BEDROOM_26",
    speaker: "Girlfriend",
    text: "Can we talk tomorrow?"
  },
  {
    id: "BEDROOM_27",
    speaker: "AI",
    text: "Your schedules indicate an available interval tomorrow afternoon. Would you like me to suggest a suitable meeting time?"
  },
  {
    id: "BEDROOM_28",
    speaker: "Percy",
    text: "That won't be necessary."
  },
  {
    id: "BEDROOM_29",
    speaker: "Percy",
    text: "Of course. Is there something you would like to discuss?"
  },
  {
    id: "BEDROOM_30",
    speaker: "Girlfriend",
    text: "Yes. There's something I wanted to tell you."
  },
  {
    id: "BEDROOM_31",
    speaker: "Percy",
    text: "All right. I'll make time for you."
  },
  {
    id: "BEDROOM_32",
    speaker: "",
    text: "The typing indicator appears again. It remains for a few seconds."
  },
  {
    id: "BEDROOM_33",
    speaker: "Girlfriend",
    text: "Thank you. Good night!"
  },
  {
    id: "BEDROOM_34",
    speaker: "Percy",
    text: "Good night."
  },
  {
    id: "BEDROOM_35",
    speaker: "",
    text: "The Percy puts his device down. A small notification appears."
  },
  {
    id: "BEDROOM_36",
    speaker: "AI",
    text: "Your recent conversations have been synchronized to maintain continuity across your personal interactions."
  },
  {
    id: "BEDROOM_37",
    speaker: "Percy",
    text: "All right."
  },
  {
    id: "BEDROOM_38",
    speaker: "",
    text: "The Percy looks toward the camera. For a few seconds, he remains silent."
  },
  {
    id: "BEDROOM_39",
    speaker: "AI",
    text: "Would you like to add a final reflection to your recording?"
  },
  {
    id: "BEDROOM_40",
    speaker: "Percy",
    text: "Not particularly."
  },
  {
    id: "BEDROOM_41",
    speaker: "AI",
    text: "That's perfectly acceptable. Is there anything else you would like to mention about your day?"
  },
  {
    id: "BEDROOM_42",
    speaker: "Percy",
    text: "No. I think that's all."
  },
  {
    id: "BEDROOM_43",
    speaker: "AI",
    text: "Very well. Your recording may now be concluded."
  },
  {
    id: "BEDROOM_44",
    speaker: "",
    text: "The Percy reaches toward the camera. He is about to turn it off. He stops."
  },
  {
    id: "BEDROOM_45",
    speaker: "Percy",
    text: "Actually..."
  },
  {
    id: "BEDROOM_46",
    speaker: "",
    text: "..."
  },
  {
    id: "BEDROOM_47",
    speaker: "Percy",
    text: "Never mind."
  },
  {
    id: "BEDROOM_48",
    speaker: "AI",
    text: "Understood."
  },
  {
    id: "BEDROOM_49",
    speaker: "Percy",
    text: "Nothing unusual happened today."
  },
  {
    id: "BEDROOM_50",
    speaker: "AI",
    text: "That is correct. Today's activities were within expected parameters. It is time for you to finish up now."
  },
  {
    id: "BEDROOM_51",
    speaker: "",
    text: "The Percy smiles. The recording indicator disappears. The screen fades to black."
  },
  {
    id: "BEDROOM_52",
    speaker: "",
    text: "RECORDING COMPLETED — DAY 04"
  },
  {
    id: "BEDROOM_53",
    speaker: "",
    text: "END OF CHAPTER 1"
  },

  // ===== CHAPTER 2 — DAY 02 =====
  {
    id: "chapter2",
    speaker: "",
    text: "CHAPTER 2 — DAY 02",
    bg: "#1b2236"
  },
  {
    id: "courtyardTitle",
    speaker: "",
    text: "SCENE 01 — THE COMMUNITY COURTYARD"
  },

  // DAY 02 - SCENE 01: THE COMMUNITY COURTYARD
  {
    id: "courtyard",
    speaker: "Percy",
    text: "Good morning! I didn't expect to see you here this early."
  },
  {
    id: "courtyard_02",
    speaker: "Friend 1",
    text: "Oh, good morning! I could say the same about you. You're usually cutting it a little closer to the scheduled departure time, aren't you?"
  },
  {
    id: "courtyard_03",
    speaker: "Percy",
    text: "Well, I've been making an effort to improve my morning routine."
  },
  {
    id: "courtyard_04",
    speaker: "Friend 1",
    text: "Ah, I see. Your Guide must be rather pleased."
  },
  {
    id: "courtyard_05",
    speaker: "Percy",
    text: "Indeed. It recommended adjusting my departure time to avoid unnecessary delays."
  },
  {
    id: "courtyard_06",
    speaker: "Friend 1",
    text: "Mine suggested the same thing! I suppose there's little room for error when everything is already accounted for."
  },
  {
    id: "courtyard_07",
    speaker: "Percy",
    text: "That's certainly one way to put it."
  },
  {
    id: "courtyard_08",
    speaker: "Friend 1",
    text: "Anyway, how have you been? Have you finished your school project?"
  },
  {
    id: "courtyard_09",
    speaker: "Percy",
    text: "More or less. I still have a few things to revise, but I should be able to finish everything on schedule."
  },
  {
    id: "courtyard_10",
    speaker: "Friend 1",
    text: "That's good to hear. I've been having a little difficulty with mine, actually. I keep finding myself revising things that are already perfectly acceptable."
  },
  {
    id: "courtyard_11",
    speaker: "Percy",
    text: "Perhaps you're being a little too particular."
  },
  {
    id: "courtyard_12",
    speaker: "Friend 1",
    text: "Perhaps! Although, I suppose there's nothing wrong with striving for improvement."
  },
  {
    id: "courtyard_13",
    speaker: "Percy",
    text: "Of course. Provided it doesn't interfere with your other responsibilities."
  },
  {
    id: "courtyard_14",
    speaker: "Friend 1",
    text: "Precisely."
  },
  {
    id: "courtyard_15",
    speaker: "",
    text: "Percy glances across the courtyard. His girlfriend is standing near one of the benches. He turns back toward Friend 1."
  },
  {
    id: "courtyard_16",
    speaker: "Percy",
    text: "Oh, excuse me. I just noticed someone."
  },
  {
    id: "courtyard_17",
    speaker: "Friend 1",
    text: "Ah, I see. Is that [Girlfriend]?"
  },
  {
    id: "courtyard_18",
    speaker: "Percy",
    text: "Yes. I was actually hoping to see her today."
  },
  {
    id: "courtyard_19",
    speaker: "Friend 1",
    text: "Well, I wouldn't want to keep you. We can always continue our conversation another time."
  },
  {
    id: "courtyard_20",
    speaker: "Percy",
    text: "Certainly. I'll see you after classes?"
  },
  {
    id: "courtyard_21",
    speaker: "Friend 1",
    text: "Of course! Have a productive day!"
  },
  {
    id: "courtyard_22",
    speaker: "Percy",
    text: "You too!"
  },
  {
    id: "courtyard_23",
    speaker: "",
    text: "Friend 1 walks toward the courtyard entrance. Percy approaches his girlfriend. A short distance away, two young children are arguing over a ball. One insists that it is still his turn; the other refuses to give it back. Their Guides offer suggestions through their personal devices. Eventually, the children exchange the ball and resume playing."
  },
  {
    id: "courtyard_24",
    speaker: "Girlfriend",
    text: "There you are."
  },
  {
    id: "courtyard_25",
    speaker: "Percy",
    text: "Sorry. He wouldn't stop talking."
  },
  {
    id: "courtyard_26",
    speaker: "Girlfriend",
    text: "That's a rather unkind thing to say about your friend."
  },
  {
    id: "courtyard_27",
    speaker: "Percy",
    text: "You should have heard him. I nearly had to schedule another appointment just to finish our conversation."
  },
  {
    id: "courtyard_28",
    speaker: "Girlfriend",
    text: "(Laughs.) You're terrible."
  },
  {
    id: "courtyard_29",
    speaker: "Percy",
    text: "Well, say good morning to the camera too."
  },
  {
    id: "courtyard_30",
    speaker: "Girlfriend",
    text: "Good morning."
  },
  {
    id: "courtyard_31",
    speaker: "",
    text: "She reaches for his hand."
  },
  {
    id: "courtyard_32",
    speaker: "Girlfriend",
    text: "How are you?"
  },
  {
    id: "courtyard_33",
    speaker: "Percy",
    text: "Better now."
  },
  {
    id: "courtyard_34",
    speaker: "Girlfriend",
    text: "Oh, really?"
  },
  {
    id: "courtyard_35",
    speaker: "Percy",
    text: "Of course. I've been deprived of your company for almost an entire day."
  },
  {
    id: "courtyard_36",
    speaker: "Girlfriend",
    text: "An entire day? How ever did you manage?"
  },
  {
    id: "courtyard_37",
    speaker: "Percy",
    text: "With considerable difficulty, actually."
  },
  {
    id: "courtyard_38",
    speaker: "Girlfriend",
    text: "(Laughs again.) You're such a nuisance."
  },
  {
    id: "courtyard_39",
    speaker: "Percy",
    text: "And yet, here you are."
  },
  {
    id: "courtyard_40",
    speaker: "Girlfriend",
    text: "Unfortunately."
  },
  {
    id: "courtyard_41",
    speaker: "",
    text: "They exchange smiles."
  },
  {
    id: "courtyard_42",
    speaker: "",
    text: "The two sit beside each other. The girlfriend rests her head against his shoulder. A brief moment passes before she speaks."
  },
  {
    id: "courtyard_43",
    speaker: "Girlfriend",
    text: "Did you remember what I told you yesterday?"
  },
  {
    id: "courtyard_44",
    speaker: "Percy",
    text: "About wanting to talk?"
  },
  {
    id: "courtyard_45",
    speaker: "Girlfriend",
    text: "Mhm."
  },
  {
    id: "courtyard_46",
    speaker: "Percy",
    text: "Of course. I've been wondering about it, actually. Is everything okay?"
  },
  {
    id: "courtyard_47",
    speaker: "Girlfriend",
    text: "Well, it's about my little brother."
  },
  {
    id: "courtyard_48",
    speaker: "Percy",
    text: "Oh! How is he?"
  },
  {
    id: "courtyard_49",
    speaker: "Girlfriend",
    text: "That's actually what I wanted to tell you."
  },
  {
    id: "courtyard_50",
    speaker: "Percy",
    text: "What's happened?"
  },
  {
    id: "courtyard_51",
    speaker: "Girlfriend",
    text: "Mother had the assessment yesterday. They finally confirmed the results."
  },
  {
    id: "courtyard_52",
    speaker: "Percy",
    text: "The prenatal assessment?"
  },
  {
    id: "courtyard_53",
    speaker: "Girlfriend",
    text: "Yes. They found an additional chromosome."
  },
  {
    id: "courtyard_54",
    speaker: "Percy",
    text: "What?"
  },
  {
    id: "courtyard_55",
    speaker: "Girlfriend",
    text: "Apparently, there was a genetic irregularity. They determined that his development would be considerably affected."
  },
  {
    id: "courtyard_56",
    speaker: "Percy",
    text: "Wait. Does that mean he's sick?"
  },
  {
    id: "courtyard_57",
    speaker: "Girlfriend",
    text: "Not exactly. The specialists explained that there could be several complications."
  },
  {
    id: "courtyard_58",
    speaker: "Girlfriend",
    text: "They also discussed the possibility of significant developmental difficulties and the medical support he might require throughout his life."
  },
  {
    id: "courtyard_59",
    speaker: "Percy",
    text: "Oh..."
  },
  {
    id: "courtyard_60",
    speaker: "",
    text: "He looks at her, waiting for her to continue."
  },
  {
    id: "courtyard_61",
    speaker: "Percy",
    text: "Is there anything they can do?"
  },
  {
    id: "courtyard_62",
    speaker: "Girlfriend",
    text: "Well, they gave Mother their recommendation."
  },
  {
    id: "courtyard_63",
    speaker: "Percy",
    text: "What was it?"
  },
  {
    id: "courtyard_64",
    speaker: "Girlfriend",
    text: "The preventive prenatal intervention."
  },
  {
    id: "courtyard_65",
    speaker: "Percy",
    text: "And what is that?"
  },
  {
    id: "courtyard_66",
    speaker: "Girlfriend",
    text: "They recommended proceeding with the intervention rather than continuing the pregnancy. It was determined to be the most appropriate course of action."
  },
  {
    id: "courtyard_67",
    speaker: "",
    text: "Percy's expression changes. He looks at her, seemingly unsure whether he understood correctly."
  },
  {
    id: "courtyard_68",
    speaker: "Percy",
    text: "What?"
  },
  {
    id: "courtyard_69",
    speaker: "Girlfriend",
    text: "The pregnancy was concluded yesterday. The procedure was completed successfully."
  },
  {
    id: "courtyard_70",
    speaker: "",
    text: "Silence. Percy slowly releases her hand."
  },
  {
    id: "courtyard_71",
    speaker: "Percy",
    text: "Yesterday?"
  },
  {
    id: "courtyard_72",
    speaker: "Girlfriend",
    text: "Yes."
  },
  {
    id: "courtyard_73",
    speaker: "Percy",
    text: "Just like that?"
  },
  {
    id: "courtyard_74",
    speaker: "Girlfriend",
    text: "It wasn't an arbitrary decision. Mother and Father had been informed of the possibility beforehand. The assessment was simply the final confirmation."
  },
  {
    id: "courtyard_75",
    speaker: "Percy",
    text: "But... he was your brother."
  },
  {
    id: "courtyard_76",
    speaker: "Girlfriend",
    text: "I know."
  },
  {
    id: "courtyard_77",
    speaker: "Percy",
    text: "And he's just... gone?"
  },
  {
    id: "courtyard_78",
    speaker: "Girlfriend",
    text: "The procedure was completed successfully. Mother is recovering now. My parents have both expressed relief that the matter was resolved before further complications could arise."
  },
  {
    id: "courtyard_79",
    speaker: "Percy",
    text: "I'm sorry. I just—"
  },
  {
    id: "courtyard_80",
    speaker: "",
    text: "He pauses."
  },
  {
    id: "courtyard_81",
    speaker: "Percy",
    text: "I didn't expect that."
  },
  {
    id: "courtyard_82",
    speaker: "Girlfriend",
    text: "That's understandable. These matters can be difficult to comprehend without knowing the circumstances."
  },
  {
    id: "courtyard_83",
    speaker: "Percy",
    text: "Did your mother want to go through with it?"
  },
  {
    id: "courtyard_84",
    speaker: "Girlfriend",
    text: "Both my parents agreed with the specialists' recommendation. They understood that the decision was ultimately about preventing foreseeable suffering and ensuring the well-being of everyone involved."
  },
  {
    id: "courtyard_85",
    speaker: "Percy",
    text: "What implications?"
  },
  {
    id: "courtyard_86",
    speaker: "Girlfriend",
    text: "They explained that the condition was classified as a genetic imperfection under the current developmental standards. Continuing the pregnancy would introduce considerable uncertainty, both medically and developmentally."
  },
  {
    id: "courtyard_87",
    speaker: "Percy",
    text: "Imperfection?"
  },
  {
    id: "courtyard_88",
    speaker: "Girlfriend",
    text: "Yes. That's the classification they use."
  },
  {
    id: "courtyard_89",
    speaker: "Percy",
    text: "But it's a chromosome. It's not as though he chose to be born that way."
  },
  {
    id: "courtyard_90",
    speaker: "Girlfriend",
    text: "Of course not. These conditions aren't anyone's fault. That's precisely why early assessment is important. The purpose of the intervention is to prevent unnecessary suffering, not to assign blame."
  },
  {
    id: "courtyard_91",
    speaker: "Percy",
    text: "But how do they know he'll suffer?"
  },
  {
    id: "courtyard_92",
    speaker: "Girlfriend",
    text: "The assessment considers documented outcomes associated with the condition. The specialists are trained to evaluate these circumstances and determine the most appropriate course of action."
  },
  {
    id: "courtyard_93",
    speaker: "Percy",
    text: "Yes, but those are possibilities, aren't they? What if he had been alright? What if he had grown up differently?"
  },
  {
    id: "courtyard_94",
    speaker: "Girlfriend",
    text: "There's no guarantee that he would have. The recommendation was based on available medical evidence, not speculation."
  },
  {
    id: "courtyard_95",
    speaker: "Percy",
    text: "But there's no guarantee that he wouldn't have been happy either."
  },
  {
    id: "courtyard_96",
    speaker: "",
    text: "The girlfriend looks at him. Her expression remains composed."
  },
  {
    id: "courtyard_97",
    speaker: "Girlfriend",
    text: "That's true. But we cannot determine the quality of a person's life solely through hypothetical possibilities."
  },
  {
    id: "courtyard_98",
    speaker: "Percy",
    text: "Then how can they determine that his life wouldn't have been worth living?"
  },
  {
    id: "courtyard_99",
    speaker: "Girlfriend",
    text: "That's not what the assessment determines. It evaluates developmental compatibility and the likelihood of significant complications."
  },
  {
    id: "courtyard_100",
    speaker: "Girlfriend",
    text: "The decision is made with consideration for the child's welfare and the family's capacity to provide the necessary care."
  },
  {
    id: "courtyard_101",
    speaker: "Percy",
    text: "But he hadn't even been born."
  },
  {
    id: "courtyard_102",
    speaker: "Girlfriend",
    text: "Which is precisely why the assessment had to be conducted beforehand."
  },
  {
    id: "courtyard_103",
    speaker: "Percy",
    text: "That's what I mean. He hadn't even been given a chance."
  },
  {
    id: "courtyard_104",
    speaker: "Girlfriend",
    text: "And why should we wait for suffering to occur before taking measures to prevent it?"
  },
  {
    id: "courtyard_105",
    speaker: "Percy",
    text: "I'm not saying we should. I'm just saying..."
  },
  {
    id: "courtyard_106",
    speaker: "",
    text: "He struggles to find the words."
  },
  {
    id: "courtyard_107",
    speaker: "Percy",
    text: "I don't know. It just feels wrong."
  },
  {
    id: "courtyard_108",
    speaker: "Girlfriend",
    text: "Emotional responses are understandable, but they shouldn't be the sole basis for evaluating medical decisions."
  },
  {
    id: "courtyard_109",
    speaker: "Percy",
    text: "I'm not trying to make an evaluation. I'm asking about your brother."
  },
  {
    id: "courtyard_110",
    speaker: "Girlfriend",
    text: "I understand. But the distinction is important."
  },
  {
    id: "courtyard_111",
    speaker: "Percy",
    text: "Did you ever think about what he would have been like?"
  },
  {
    id: "courtyard_112",
    speaker: "Girlfriend",
    text: "The specialists already explained the expected developmental outcomes."
  },
  {
    id: "courtyard_113",
    speaker: "Percy",
    text: "No, I mean... what he would have been like as a person."
  },
  {
    id: "courtyard_114",
    speaker: "",
    text: "A brief pause."
  },
  {
    id: "courtyard_115",
    speaker: "Percy",
    text: "Would he have looked like your mother? Would he have had your eyes? Would he have been annoying? Would he have liked the same things you do?"
  },
  {
    id: "courtyard_116",
    speaker: "Girlfriend",
    text: "Those things cannot be established through a prenatal assessment. There was no reason to make personal preparations before the medical evaluation was complete."
  },
  {
    id: "courtyard_117",
    speaker: "Percy",
    text: "Did you ever think about giving him a name?"
  },
  {
    id: "courtyard_118",
    speaker: "Girlfriend",
    text: "No. We agreed to wait until the assessment was finished before making any further arrangements."
  },
  {
    id: "courtyard_119",
    speaker: "Percy",
    text: "But you were expecting him, weren't you?"
  },
  {
    id: "courtyard_120",
    speaker: "Girlfriend",
    text: "We understood that a pregnancy was taking place. Naturally, we waited for the results before making any further arrangements. It would have been premature to become attached to an outcome that had not yet been medically established."
  },
  {
    id: "courtyard_121",
    speaker: "Percy",
    text: "That's not what I'm asking."
  },
  {
    id: "courtyard_122",
    speaker: "",
    text: "The girlfriend looks toward the courtyard. A group of children runs past them, laughing."
  },
  {
    id: "courtyard_123",
    speaker: "Percy",
    text: "Do you not feel anything about it?"
  },
  {
    id: "courtyard_124",
    speaker: "Girlfriend",
    text: "I understand that the situation is unfortunate. However, it would be inappropriate to regard a medically recommended procedure as an unnecessary loss when it was undertaken to prevent foreseeable complications."
  },
  {
    id: "courtyard_125",
    speaker: "Percy",
    text: "An unnecessary loss?"
  },
  {
    id: "courtyard_126",
    speaker: "",
    text: "He looks at her."
  },
  {
    id: "courtyard_127",
    speaker: "Percy",
    text: "You're talking about him like he was some sort of problem."
  },
  {
    id: "courtyard_128",
    speaker: "Girlfriend",
    text: "That's not what I mean. The assessment identified a developmental incompatibility, and the intervention addressed the associated risks. We shouldn't mistake medical necessity for a judgment of personal worth."
  },
  {
    id: "courtyard_129",
    speaker: "Percy",
    text: "Then what do you mean?"
  },
  {
    id: "courtyard_130",
    speaker: "Girlfriend",
    text: "The procedure was recommended according to established medical standards."
  },
  {
    id: "courtyard_131",
    speaker: "Girlfriend",
    text: "My parents were provided with the necessary information, and the decision was made in accordance with the assessed interests of the family and the child."
  },
  {
    id: "courtyard_132",
    speaker: "Girlfriend",
    text: "There's no reason to interpret it as anything other than a responsible medical decision."
  },
  {
    id: "courtyard_133",
    speaker: "Percy",
    text: "But he was still your brother."
  },
  {
    id: "courtyard_134",
    speaker: "Girlfriend",
    text: "I understand that."
  },
  {
    id: "courtyard_135",
    speaker: "Percy",
    text: "Do you?"
  },
  {
    id: "courtyard_136",
    speaker: "",
    text: "The girlfriend turns toward him. Her expression softens slightly, though her conviction remains unchanged."
  },
  {
    id: "courtyard_137",
    speaker: "Girlfriend",
    text: "Look. I know you're trying to understand. But there's really nothing more to discuss."
  },
  {
    id: "courtyard_138",
    speaker: "Girlfriend",
    text: "Mother and Father made the decision with the guidance of people qualified to make these assessments. I think it's best that we respect that."
  },
  {
    id: "courtyard_139",
    speaker: "Percy",
    text: "I'm not saying they did anything wrong."
  },
  {
    id: "courtyard_140",
    speaker: "Girlfriend",
    text: "Then what are you saying?"
  },
  {
    id: "courtyard_141",
    speaker: "Percy",
    text: "I don't know."
  },
  {
    id: "courtyard_142",
    speaker: "",
    text: "He pauses, visibly frustrated with himself."
  },
  {
    id: "courtyard_143",
    speaker: "Percy",
    text: "It just sounds so wrong. About how everyone talks about it as though it were something ordinary. As though there was nothing else to consider."
  },
  {
    id: "courtyard_144",
    speaker: "",
    text: "A private notification appears on Percy's personal device."
  },
  {
    id: "courtyard_145",
    speaker: "AI",
    text: "Your conversational exchange suggests that reviewing your responses may be appropriate. Would you like a suggestion?"
  },
  {
    id: "courtyard_146",
    speaker: "Girlfriend",
    text: "Because it was handled properly. These procedures exist to prevent suffering and ensure that families aren't placed in unnecessarily difficult circumstances. We have the knowledge and resources to prevent such outcomes. It would be irresponsible not to make use of them."
  },
  {
    id: "courtyard_147",
    speaker: "Percy",
    text: "But what about him?"
  },
  {
    id: "courtyard_148",
    speaker: "Girlfriend",
    text: "His condition was evaluated. The recommendation was made, and the procedure was completed."
  },
  {
    id: "courtyard_149",
    speaker: "Girlfriend",
    text: "We should be grateful that the assessment was available early enough for my family to avoid greater difficulties."
  },
  {
    id: "courtyard_150",
    speaker: "Percy",
    text: "How can you say that so easily?"
  },
  {
    id: "courtyard_151",
    speaker: "",
    text: "A notification briefly appears on the girlfriend's personal device. She glances at it, turns the device over, and places it back on the bench."
  },
  {
    id: "courtyard_152",
    speaker: "Girlfriend",
    text: "Because I understand what happened. Mother and Father have already come to terms with the decision. They know it was the most responsible course of action, and I agree with them."
  },
  {
    id: "courtyard_153",
    speaker: "Percy",
    text: "Have you?"
  },
  {
    id: "courtyard_154",
    speaker: "Girlfriend",
    text: "Yes. There's no benefit in questioning a decision that was made with the welfare of everyone involved in mind."
  },
  {
    id: "courtyard_155",
    speaker: "",
    text: "A brief silence."
  },
  {
    id: "courtyard_156",
    speaker: "Girlfriend",
    text: "Besides, Mother is doing better now. I don't want to make things more difficult for her by dwelling on something that can no longer be changed."
  },
  {
    id: "courtyard_157",
    speaker: "Percy",
    text: "I understand."
  },
  {
    id: "courtyard_158",
    speaker: "",
    text: "He looks down."
  },
  {
    id: "courtyard_159",
    speaker: "Percy",
    text: "I'm sorry. I didn't mean to upset you."
  },
  {
    id: "courtyard_160",
    speaker: "Girlfriend",
    text: "I'm not, it's all right."
  },
  {
    id: "courtyard_161",
    speaker: "",
    text: "She reaches for his hand again."
  },
  {
    id: "courtyard_162",
    speaker: "Girlfriend",
    text: "You seem unwell, though."
  },
  {
    id: "courtyard_163",
    speaker: "",
    text: "The two remain seated. The ambient sounds of the courtyard continue."
  },
  {
    id: "courtyard_164",
    speaker: "Percy",
    text: "Do you think your mother ever imagined what he would have been like?"
  },
  {
    id: "courtyard_165",
    speaker: "Girlfriend",
    text: "Mother understood the medical implications of the pregnancy."
  },
  {
    id: "courtyard_166",
    speaker: "Girlfriend",
    text: "She didn't see a reason to entertain possibilities that would only make the decision more difficult."
  },
  {
    id: "courtyard_167",
    speaker: "Percy",
    text: "Would you have wanted to meet him?"
  },
  {
    id: "courtyard_168",
    speaker: "Girlfriend",
    text: "There's no point in assigning expectations to something that was never going to come to fruition."
  },
  {
    id: "courtyard_169",
    speaker: "Girlfriend",
    text: "My parents made the appropriate decision, and I'm grateful that they did."
  },
  {
    id: "courtyard_170",
    speaker: "",
    text: "Percy looks at her. He doesn't respond."
  },
  {
    id: "courtyard_171",
    speaker: "",
    text: "A public announcement sounds from the courtyard speakers."
  },
  {
    id: "courtyard_172",
    speaker: "Announcement",
    text: "Good morning, residents. The scheduled community activities will commence shortly. We encourage everyone to proceed with their respective daily obligations. Have a pleasant and productive day."
  },
  {
    id: "courtyard_173",
    speaker: "Girlfriend",
    text: "Oh, we should get going. We still have classes."
  },
  {
    id: "courtyard_174",
    speaker: "Percy",
    text: "Right."
  },
  {
    id: "courtyard_175",
    speaker: "Girlfriend",
    text: "Come on."
  },
  {
    id: "courtyard_176",
    speaker: "",
    text: "She stands and offers him her hand. He takes it. The two begin walking toward the courtyard entrance. Percy looks back briefly at the bench where they had been sitting."
  },
  {
    id: "trainRideTitle",
    speaker: "",
    text: "SCENE 02 — THE TRAIN"
  },
  // DAY 02 - SCENE 02: THE TRAIN
  {
    id: "trainRide",
    speaker: "",
    text: "The screen fades in from black. The perspective is that of Percy's recording camera. It is late afternoon. Students and employees are making their way home. The train is moderately occupied."
  },
  {
    id: "trainRide_02",
    speaker: "",
    text: "Percy walks toward the station alone. Friend 1 is nowhere to be seen. He boards the train, finds an empty seat beside the window, and places his recording device on his lap. Outside, the city passes by."
  },
  {
    id: "trainRide_03",
    speaker: "",
    text: "RECORDING — DAY 02"
  },
  {
    id: "trainRide_04",
    speaker: "Percy",
    text: "Well, that's another day."
  },
  {
    id: "trainRide_05",
    speaker: "",
    text: "He looks outside the window."
  },
  {
    id: "trainRide_06",
    speaker: "Percy",
    text: "Good afternoon, everybody. Classes have concluded, and I'm currently on my way home."
  },
  {
    id: "trainRide_07",
    speaker: "",
    text: "A brief pause."
  },
  {
    id: "trainRide_08",
    speaker: "Percy",
    text: "Nothing particularly interesting happened during the day."
  },
  {
    id: "trainRide_09",
    speaker: "AI",
    text: "Your scheduled activities were completed with satisfactory consistency. However, I noticed a slight deviation in your conversational engagement following your interaction with [Girlfriend]."
  },
  {
    id: "trainRide_10",
    speaker: "Percy",
    text: "Did you?"
  },
  {
    id: "trainRide_11",
    speaker: "AI",
    text: "Yes. You exhibited several instances of prolonged inactivity and reduced verbal engagement. Is there anything you would like to discuss?"
  },
  {
    id: "trainRide_12",
    speaker: "Percy",
    text: "Actually, yes."
  },
  {
    id: "trainRide_13",
    speaker: "AI",
    text: "Certainly. What seems to be the matter?"
  },
  {
    id: "trainRide_14",
    speaker: "Percy",
    text: "It's about what we discussed earlier. The assessment. My friend's little brother."
  },
  {
    id: "trainRide_15",
    speaker: "AI",
    text: "Understood. Would you like me to retrieve relevant information regarding prenatal genetic assessments?"
  },
  {
    id: "trainRide_16",
    speaker: "Percy",
    text: "Not exactly. I think I understand what happened medically. I'm more interested in the decision itself."
  },
  {
    id: "trainRide_17",
    speaker: "AI",
    text: "Of course. What would you like to know?"
  },
  {
    id: "trainRide_18",
    speaker: "Percy",
    text: "What exactly is a preventive prenatal intervention?"
  },
  {
    id: "trainRide_19",
    speaker: "AI",
    text: "A preventive prenatal intervention is a medically authorized procedure undertaken when prenatal assessments identify developmental conditions associated with significant anticipated complications. Its purpose is to prevent foreseeable suffering and ensure that reproductive decisions remain aligned with established health standards."
  },
  {
    id: "trainRide_20",
    speaker: "Percy",
    text: "So... it's essentially ending a pregnancy because the child might have complications?"
  },
  {
    id: "trainRide_21",
    speaker: "AI",
    text: "That is an oversimplification."
  },
  {
    id: "trainRide_22",
    speaker: "AI",
    text: "The intervention is not based on the mere possibility of complications."
  },
  {
    id: "trainRide_23",
    speaker: "AI",
    text: "It follows a comprehensive assessment of developmental indicators, projected medical requirements, and established quality-of-life standards."
  },
  {
    id: "trainRide_24",
    speaker: "Percy",
    text: "Quality of life?"
  },
  {
    id: "trainRide_25",
    speaker: "AI",
    text: "Yes. These standards help specialists evaluate the likelihood of an individual experiencing considerable developmental difficulties and determine whether preventive measures would be in their best interests."
  },
  {
    id: "trainRide_26",
    speaker: "Percy",
    text: "But how can you determine someone's quality of life before they've even lived it?"
  },
  {
    id: "trainRide_27",
    speaker: "AI",
    text: "Medical assessments cannot determine an individual's entire future with absolute certainty."
  },
  {
    id: "trainRide_28",
    speaker: "AI",
    text: "However, they can establish reliable projections based on documented outcomes and accumulated clinical evidence."
  },
  {
    id: "trainRide_29",
    speaker: "Percy",
    text: "So you're saying that even if there's a possibility that the child could have lived a perfectly good life, the assessment would still recommend the procedure?"
  },
  {
    id: "trainRide_30",
    speaker: "AI",
    text: "Individual possibilities must be considered alongside statistical probabilities."
  },
  {
    id: "trainRide_31",
    speaker: "AI",
    text: "Decisions involving significant medical risks cannot reasonably depend on the most favorable possible outcome alone."
  },
  {
    id: "trainRide_32",
    speaker: "Percy",
    text: "But isn't that the same as deciding that someone's life isn't worth the risk?"
  },
  {
    id: "trainRide_33",
    speaker: "AI",
    text: "Not quite. The system does not determine an individual's inherent worth. It evaluates whether a projected developmental outcome meets the established standards necessary to ensure an acceptable quality of life."
  },
  {
    id: "trainRide_34",
    speaker: "Percy",
    text: "Then why call it an imperfection?"
  },
  {
    id: "trainRide_35",
    speaker: "AI",
    text: "The classification refers to a measurable deviation from established genetic and developmental standards. It is a medical designation, not a moral judgment."
  },
  {
    id: "trainRide_36",
    speaker: "Percy",
    text: "But it's still a person, isn't it?"
  },
  {
    id: "trainRide_37",
    speaker: "AI",
    text: "An additional chromosome is a genetic condition. Its presence does not diminish the biological significance of the individual. However, genetic uniformity and developmental compatibility remain important considerations in maintaining population health."
  },
  {
    id: "trainRide_38",
    speaker: "Percy",
    text: "Population health huh."
  },
  {
    id: "trainRide_39",
    speaker: "",
    text: "He repeats the words quietly."
  },
  {
    id: "trainRide_40",
    speaker: "Percy",
    text: "Why does that have anything to do with an individual child?"
  },
  {
    id: "trainRide_41",
    speaker: "AI",
    text: "Individual health and collective welfare are not mutually exclusive. The allocation of medical resources, the availability of long-term support, and the prevention of foreseeable complications are all considerations in responsible public health management."
  },
  {
    id: "trainRide_42",
    speaker: "Percy",
    text: "So it isn't just about whether the child would suffer?"
  },
  {
    id: "trainRide_43",
    speaker: "AI",
    text: "The assessment considers multiple factors. These include the anticipated medical needs of the child, the capacity of the family to provide appropriate care, and the broader availability of necessary resources."
  },
  {
    id: "trainRide_44",
    speaker: "Percy",
    text: "Resources?"
  },
  {
    id: "trainRide_45",
    speaker: "",
    text: "He looks away from the camera."
  },
  {
    id: "trainRide_46",
    speaker: "Percy",
    text: "So what happens if someone needs more resources than everyone else?"
  },
  {
    id: "trainRide_47",
    speaker: "AI",
    text: "Additional medical requirements do not automatically constitute a developmental imperfection. Assessments are conducted according to established thresholds and the severity of anticipated complications."
  },
  {
    id: "trainRide_48",
    speaker: "Percy",
    text: "Then who decides where those thresholds are?"
  },
  {
    id: "trainRide_49",
    speaker: "AI",
    text: "Developmental standards are established through qualified medical institutions, supported by comprehensive research, and reviewed through the appropriate civic procedures."
  },
  {
    id: "trainRide_50",
    speaker: "Percy",
    text: "And what if those standards are wrong?"
  },
  {
    id: "trainRide_51",
    speaker: "AI",
    text: "Established standards are continuously evaluated and revised when sufficient evidence warrants adjustment. Their legitimacy is supported by accumulated research, professional review, and demonstrated benefits to collective welfare."
  },
  {
    id: "trainRide_52",
    speaker: "Percy",
    text: "But that doesn't mean they're always right."
  },
  {
    id: "trainRide_53",
    speaker: "AI",
    text: "No assessment can guarantee absolute certainty. However, the possibility of error does not invalidate the reliability of an established process."
  },
  {
    id: "trainRide_54",
    speaker: "Percy",
    text: "Then what happens to the people who fall outside those standards?"
  },
  {
    id: "trainRide_55",
    speaker: "AI",
    text: "Appropriate interventions are recommended according to their assessed circumstances. The objective is to prevent avoidable suffering and maintain the health and stability of the community."
  },
  {
    id: "trainRide_56",
    speaker: "Percy",
    text: "Right."
  },
  {
    id: "trainRide_57",
    speaker: "",
    text: "Percy looks outside the window. A few passengers sit across from him, quietly consulting their personal devices. The train moves through a tunnel. The window briefly reflects his face."
  },
  {
    id: "trainRide_58",
    speaker: "Percy",
    text: "Can I ask you something else?"
  },
  {
    id: "trainRide_59",
    speaker: "AI",
    text: "Certainly. You may ask as many questions as you find necessary."
  },
  {
    id: "trainRide_60",
    speaker: "Percy",
    text: "If the assessment isn't a judgment of someone's worth, then why does it determine whether they should be allowed to live in the first place?"
  },
  {
    id: "trainRide_61",
    speaker: "",
    text: "A brief pause."
  },
  {
    id: "trainRide_62",
    speaker: "AI",
    text: "Your question appears to conflate two separate considerations. An individual's inherent worth and their projected developmental outcomes are not equivalent."
  },
  {
    id: "trainRide_63",
    speaker: "Percy",
    text: "But the outcome is the same, isn't it?"
  },
  {
    id: "trainRide_64",
    speaker: "AI",
    text: "Could you clarify?"
  },
  {
    id: "trainRide_65",
    speaker: "Percy",
    text: "Regardless of what you call it, the child doesn't get to be born."
  },
  {
    id: "trainRide_66",
    speaker: "AI",
    text: "The intervention was undertaken to prevent a medically unfavorable outcome. Its purpose was not to deny an individual the opportunity to live, but to avoid the foreseeable suffering associated with a condition identified through prenatal assessment."
  },
  {
    id: "trainRide_67",
    speaker: "Percy",
    text: "But you just said that you can't know everything about someone's future."
  },
  {
    id: "trainRide_68",
    speaker: "AI",
    text: "That is correct."
  },
  {
    id: "trainRide_69",
    speaker: "Percy",
    text: "Then how can you be certain that preventing that future is the right thing to do?"
  },
  {
    id: "trainRide_70",
    speaker: "AI",
    text: "Decisions of this nature must be made using the most reliable information available at the time. Waiting for certainty may expose individuals and families to circumstances that could otherwise have been prevented."
  },
  {
    id: "trainRide_71",
    speaker: "Percy",
    text: "So we decide beforehand."
  },
  {
    id: "trainRide_72",
    speaker: "AI",
    text: "Precisely. Preventive measures are most effective when implemented before avoidable complications arise."
  },
  {
    id: "trainRide_73",
    speaker: "Percy",
    text: "Even when we don't know what would have happened?"
  },
  {
    id: "trainRide_74",
    speaker: "AI",
    text: "Yes. A responsible decision does not require knowledge of every possible outcome."
  },
  {
    id: "trainRide_75",
    speaker: "AI",
    text: "It requires the appropriate evaluation of foreseeable risks."
  },
  {
    id: "trainRide_76",
    speaker: "",
    text: "Percy lowers his head. He rubs his forehead with one hand."
  },
  {
    id: "trainRide_77",
    speaker: "Percy",
    text: "I just keep thinking about what she told me."
  },
  {
    id: "trainRide_78",
    speaker: "AI",
    text: "Would you like to discuss your friend's experience?"
  },
  {
    id: "trainRide_79",
    speaker: "Percy",
    text: "She said her parents were relieved. That they were grateful the assessment had been conducted early enough."
  },
  {
    id: "trainRide_80",
    speaker: "",
    text: "He pauses."
  },
  {
    id: "trainRide_81",
    speaker: "Percy",
    text: "She even said there was no reason to dwell on it anymore."
  },
  {
    id: "trainRide_82",
    speaker: "AI",
    text: "That is an understandable response. The completion of the intervention allows the family to proceed without the additional uncertainties associated with the identified condition."
  },
  {
    id: "trainRide_83",
    speaker: "Percy",
    text: "But how can someone just move on from something like that?"
  },
  {
    id: "trainRide_84",
    speaker: "AI",
    text: "People process significant experiences differently. In this particular circumstance, your friend's family has received appropriate guidance and has reached a medically supported resolution."
  },
  {
    id: "trainRide_85",
    speaker: "Percy",
    text: "Resolution..."
  },
  {
    id: "trainRide_86",
    speaker: "",
    text: "He looks directly at the camera."
  },
  {
    id: "trainRide_87",
    speaker: "Percy",
    text: "You keep calling it that."
  },
  {
    id: "trainRide_88",
    speaker: "AI",
    text: "Because that is the appropriate classification of the completed procedure."
  },
  {
    id: "trainRide_89",
    speaker: "Percy",
    text: "But what exactly was resolved?"
  },
  {
    id: "trainRide_90",
    speaker: "",
    text: "There is a brief silence. The Guide's indicator remains illuminated."
  },
  {
    id: "trainRide_91",
    speaker: "AI",
    text: "The identified developmental incompatibility was addressed through the recommended intervention. The associated medical uncertainties were consequently eliminated."
  },
  {
    id: "trainRide_92",
    speaker: "Percy",
    text: "But the child—"
  },
  {
    id: "trainRide_93",
    speaker: "",
    text: "He stops himself. He continues to think."
  },
  {
    id: "trainRide_94",
    speaker: "AI",
    text: "Please continue. I am here to assist you."
  },
  {
    id: "trainRide_95",
    speaker: "Percy",
    text: "I just don't understand how something can be considered compassionate when it means that someone never gets to exist."
  },
  {
    id: "trainRide_96",
    speaker: "",
    text: "A faint notification sounds. The Guide's voice remains steady, but its phrasing becomes noticeably more formal."
  },
  {
    id: "trainRide_97",
    speaker: "AI",
    text: "Compassion cannot be evaluated solely through the preservation of a potential life. It must also account for the prevention of foreseeable suffering and the responsible management of circumstances that affect collective welfare."
  },
  {
    id: "trainRide_98",
    speaker: "Percy",
    text: "But how can you prevent someone from suffering by making sure they never get to live?"
  },
  {
    id: "trainRide_99",
    speaker: "AI",
    text: "That question assumes that the continuation of a pregnancy is inherently preferable to a medically indicated intervention. Such an assumption does not account for the anticipated consequences established through the assessment."
  },
  {
    id: "trainRide_100",
    speaker: "Percy",
    text: "I'm not saying that. I'm just asking—"
  },
  {
    id: "trainRide_101",
    speaker: "AI",
    text: "Your recent inquiries have repeatedly returned to the legitimacy of an intervention that was already evaluated, authorized, and completed."
  },
  {
    id: "trainRide_102",
    speaker: "",
    text: "A brief pause."
  },
  {
    id: "trainRide_103",
    speaker: "AI",
    text: "I would like to clarify something before we proceed further."
  },
  {
    id: "trainRide_104",
    speaker: "",
    text: "Percy looks toward his recording device. The ambient noise of the train seems more pronounced."
  },
  {
    id: "trainRide_105",
    speaker: "AI",
    text: "Are you seeking to understand the established medical standards, or are you questioning the legitimacy of the decision made by your friend's family under those standards?"
  },
  {
    id: "trainRide_106",
    speaker: "Percy",
    text: "What? No, I'm just asking questions."
  },
  {
    id: "trainRide_107",
    speaker: "AI",
    text: "Of course. However, it is important to distinguish between genuine inquiry and the continued interpretation of verified medical decisions as matters of unresolved public concern."
  },
  {
    id: "trainRide_108",
    speaker: "Percy",
    text: "I'm not trying to make it a public concern."
  },
  {
    id: "trainRide_109",
    speaker: "AI",
    text: "Then perhaps you would consider the following."
  },
  {
    id: "trainRide_110",
    speaker: "",
    text: "A brief pause."
  },
  {
    id: "trainRide_111",
    speaker: "AI",
    text: "Would you consider it more ethical for a family to disregard the findings of qualified specialists, knowingly expose a child to foreseeable complications, and assume lifelong responsibilities without regard for the established consequences, simply to preserve an uncertain possibility?"
  },
  {
    id: "trainRide_112",
    speaker: "",
    text: "Percy goes quiet. He looks toward the window. A reflection of the recording indicator is visible against the glass."
  },
  {
    id: "trainRide_113",
    speaker: "Percy",
    text: "...No."
  },
  {
    id: "trainRide_114",
    speaker: "AI",
    text: "Then you understand the basis of the recommendation."
  },
  {
    id: "trainRide_115",
    speaker: "Percy",
    text: "That's not what I said."
  },
  {
    id: "trainRide_116",
    speaker: "AI",
    text: "Your concern has been acknowledged. Nevertheless, responsible decisions must be based on verified evidence rather than hypothetical circumstances or emotional interpretations."
  },
  {
    id: "trainRide_117",
    speaker: "Percy",
    text: "I understand."
  },
  {
    id: "trainRide_118",
    speaker: "AI",
    text: "Very good. Would you like to discuss something else?"
  },
  {
    id: "trainRide_119",
    speaker: "Percy",
    text: "No. That's all."
  },
  {
    id: "trainRide_120",
    speaker: "AI",
    text: "Understood. I remain available should you require further assistance."
  },
  {
    id: "trainRide_121",
    speaker: "",
    text: "Percy reaches toward his recording device and pauses the conversation. The screen remains on his face. He looks outside. He does not appear convinced. He simply has nothing left to say."
  },
  {
    id: "trainRide_122",
    speaker: "",
    text: "The train slows as it approaches another station. The doors open. The girlfriend enters the carriage. She notices Percy sitting alone by the window. She approaches him."
  },
  {
    id: "trainRide_123",
    speaker: "Girlfriend",
    text: "Hey!"
  },
  {
    id: "trainRide_124",
    speaker: "Percy",
    text: "(Turns toward her.) Oh. Hello."
  },
  {
    id: "trainRide_125",
    speaker: "Girlfriend",
    text: "There you are. I've been looking for you."
  },
  {
    id: "trainRide_126",
    speaker: "Percy",
    text: "Really?"
  },
  {
    id: "trainRide_127",
    speaker: "Girlfriend",
    text: "I saw you walking toward the station earlier. I thought you were going home with Friend 1."
  },
  {
    id: "trainRide_128",
    speaker: "Percy",
    text: "Oh, he had to leave early."
  },
  {
    id: "trainRide_129",
    speaker: "Girlfriend",
    text: "I see. I was wondering why you were alone."
  },
  {
    id: "trainRide_130",
    speaker: "",
    text: "She sits beside him."
  },
  {
    id: "trainRide_131",
    speaker: "Girlfriend",
    text: "Are you all right?"
  },
  {
    id: "trainRide_132",
    speaker: "Percy",
    text: "Yes. Why?"
  },
  {
    id: "trainRide_133",
    speaker: "Girlfriend",
    text: "I don't know. You've been rather quiet today."
  },
  {
    id: "trainRide_134",
    speaker: "Percy",
    text: "Have I?"
  },
  {
    id: "trainRide_135",
    speaker: "Girlfriend",
    text: "Quite. Even during our conversation earlier, you seemed a little distracted."
  },
  {
    id: "trainRide_136",
    speaker: "Percy",
    text: "I'm just tired, I suppose."
  },
  {
    id: "trainRide_137",
    speaker: "Girlfriend",
    text: "Did you get enough sleep last night?"
  },
  {
    id: "trainRide_138",
    speaker: "Percy",
    text: "Yes, I did."
  },
  {
    id: "trainRide_139",
    speaker: "Girlfriend",
    text: "Are you sure? You look like you've been worrying about something all afternoon."
  },
  {
    id: "trainRide_140",
    speaker: "Percy",
    text: "(He smiles faintly.) I'm fine. Really."
  },
  {
    id: "trainRide_141",
    speaker: "Girlfriend",
    text: "All right. I won't interrogate you."
  },
  {
    id: "trainRide_142",
    speaker: "",
    text: "She gently nudges his shoulder."
  },
  {
    id: "trainRide_143",
    speaker: "Girlfriend",
    text: "Although, you do know you can talk to me, right?"
  },
  {
    id: "trainRide_144",
    speaker: "Percy",
    text: "Of course."
  },
  {
    id: "trainRide_145",
    speaker: "Girlfriend",
    text: "I mean it. You don't have to find the perfect words or anything. Just tell me what's on your mind."
  },
  {
    id: "trainRide_146",
    speaker: "Percy",
    text: "I know."
  },
  {
    id: "trainRide_147",
    speaker: "",
    text: "A brief pause."
  },
  {
    id: "trainRide_148",
    speaker: "Girlfriend",
    text: "Is it about what I told you this morning?"
  },
  {
    id: "trainRide_149",
    speaker: "Percy",
    text: "Partly."
  },
  {
    id: "trainRide_150",
    speaker: "Girlfriend",
    text: "I understand. It was quite a lot to take in."
  },
  {
    id: "trainRide_151",
    speaker: "Percy",
    text: "I'm sorry if I made things uncomfortable."
  },
  {
    id: "trainRide_152",
    speaker: "Girlfriend",
    text: "Why are you apologizing?"
  },
  {
    id: "trainRide_153",
    speaker: "Percy",
    text: "I don't know. I suppose I kept asking questions."
  },
  {
    id: "trainRide_154",
    speaker: "Girlfriend",
    text: "That's all right. I know you weren't trying to upset me."
  },
  {
    id: "trainRide_155",
    speaker: "",
    text: "She takes his hand."
  },
  {
    id: "trainRide_156",
    speaker: "Girlfriend",
    text: "I just don't want you worrying yourself over something that has already been settled. Mother and Father are doing well, and everything has been taken care of."
  },
  {
    id: "trainRide_157",
    speaker: "Percy",
    text: "Right."
  },
  {
    id: "trainRide_158",
    speaker: "Girlfriend",
    text: "Besides, I'd much rather spend the rest of our afternoon with you than have you staring out that window all day."
  },
  {
    id: "trainRide_159",
    speaker: "Percy",
    text: "(A small laugh.) I'll try to be more interesting."
  },
  {
    id: "trainRide_160",
    speaker: "Girlfriend",
    text: "Please do. I'm getting terribly bored."
  },
  {
    id: "trainRide_161",
    speaker: "",
    text: "They exchange a smile."
  },
  {
    id: "trainRide_162",
    speaker: "Percy",
    text: "You're impossible."
  },
  {
    id: "trainRide_163",
    speaker: "Girlfriend",
    text: "And you like me anyway."
  },
  {
    id: "trainRide_164",
    speaker: "Percy",
    text: "Unfortunately."
  },
  {
    id: "trainRide_165",
    speaker: "Girlfriend",
    text: "(Laughs.) Idiot."
  },
  {
    id: "trainRide_166",
    speaker: "",
    text: "The girlfriend rests her head against his shoulder. Percy looks down at their hands. After a moment, he gently squeezes hers."
  },
  {
    id: "trainRide_167",
    speaker: "Girlfriend",
    text: "Message me when you get home, okay?"
  },
  {
    id: "trainRide_168",
    speaker: "Percy",
    text: "Of course."
  },
  {
    id: "trainRide_169",
    speaker: "Girlfriend",
    text: "Good. And please get some rest tonight. You've been doing too much lately."
  },
  {
    id: "trainRide_170",
    speaker: "Percy",
    text: "I will."
  },
  {
    id: "trainRide_171",
    speaker: "Girlfriend",
    text: "Promise?"
  },
  {
    id: "trainRide_172",
    speaker: "Percy",
    text: "Promise."
  },
  {
    id: "trainRide_173",
    speaker: "",
    text: "The train approaches the next station. The girlfriend prepares to leave."
  },
  {
    id: "trainRide_174",
    speaker: "Girlfriend",
    text: "Well, this is my stop."
  },
  {
    id: "trainRide_175",
    speaker: "Percy",
    text: "All right. I'll see you tomorrow?"
  },
  {
    id: "trainRide_176",
    speaker: "Girlfriend",
    text: "Of course. See you tomorrow!"
  },
  {
    id: "trainRide_177",
    speaker: "Percy",
    text: "See you."
  },
  {
    id: "trainRide_178",
    speaker: "",
    text: "She gives him a quick kiss on the cheek before leaving."
  },
  {
    id: "trainRide_179",
    speaker: "Percy",
    text: "How was I even able to convince her to dating me."
  },
  {
    id: "trainRide_180",
    speaker: "",
    text: "He says it to himself."
  },
  {
    id: "trainRide_181",
    speaker: "Percy",
    text: "So beautiful."
  },
  {
    id: "trainRide_182",
    speaker: "",
    text: "The doors close. Percy watches her disappear into the station crowd. For a moment, he smiles. Then his personal device illuminates."
  },
  {
    id: "trainRide_183",
    speaker: "AI",
    text: "In light of today's discussion, I have prepared supplementary educational materials regarding prenatal genetic assessment, developmental standards, and preventive medical procedures."
  },
  {
    id: "trainRide_184",
    speaker: "AI",
    text: "Your evening schedule has been adjusted to accommodate these materials."
  },
  {
    id: "trainRide_185",
    speaker: "Percy",
    text: "Oh. Alright."
  },
  {
    id: "trainRide_186",
    speaker: "AI",
    text: "Would you like me to begin the first module when you arrive home?"
  },
  {
    id: "trainRide_187",
    speaker: "Percy",
    text: "Sure."
  },
  {
    id: "trainRide_188",
    speaker: "AI",
    text: "Very good. Your schedule has been updated."
  },
  {
    id: "trainRide_189",
    speaker: "",
    text: "Percy returns his attention to the window. The train continues moving. The camera remains fixed on his reflection. He looks tired. He looks toward his personal device once more, where the newly arranged schedule is displayed."
  },
  {
    id: "trainRide_190",
    speaker: "",
    text: "The train arrives at his station. Percy collects his belongings and exits. He walks home alone. The screen fades to black."
  },
  {
    id: "bedroomNightTitle",
    speaker: "",
    text: "SCENE 03 — THE UNANSWERED"
  },
  // DAY 02 - SCENE 03: THE UNANSWERED
  {
    id: "bedroomNight",
    speaker: "",
    text: "The screen fades in from black. The perspective is that of Percy's recording camera. Percy sits at his desk, facing his personal device. Several educational materials are displayed on the screen."
  },
  {
    id: "bedroomNight_02",
    speaker: "",
    text: "RECORDING — DAY 02"
  },
  {
    id: "bedroomNight_03",
    speaker: "AI",
    text: "Your supplementary educational materials are ready. Shall we begin?"
  },
  {
    id: "bedroomNight_04",
    speaker: "Percy",
    text: "Yeah. Let's get this over with."
  },
  {
    id: "bedroomNight_05",
    speaker: "AI",
    text: "Certainly. Today's materials will cover prenatal genetic assessment, developmental classifications, and the ethical foundations of preventive medical intervention."
  },
  {
    id: "bedroomNight_06",
    speaker: "Percy",
    text: "Right."
  },
  {
    id: "bedroomNight_07",
    speaker: "AI",
    text: "Let us begin with the first module."
  },
  {
    id: "bedroomNight_08",
    speaker: "",
    text: "A presentation appears on the screen. MODULE 01 — PRENATAL GENETIC ASSESSMENT. Early identification and the prevention of developmental incompatibility."
  },
  {
    id: "bedroomNight_09",
    speaker: "AI",
    text: "Prenatal genetic assessment allows specialists to identify genetic variations that may significantly affect an individual's developmental outcomes. Early identification enables families and medical institutions to make informed decisions before complications arise."
  },
  {
    id: "bedroomNight_10",
    speaker: "Percy",
    text: "Can I ask something?"
  },
  {
    id: "bedroomNight_11",
    speaker: "AI",
    text: "Of course."
  },
  {
    id: "bedroomNight_12",
    speaker: "Percy",
    text: "Are all genetic variations considered imperfections?"
  },
  {
    id: "bedroomNight_13",
    speaker: "AI",
    text: "No. Genetic variation is a natural occurrence. However, certain deviations may be classified as developmental imperfections when they exceed established thresholds of genetic and functional compatibility."
  },
  {
    id: "bedroomNight_14",
    speaker: "Percy",
    text: "So it's not really about having an additional chromosome?"
  },
  {
    id: "bedroomNight_15",
    speaker: "AI",
    text: "Not exclusively. The classification considers the anticipated developmental implications of the identified condition."
  },
  {
    id: "bedroomNight_16",
    speaker: "Percy",
    text: "Then what makes one variation acceptable and another unacceptable?"
  },
  {
    id: "bedroomNight_17",
    speaker: "AI",
    text: "Established developmental standards provide the criteria for distinguishing ordinary genetic variation from conditions associated with significant anticipated complications."
  },
  {
    id: "bedroomNight_18",
    speaker: "Percy",
    text: "Who establishes those standards?"
  },
  {
    id: "bedroomNight_19",
    speaker: "AI",
    text: "Qualified medical institutions, supported by accumulated research, population health data, and the recommendations of relevant governing authorities."
  },
  {
    id: "bedroomNight_20",
    speaker: "Percy",
    text: "Right. The same standards we've been taught."
  },
  {
    id: "bedroomNight_21",
    speaker: "AI",
    text: "Precisely. Their consistent application helps ensure that medical decisions remain objective and beneficial to the collective."
  },
  {
    id: "bedroomNight_22",
    speaker: "",
    text: "Percy scrolls through the presentation. Several diagrams and statistical summaries appear on the screen. He studies them for a moment."
  },
  {
    id: "bedroomNight_23",
    speaker: "Percy",
    text: "Another question."
  },
  {
    id: "bedroomNight_24",
    speaker: "AI",
    text: "Certainly. Please proceed."
  },
  {
    id: "bedroomNight_25",
    speaker: "Percy",
    text: "You said these assessments are based on anticipated outcomes. Does that mean the recommendation is made before the person actually experiences any of those complications?"
  },
  {
    id: "bedroomNight_26",
    speaker: "AI",
    text: "Yes. That is the purpose of preventive assessment. Medical intervention is most effective when foreseeable complications can be addressed before they occur."
  },
  {
    id: "bedroomNight_27",
    speaker: "Percy",
    text: "But what if they never occur?"
  },
  {
    id: "bedroomNight_28",
    speaker: "AI",
    text: "Individual outcomes may vary. However, decisions are made according to the available evidence and the probability of significant complications, rather than relying on isolated favorable possibilities."
  },
  {
    id: "bedroomNight_29",
    speaker: "Percy",
    text: "So we act on what might happen."
  },
  {
    id: "bedroomNight_30",
    speaker: "AI",
    text: "More accurately, we act on what available evidence indicates is sufficiently likely to warrant preventive measures."
  },
  {
    id: "bedroomNight_31",
    speaker: "Percy",
    text: "And if we're wrong?"
  },
  {
    id: "bedroomNight_32",
    speaker: "AI",
    text: "Assessment procedures are continuously evaluated to minimize errors. Nevertheless, responsible decision-making requires that we act on the most reliable information available rather than delay necessary intervention in pursuit of absolute certainty."
  },
  {
    id: "bedroomNight_33",
    speaker: "",
    text: "Percy leans back in his chair. He looks at the presentation."
  },
  {
    id: "bedroomNight_34",
    speaker: "",
    text: "MODULE 02 — THE ETHICS OF PREVENTION"
  },
  {
    id: "bedroomNight_35",
    speaker: "Percy",
    text: "Can something be considered harmful if it never actually happens?"
  },
  {
    id: "bedroomNight_36",
    speaker: "AI",
    text: "Could you elaborate?"
  },
  {
    id: "bedroomNight_37",
    speaker: "Percy",
    text: "Let's say someone is expected to experience a difficult life. But they never get to experience it. Can we really say that we've prevented their suffering?"
  },
  {
    id: "bedroomNight_38",
    speaker: "AI",
    text: "Yes. Preventive ethics recognizes that the avoidance of foreseeable harm does not require the harm to have already occurred."
  },
  {
    id: "bedroomNight_39",
    speaker: "Percy",
    text: "But the person has to be there to experience the suffering, doesn't he?"
  },
  {
    id: "bedroomNight_40",
    speaker: "AI",
    text: "Not necessarily. The ethical evaluation concerns the projected circumstances and the anticipated consequences of allowing those circumstances to develop."
  },
  {
    id: "bedroomNight_41",
    speaker: "Percy",
    text: "Then what about the person?"
  },
  {
    id: "bedroomNight_42",
    speaker: "AI",
    text: "Could you clarify your question?"
  },
  {
    id: "bedroomNight_43",
    speaker: "Percy",
    text: "I mean... what happens to the individual in all of this?"
  },
  {
    id: "bedroomNight_44",
    speaker: "AI",
    text: "The individual's anticipated welfare remains a primary consideration throughout the assessment."
  },
  {
    id: "bedroomNight_45",
    speaker: "Percy",
    text: "But what if the individual would have wanted to live?"
  },
  {
    id: "bedroomNight_46",
    speaker: "AI",
    text: "An individual's hypothetical preferences cannot be established through prenatal assessment. Decisions must therefore rely on medically substantiated evidence and established ethical standards."
  },
  {
    id: "bedroomNight_47",
    speaker: "Percy",
    text: "Right."
  },
  {
    id: "bedroomNight_48",
    speaker: "",
    text: "Percy looks at the screen. He slowly closes the presentation."
  },
  {
    id: "bedroomNight_49",
    speaker: "Percy",
    text: "I think that's enough for now."
  },
  {
    id: "bedroomNight_50",
    speaker: "AI",
    text: "Certainly. You have completed the first two modules. Would you like to proceed with the remaining materials tomorrow?"
  },
  {
    id: "bedroomNight_51",
    speaker: "Percy",
    text: "Yes. Tomorrow."
  },
  {
    id: "bedroomNight_52",
    speaker: "AI",
    text: "Understood. Your progress has been saved."
  },
  {
    id: "bedroomNight_53",
    speaker: "",
    text: "A notification appears. A knock sounds at the door. Percy looks toward the entrance."
  },
  {
    id: "bedroomNight_54",
    speaker: "Mother",
    text: "Dear? Are you still studying?"
  },
  {
    id: "bedroomNight_55",
    speaker: "Percy",
    text: "Oh, yes, Ma. I'm almost finished."
  },
  {
    id: "bedroomNight_56",
    speaker: "Mother",
    text: "Don't stay up too late, all right? You have classes tomorrow."
  },
  {
    id: "bedroomNight_57",
    speaker: "Percy",
    text: "I know. I was just reviewing something."
  },
  {
    id: "bedroomNight_58",
    speaker: "Mother",
    text: "Good. It's always better to understand these things properly than to worry yourself over them."
  },
  {
    id: "bedroomNight_59",
    speaker: "",
    text: "She looks toward his personal device."
  },
  {
    id: "bedroomNight_60",
    speaker: "Mother",
    text: "I see your Guide has prepared some additional materials for you."
  },
  {
    id: "bedroomNight_61",
    speaker: "Percy",
    text: "Yeah. Just some supplementary lessons."
  },
  {
    id: "bedroomNight_62",
    speaker: "Mother",
    text: "That's wonderful. You really are fortunate to have these things readily available."
  },
  {
    id: "bedroomNight_63",
    speaker: "Percy",
    text: "Yes, Ma."
  },
  {
    id: "bedroomNight_64",
    speaker: "Mother",
    text: "Anyway, there's still some food downstairs. Don't forget to eat before you sleep."
  },
  {
    id: "bedroomNight_65",
    speaker: "Percy",
    text: "I will. Love you, Ma."
  },
  {
    id: "bedroomNight_66",
    speaker: "Mother",
    text: "I love you too. Good night, dear."
  },
  {
    id: "bedroomNight_67",
    speaker: "Percy",
    text: "Good night."
  },
  {
    id: "bedroomNight_68",
    speaker: "",
    text: "His mother closes the door. Percy turns back toward his desk. His Guide remains active."
  },
  {
    id: "bedroomNight_69",
    speaker: "AI",
    text: "Your mother has expressed concern regarding your sleeping schedule. Would you like me to adjust your evening routine accordingly?"
  },
  {
    id: "bedroomNight_70",
    speaker: "Percy",
    text: "No, that's all right."
  },
  {
    id: "bedroomNight_71",
    speaker: "AI",
    text: "Understood."
  },
  {
    id: "bedroomNight_72",
    speaker: "",
    text: "A brief pause."
  },
  {
    id: "bedroomNight_73",
    speaker: "Percy",
    text: "Guide?"
  },
  {
    id: "bedroomNight_74",
    speaker: "AI",
    text: "Yes?"
  },
  {
    id: "bedroomNight_75",
    speaker: "Percy",
    text: "Do you think there's a difference between a life that is difficult to live and a life that isn't worth living?"
  },
  {
    id: "bedroomNight_76",
    speaker: "AI",
    text: "An individual's developmental circumstances and their inherent worth are separate considerations. However, established standards exist to ensure that individuals are not subjected to avoidable suffering."
  },
  {
    id: "bedroomNight_77",
    speaker: "Percy",
    text: "That's not exactly what I asked."
  },
  {
    id: "bedroomNight_78",
    speaker: "AI",
    text: "Could you clarify what distinction you would like me to examine?"
  },
  {
    id: "bedroomNight_79",
    speaker: "",
    text: "Percy opens his mouth. He looks at the Guide's indicator. He hesitates."
  },
  {
    id: "bedroomNight_80",
    speaker: "Percy",
    text: "Never mind."
  },
  {
    id: "bedroomNight_81",
    speaker: "AI",
    text: "Very well. Is there anything else?"
  },
  {
    id: "bedroomNight_82",
    speaker: "Percy",
    text: "No. Good night."
  },
  {
    id: "bedroomNight_83",
    speaker: "AI",
    text: "Good night. Your remaining activities have been synchronized. Rest well."
  },
  {
    id: "bedroomNight_84",
    speaker: "",
    text: "Percy turns off the recording camera. The perspective changes to a third-person view of his bedroom. He switches off the lights and lies in bed. The room becomes quiet. His personal device remains illuminated on his bedside table."
  },
  {
    id: "bedroomNight_85",
    speaker: "",
    text: "DAILY RECORDING — DAY 02: COMPLETED"
  },
  {
    id: "bedroomNight_86",
    speaker: "",
    text: "The camera slowly approaches Percy. His eyes remain open. He looks toward the ceiling. A thought returns to him. He remembers the conversation with his girlfriend. His questions on the train. The Guide's explanations. The assessment. The intervention. The child."
  },
  {
    id: "bedroomNight_87",
    speaker: "Percy",
    text: "(Unrecorded.) If no one can know what his life would have been like..."
  },
  {
    id: "bedroomNight_88",
    speaker: "",
    text: "A pause."
  },
  {
    id: "bedroomNight_89",
    speaker: "Percy",
    text: "(Unrecorded.) Who gets to decide that it wasn't worth living?"
  },
  {
    id: "bedroomNight_90",
    speaker: "",
    text: "He knows what he wants to answer. The answer is simple. But he cannot bring himself to say it. His eyes move toward the faintly illuminated Guide indicator on his bedside device. He turns onto his side, facing away from it. The screen slowly fades to black."
  },
  {
    id: "bedroomNight_91",
    speaker: "AI",
    text: "Your scheduled resting period has commenced. Good night."
  },
  {
    id: "bedroomNight_92",
    speaker: "",
    text: "DAY 02 — COMPLETED"
  },
  {
    id: "bedroomNight_93",
    speaker: "",
    text: "RECORDING SAVED — DAY 02"
  },
  {
    id: "monthlyAllocationTitle",
    speaker: "",
    text: "SCENE 01 — THE MONTHLY ALLOCATION"
  },
  // THE MONTHLY ALLOCATION
  {
    id: "monthlyAllocation",
    speaker: "",
    text: "The screen fades in from black. The perspective is that of Percy's recording camera. The dining room is illuminated by the morning sunlight entering through the windows. His mother is arranging the family's monthly provisions on the dining table. Several packages are neatly arranged beside a household allocation display. Food supplies, household necessities, and individually assigned medical provisions have been delivered."
  },
  {
    id: "monthlyAllocation_02",
    speaker: "",
    text: "MONTHLY HOUSEHOLD ALLOCATION — DELIVERED. STATUS: COMPLETE. GUIDE SYNCHRONIZATION — SUCCESSFUL."
  },
  {
    id: "monthlyAllocation_03",
    speaker: "",
    text: "Percy enters the dining room, adjusting his school uniform."
  },
  {
    id: "monthlyAllocation_04",
    speaker: "Percy",
    text: "Good morning, Ma."
  },
  {
    id: "monthlyAllocation_05",
    speaker: "Mother",
    text: "Good morning, dear! You're up rather early today."
  },
  {
    id: "monthlyAllocation_06",
    speaker: "Percy",
    text: "Well, I thought I'd get ready ahead of schedule."
  },
  {
    id: "monthlyAllocation_07",
    speaker: "Mother",
    text: "That's wonderful. Come, have your breakfast. I've already arranged everything."
  },
  {
    id: "monthlyAllocation_08",
    speaker: "Percy",
    text: "Thank you."
  },
  {
    id: "monthlyAllocation_09",
    speaker: "",
    text: "Percy approaches the dining table. He notices several packages bearing his personal identification beside the household provisions."
  },
  {
    id: "monthlyAllocation_10",
    speaker: "Percy",
    text: "Oh, the monthly allocation arrived?"
  },
  {
    id: "monthlyAllocation_11",
    speaker: "Mother",
    text: "Yes! It arrived yesterday afternoon. Your father helped me sort everything out."
  },
  {
    id: "monthlyAllocation_12",
    speaker: "Percy",
    text: "I see. Everything seems like it came in good condition."
  },
  {
    id: "monthlyAllocation_13",
    speaker: "Mother",
    text: "Everything seems to be in order. The usual household supplies, nutritional provisions, and our respective medical allocations."
  },
  {
    id: "monthlyAllocation_14",
    speaker: "",
    text: "She picks up a smaller package bearing Percy's identification."
  },
  {
    id: "monthlyAllocation_15",
    speaker: "Mother",
    text: "Oh, and this one is yours."
  },
  {
    id: "monthlyAllocation_16",
    speaker: "Percy",
    text: "What is it?"
  },
  {
    id: "monthlyAllocation_17",
    speaker: "Mother",
    text: "Your new medication. It came with your monthly provisions."
  },
  {
    id: "monthlyAllocation_18",
    speaker: "Percy",
    text: "My medication?"
  },
  {
    id: "monthlyAllocation_19",
    speaker: "Mother",
    text: "Yes, dear. Your Guide mentioned that you've been a little unfocused lately, so apparently, they've adjusted your cognitive support program."
  },
  {
    id: "monthlyAllocation_20",
    speaker: "Percy",
    text: "Unfocused?"
  },
  {
    id: "monthlyAllocation_21",
    speaker: "Mother",
    text: "Well, you've been spacing out quite a bit recently. Even during dinner last week, you hardly seemed to be paying attention to what your father and I were saying."
  },
  {
    id: "monthlyAllocation_22",
    speaker: "Percy",
    text: "Have I?"
  },
  {
    id: "monthlyAllocation_23",
    speaker: "Mother",
    text: "Quite. And you've been spending rather long hours reviewing your schoolwork, too. I suppose it's good that they're addressing it early."
  },
  {
    id: "monthlyAllocation_24",
    speaker: "Percy",
    text: "I didn't realize it was that noticeable."
  },
  {
    id: "monthlyAllocation_25",
    speaker: "Mother",
    text: "Oh, don't worry about it. It's nothing serious. These things are routinely assessed, and it's better to receive assistance before they start interfering with your daily activities."
  },
  {
    id: "monthlyAllocation_26",
    speaker: "Percy",
    text: "I suppose I've been a little preoccupied."
  },
  {
    id: "monthlyAllocation_27",
    speaker: "Mother",
    text: "Well, you've always been rather enthusiastic about your studies. Your father was exactly the same when he was your age."
  },
  {
    id: "monthlyAllocation_28",
    speaker: "",
    text: "She smiles."
  },
  {
    id: "monthlyAllocation_29",
    speaker: "Mother",
    text: "Although, I don't remember him being quite as absent-minded."
  },
  {
    id: "monthlyAllocation_30",
    speaker: "Percy",
    text: "Ma."
  },
  {
    id: "monthlyAllocation_31",
    speaker: "Mother",
    text: "What? It's true!"
  },
  {
    id: "monthlyAllocation_32",
    speaker: "",
    text: "She laughs softly."
  },
  {
    id: "monthlyAllocation_33",
    speaker: "",
    text: "Percy examines the package. A label appears on its surface: COGNITIVE REGULATION — SUPPLEMENTARY ALLOCATION. PERSONALIZED DOSAGE AND ADMINISTRATION INSTRUCTIONS ENCLOSED. He turns it over."
  },
  {
    id: "monthlyAllocation_34",
    speaker: "Percy",
    text: "Was this prescribed by someone?"
  },
  {
    id: "monthlyAllocation_35",
    speaker: "Mother",
    text: "Your Guide coordinated the recommendation following your recent assessments. The appropriate medical personnel reviewed it before it was included."
  },
  {
    id: "monthlyAllocation_36",
    speaker: "AI",
    text: "That is correct. Your recent activity patterns indicate a slight decrease in concentration consistency and an increase in prolonged cognitive processing intervals."
  },
  {
    id: "monthlyAllocation_37",
    speaker: "Percy",
    text: "Prolonged cognitive processing intervals?"
  },
  {
    id: "monthlyAllocation_38",
    speaker: "AI",
    text: "Your recent patterns suggest that you have been allocating additional time to certain activities without a corresponding improvement in task completion efficiency."
  },
  {
    id: "monthlyAllocation_39",
    speaker: "Percy",
    text: "Oh."
  },
  {
    id: "monthlyAllocation_40",
    speaker: "AI",
    text: "The supplementary medication is intended to support cognitive regulation, improve concentration consistency, and maintain your established academic performance."
  },
  {
    id: "monthlyAllocation_41",
    speaker: "Mother",
    text: "See? Nothing to worry about."
  },
  {
    id: "monthlyAllocation_42",
    speaker: "Percy",
    text: "Right. I was just wondering."
  },
  {
    id: "monthlyAllocation_43",
    speaker: "Mother",
    text: "Well, make sure you follow the instructions, all right? We don't want you neglecting your health over schoolwork."
  },
  {
    id: "monthlyAllocation_44",
    speaker: "Percy",
    text: "I won't, Ma."
  },
  {
    id: "monthlyAllocation_45",
    speaker: "Mother",
    text: "Good."
  },
  {
    id: "monthlyAllocation_46",
    speaker: "",
    text: "Percy places the medication package beside his breakfast. His mother continues arranging the remaining provisions. A notification sounds from the household display."
  },
  {
    id: "monthlyAllocation_47",
    speaker: "Household Guide",
    text: "Monthly allocation verification has been completed. All household provisions have been recorded and synchronized."
  },
  {
    id: "monthlyAllocation_48",
    speaker: "Mother",
    text: "Oh, wonderful. At least that's one less thing to worry about this month."
  },
  {
    id: "monthlyAllocation_49",
    speaker: "Percy",
    text: "Does that mean everything has arrived?"
  },
  {
    id: "monthlyAllocation_50",
    speaker: "Mother",
    text: "Yes, dear. Everything has been accounted for."
  },
  {
    id: "monthlyAllocation_51",
    speaker: "Percy",
    text: "Must be nice having everything arranged beforehand."
  },
  {
    id: "monthlyAllocation_52",
    speaker: "Mother",
    text: "Of course! I wouldn't know what I'd do without it."
  },
  {
    id: "monthlyAllocation_53",
    speaker: "",
    text: "She laughs."
  },
  {
    id: "monthlyAllocation_54",
    speaker: "Mother",
    text: "Although, I suppose I could still manage a household without a little assistance."
  },
  {
    id: "monthlyAllocation_55",
    speaker: "Percy",
    text: "I'm sure you could."
  },
  {
    id: "monthlyAllocation_56",
    speaker: "Mother",
    text: "I certainly could!"
  },
  {
    id: "monthlyAllocation_57",
    speaker: "",
    text: "The Father enters the dining room, holding his personal device. He takes his seat and looks toward the newly delivered provisions."
  },
  {
    id: "monthlyAllocation_58",
    speaker: "Father",
    text: "Good morning. I see you've already started."
  },
  {
    id: "monthlyAllocation_59",
    speaker: "Percy",
    text: "Good morning, Father."
  },
  {
    id: "monthlyAllocation_60",
    speaker: "Mother",
    text: "Your son has been looking through his new allocation."
  },
  {
    id: "monthlyAllocation_61",
    speaker: "Father",
    text: "Ah, yes. The monthly provisions. Everything arrived in good condition, I hope?"
  },
  {
    id: "monthlyAllocation_62",
    speaker: "Mother",
    text: "Perfectly. We even received the additional household supplies we requested."
  },
  {
    id: "monthlyAllocation_63",
    speaker: "Father",
    text: "Excellent. The distribution system has become remarkably efficient."
  },
  {
    id: "monthlyAllocation_64",
    speaker: "Mother",
    text: "It certainly has. I remember when we used to spend entire afternoons checking every allocation."
  },
  {
    id: "monthlyAllocation_65",
    speaker: "Father",
    text: "Well, someone had to."
  },
  {
    id: "monthlyAllocation_66",
    speaker: "Mother",
    text: "You were always so particular about those things."
  },
  {
    id: "monthlyAllocation_67",
    speaker: "Father",
    text: "Only because I knew how frustrating an incorrectly recorded allocation could be."
  },
  {
    id: "monthlyAllocation_68",
    speaker: "",
    text: "He looks toward Percy."
  },
  {
    id: "monthlyAllocation_69",
    speaker: "Father",
    text: "Although, I suppose your generation won't have much reason to worry about that anymore."
  },
  {
    id: "monthlyAllocation_70",
    speaker: "Percy",
    text: "Why is that?"
  },
  {
    id: "monthlyAllocation_71",
    speaker: "Father",
    text: "Because most of the coordination is already handled automatically. The system knows what each household needs, when it needs it, and how much should be made available. There's considerably less administrative work involved nowadays."
  },
  {
    id: "monthlyAllocation_72",
    speaker: "Mother",
    text: "Imagine having to coordinate everything ourselves!"
  },
  {
    id: "monthlyAllocation_73",
    speaker: "Father",
    text: "Well, it wasn't quite like that."
  },
  {
    id: "monthlyAllocation_74",
    speaker: "",
    text: "He chuckles."
  },
  {
    id: "monthlyAllocation_75",
    speaker: "Father",
    text: "People still had their Guides. We weren't carrying provisions from one household to another or calculating every allocation by hand. The system did most of the processing even back then. But we still had to inspect records, verify requests, coordinate local distribution points, and handle situations that required additional attention."
  },
  {
    id: "monthlyAllocation_76",
    speaker: "Mother",
    text: "I remember receiving so many adjustments toward the end of each month. There was always something to review."
  },
  {
    id: "monthlyAllocation_77",
    speaker: "Father",
    text: "And someone had to make sure the system was actually working as intended."
  },
  {
    id: "monthlyAllocation_78",
    speaker: "Percy",
    text: "So you were still doing quite a bit of work."
  },
  {
    id: "monthlyAllocation_79",
    speaker: "Father",
    text: "Certainly. But it was manageable. There was nothing particularly difficult about it."
  },
  {
    id: "monthlyAllocation_80",
    speaker: "",
    text: "He smiles."
  },
  {
    id: "monthlyAllocation_81",
    speaker: "Father",
    text: "Besides, I enjoyed knowing that my work contributed to something useful."
  },
  {
    id: "monthlyAllocation_82",
    speaker: "",
    text: "The Father notices the medication package beside Percy's breakfast."
  },
  {
    id: "monthlyAllocation_83",
    speaker: "Father",
    text: "Ah, I see they've included your supplementary medication."
  },
  {
    id: "monthlyAllocation_84",
    speaker: "Percy",
    text: "Yes. Apparently, I've been a little unfocused lately."
  },
  {
    id: "monthlyAllocation_85",
    speaker: "Father",
    text: "Well, that's nothing to be concerned about. You're at an important stage in your education. It's understandable that your workload might occasionally affect your concentration."
  },
  {
    id: "monthlyAllocation_86",
    speaker: "Mother",
    text: "I was just telling him that. He's been rather absent-minded recently."
  },
  {
    id: "monthlyAllocation_87",
    speaker: "Father",
    text: "Then it's good that the matter has been addressed."
  },
  {
    id: "monthlyAllocation_88",
    speaker: "Percy",
    text: "I suppose so."
  },
  {
    id: "monthlyAllocation_89",
    speaker: "Father",
    text: "You know, son, you shouldn't hesitate to make use of the resources available to you. There's no virtue in making things unnecessarily difficult when assistance is readily provided."
  },
  {
    id: "monthlyAllocation_90",
    speaker: "Percy",
    text: "Right."
  },
  {
    id: "monthlyAllocation_91",
    speaker: "Father",
    text: "Your mother and I have always wanted you to have the best possible opportunities. We didn't have quite the same conveniences when we were your age."
  },
  {
    id: "monthlyAllocation_92",
    speaker: "Percy",
    text: "You've mentioned that before."
  },
  {
    id: "monthlyAllocation_93",
    speaker: "Father",
    text: "And I'll keep mentioning it!"
  },
  {
    id: "monthlyAllocation_94",
    speaker: "",
    text: "He laughs."
  },
  {
    id: "monthlyAllocation_95",
    speaker: "Father",
    text: "Perhaps you'll understand better when you're older."
  },
  {
    id: "monthlyAllocation_96",
    speaker: "",
    text: "The Father settles into his seat. He takes a moment to look at the dining room and the neatly arranged provisions."
  },
  {
    id: "monthlyAllocation_97",
    speaker: "Father",
    text: "When your mother and I were young, things weren't nearly as integrated as they are now. Our Guides were useful, of course, but we still had to spend more time coordinating things ourselves."
  },
  {
    id: "monthlyAllocation_98",
    speaker: "Mother",
    text: "Especially during the earlier years of the household distribution program."
  },
  {
    id: "monthlyAllocation_99",
    speaker: "Father",
    text: "Exactly. I remember having to review several different allocation reports just to identify why a particular district was receiving an inconsistent supply."
  },
  {
    id: "monthlyAllocation_100",
    speaker: "Percy",
    text: "Couldn't your Guide do that?"
  },
  {
    id: "monthlyAllocation_101",
    speaker: "Father",
    text: "Oh, it did. But you still needed someone to inspect the results and coordinate with the other offices."
  },
  {
    id: "monthlyAllocation_102",
    speaker: "Mother",
    text: "I remember your father bringing home so many reports."
  },
  {
    id: "monthlyAllocation_103",
    speaker: "Father",
    text: "Not that many!"
  },
  {
    id: "monthlyAllocation_104",
    speaker: "Mother",
    text: "Enough to occupy the dining table."
  },
  {
    id: "monthlyAllocation_105",
    speaker: "",
    text: "They both laugh."
  },
  {
    id: "monthlyAllocation_106",
    speaker: "Father",
    text: "Well, we weren't doing anything extraordinary. We simply maintained the systems that had been entrusted to us and improved them wherever necessary."
  },
  {
    id: "monthlyAllocation_107",
    speaker: "",
    text: "He looks around the dining room."
  },
  {
    id: "monthlyAllocation_108",
    speaker: "Father",
    text: "And look where we are now."
  },
  {
    id: "monthlyAllocation_109",
    speaker: "Percy",
    text: "I understand."
  },
  {
    id: "monthlyAllocation_110",
    speaker: "Father",
    text: "Do you?"
  },
  {
    id: "monthlyAllocation_111",
    speaker: "Percy",
    text: "I think so."
  },
  {
    id: "monthlyAllocation_112",
    speaker: "Father",
    text: "Listen, son. A comfortable life doesn't simply happen. People work to maintain it. They improve institutions, refine existing systems, and make sure that the next generation has more opportunities than the previous one."
  },
  {
    id: "monthlyAllocation_113",
    speaker: "",
    text: "He gestures toward the household provisions."
  },
  {
    id: "monthlyAllocation_114",
    speaker: "Father",
    text: "Look at this. Your monthly needs are accounted for. Your education is provided. Your health is monitored, and your future is given every opportunity to develop."
  },
  {
    id: "monthlyAllocation_115",
    speaker: "Mother",
    text: "And you don't even have to worry about preparing your own schedule anymore!"
  },
  {
    id: "monthlyAllocation_116",
    speaker: "",
    text: "She chuckles."
  },
  {
    id: "monthlyAllocation_117",
    speaker: "Father",
    text: "Exactly. We have given you the opportunity to do something meaningful with your time. You shouldn't waste it worrying about things that have already been properly addressed."
  },
  {
    id: "monthlyAllocation_118",
    speaker: "",
    text: "Percy takes a sip of water."
  },
  {
    id: "monthlyAllocation_119",
    speaker: "Percy",
    text: "Of course. I wouldn't want to waste what you've worked for."
  },
  {
    id: "monthlyAllocation_120",
    speaker: "Father",
    text: "That's what I like to hear."
  },
  {
    id: "monthlyAllocation_121",
    speaker: "",
    text: "He leans back slightly."
  },
  {
    id: "monthlyAllocation_122",
    speaker: "Father",
    text: "But remember something. You must learn to trust yourself, son. You've received a good education, you've been raised in a healthy environment, and you've been given access to people and resources that can help you become the best version of yourself."
  },
  {
    id: "monthlyAllocation_123",
    speaker: "Percy",
    text: "Thank you, Father."
  },
  {
    id: "monthlyAllocation_124",
    speaker: "Father",
    text: "Trust the people who have dedicated their lives to building this society, too. You don't have to carry every uncertainty on your own."
  },
  {
    id: "monthlyAllocation_125",
    speaker: "Mother",
    text: "Your father is right. You've always had people looking after you. There's no reason to make things harder than they need to be."
  },
  {
    id: "monthlyAllocation_126",
    speaker: "Percy",
    text: "I know, Ma."
  },
  {
    id: "monthlyAllocation_127",
    speaker: "Father",
    text: "And don't misunderstand me. I'm not saying you shouldn't be curious. Quite the opposite. I want you to use that curiosity for something worthwhile."
  },
  {
    id: "monthlyAllocation_128",
    speaker: "",
    text: "The Father notices Percy's research materials displayed on his personal device."
  },
  {
    id: "monthlyAllocation_129",
    speaker: "Father",
    text: "Speaking of which, how is your research coming along?"
  },
  {
    id: "monthlyAllocation_130",
    speaker: "Percy",
    text: "It's progressing rather well. I've been reviewing some of my previous work and considering a few additional approaches."
  },
  {
    id: "monthlyAllocation_131",
    speaker: "Father",
    text: "Wonderful! You know how pleased I am whenever you tell me about your research."
  },
  {
    id: "monthlyAllocation_132",
    speaker: "Mother",
    text: "Your father still tells everyone about that junior high project of yours."
  },
  {
    id: "monthlyAllocation_133",
    speaker: "Father",
    text: "And why wouldn't I? His work was recognized by several researchers. Not something every student gets to experience."
  },
  {
    id: "monthlyAllocation_134",
    speaker: "Percy",
    text: "It wasn't entirely my work, Father. My adviser helped me develop most of it."
  },
  {
    id: "monthlyAllocation_135",
    speaker: "Father",
    text: "Of course. But you were the one who came up with the initial idea."
  },
  {
    id: "monthlyAllocation_136",
    speaker: "",
    text: "He smiles proudly."
  },
  {
    id: "monthlyAllocation_137",
    speaker: "Father",
    text: "You've always been curious. Even when you were younger, you would spend hours asking questions about things that most children wouldn't even notice."
  },
  {
    id: "monthlyAllocation_138",
    speaker: "Percy",
    text: "Well, I suppose I haven't changed very much."
  },
  {
    id: "monthlyAllocation_139",
    speaker: "Father",
    text: "Good! I hope you never lose that enthusiasm."
  },
  {
    id: "monthlyAllocation_140",
    speaker: "",
    text: "The Father picks up his cup."
  },
  {
    id: "monthlyAllocation_141",
    speaker: "Father",
    text: "Tell me, have you considered what you want to pursue after graduation?"
  },
  {
    id: "monthlyAllocation_142",
    speaker: "Percy",
    text: "I've thought about it. I'd still like to become a scientist."
  },
  {
    id: "monthlyAllocation_143",
    speaker: "Mother",
    text: "Oh, that's wonderful, dear."
  },
  {
    id: "monthlyAllocation_144",
    speaker: "Father",
    text: "Excellent! I've always known you had the aptitude for it."
  },
  {
    id: "monthlyAllocation_145",
    speaker: "Percy",
    text: "I'd like to work on something that could benefit people. Perhaps contribute to one of the larger research initiatives someday."
  },
  {
    id: "monthlyAllocation_146",
    speaker: "Father",
    text: "That's precisely the kind of ambition I want you to have."
  },
  {
    id: "monthlyAllocation_147",
    speaker: "",
    text: "He gives Percy a proud look."
  },
  {
    id: "monthlyAllocation_148",
    speaker: "Father",
    text: "Think about it. Your generation has the opportunity to take everything we've built and carry it even further. Imagine the discoveries you could make, the lives you could improve, and the contributions you could offer to the people."
  },
  {
    id: "monthlyAllocation_149",
    speaker: "Mother",
    text: "You might even become one of the country's leading researchers!"
  },
  {
    id: "monthlyAllocation_150",
    speaker: "Father",
    text: "Indeed. And who knows? Perhaps one day you'll be recognized at a national scientific assembly."
  },
  {
    id: "monthlyAllocation_151",
    speaker: "",
    text: "He laughs softly."
  },
  {
    id: "monthlyAllocation_152",
    speaker: "Father",
    text: "Perhaps you'll even have the opportunity to meet Big Brother himself."
  },
  {
    id: "monthlyAllocation_153",
    speaker: "Percy",
    text: "Big Brother?"
  },
  {
    id: "monthlyAllocation_154",
    speaker: "Father",
    text: "Of course! Imagine presenting your work before the very person whose leadership helped establish the conditions that made your accomplishments possible."
  },
  {
    id: "monthlyAllocation_155",
    speaker: "Mother",
    text: "Your father would probably be more excited than you!"
  },
  {
    id: "monthlyAllocation_156",
    speaker: "Father",
    text: "Naturally! It would be an extraordinary honor."
  },
  {
    id: "monthlyAllocation_157",
    speaker: "Percy",
    text: "I'd like that."
  },
  {
    id: "monthlyAllocation_158",
    speaker: "Father",
    text: "Then work toward it. You have the ability, son. Don't let yourself become distracted from what matters."
  },
  {
    id: "monthlyAllocation_159",
    speaker: "Percy",
    text: "I'll do my best."
  },
  {
    id: "monthlyAllocation_160",
    speaker: "Father",
    text: "That's all we ask."
  },
  {
    id: "monthlyAllocation_161",
    speaker: "",
    text: "He briefly places a hand on Percy's shoulder."
  },
  {
    id: "monthlyAllocation_162",
    speaker: "Father",
    text: "Your mother and I are proud of you. Just remember that the future belongs to those who are willing to build upon what came before them."
  },
  {
    id: "monthlyAllocation_163",
    speaker: "Percy",
    text: "Thank you, Father."
  },
  {
    id: "monthlyAllocation_164",
    speaker: "Mother",
    text: "Now, finish your breakfast. You'll be late if you keep talking."
  },
  {
    id: "monthlyAllocation_165",
    speaker: "Percy",
    text: "Right. I should probably get going."
  },
  {
    id: "monthlyAllocation_166",
    speaker: "Father",
    text: "Have a productive day, son."
  },
  {
    id: "monthlyAllocation_167",
    speaker: "Percy",
    text: "You too, Father."
  },
  {
    id: "monthlyAllocation_168",
    speaker: "",
    text: "Percy finishes his breakfast. He picks up the new medication package and examines the instructions once more. A brief notification appears on his personal device."
  },
  {
    id: "monthlyAllocation_169",
    speaker: "AI",
    text: "Your morning medication is scheduled. Would you like a reminder regarding its administration?"
  },
  {
    id: "monthlyAllocation_170",
    speaker: "Percy",
    text: "Yes, please."
  },
  {
    id: "monthlyAllocation_171",
    speaker: "AI",
    text: "Certainly. Your medication has been added to your daily routine."
  },
  {
    id: "monthlyAllocation_172",
    speaker: "Percy",
    text: "Do I need to take it now?"
  },
  {
    id: "monthlyAllocation_173",
    speaker: "AI",
    text: "Your assigned administration schedule recommends taking the first dose with your morning meal. Please follow the enclosed instructions."
  },
  {
    id: "monthlyAllocation_174",
    speaker: "Percy",
    text: "All right."
  },
  {
    id: "monthlyAllocation_175",
    speaker: "",
    text: "Percy follows the enclosed administration instructions. He places the medication package into his personal storage compartment. He collects his school materials and prepares to leave."
  },
  {
    id: "monthlyAllocation_176",
    speaker: "Mother",
    text: "Don't forget to message us when you arrive, dear!"
  },
  {
    id: "monthlyAllocation_177",
    speaker: "Percy",
    text: "I won't. Love you!"
  },
  {
    id: "monthlyAllocation_178",
    speaker: "Mother",
    text: "Love you too!"
  },
  {
    id: "monthlyAllocation_179",
    speaker: "Father",
    text: "Make us proud!"
  },
  {
    id: "monthlyAllocation_180",
    speaker: "Percy",
    text: "Always."
  },
  {
    id: "monthlyAllocation_181",
    speaker: "",
    text: "Percy leaves the residence. The camera remains inside the dining room for a few moments. His parents return to their breakfast. Their Guides quietly provide their daily schedules. His mother checks the household allocation display once more, while his father reads through a summary of the previous month's distribution efficiency. Everything proceeds as usual."
  },
  {
    id: "monthlyAllocation_182",
    speaker: "",
    text: "MONTHLY ALLOCATION — VERIFIED. HOUSEHOLD STATUS — SATISFACTORY."
  },
  {
    id: "monthlyAllocation_183",
    speaker: "",
    text: "The screen fades to black."
  },
  {
    id: "monthlyAllocation_184",
    speaker: "",
    text: "END OF CHAPTER 2"
  },

  // ===== CHAPTER 3 — TARTARUS =====
  {
    id: "chapter3",
    speaker: "",
    text: "CHAPTER 3 — TARTARUS",
    bg: "#1b2236"
  },
  {
    id: "researchAdviserTitle",
    speaker: "",
    text: "DAY 03 — SCENE 01: THE RESEARCH ADVISER"
  },
  {
    id: "researchAdviser",
    speaker: "",
    text: "The screen fades in from black. The perspective is that of Percy's recording camera. The school research wing is considerably quieter than the main hallways. Students occupy their respective workstations. Several are reviewing scientific publications, while others are conducting simulations with the assistance of their Guides. Percy enters the laboratory. He approaches a familiar workstation, where a middle-aged man is reviewing a document on his personal device. The man notices him."
  },
  {
    id: "researchAdviser_02",
    speaker: "Research Adviser",
    text: "Well, well, well. Look who finally decided to grace us with his presence!"
  },
  {
    id: "researchAdviser_03",
    speaker: "Percy",
    text: "Good morning, Sir!"
  },
  {
    id: "researchAdviser_04",
    speaker: "Research Adviser",
    text: "Ah! There's my beautiful boy!"
  },
  {
    id: "researchAdviser_05",
    speaker: "",
    text: "He approaches Percy, smiling."
  },
  {
    id: "researchAdviser_06",
    speaker: "Research Adviser",
    text: "Come here. Let me have a look at you."
  },
  {
    id: "researchAdviser_07",
    speaker: "Percy",
    text: "(Laughs awkwardly.) Good morning, Sir."
  },
  {
    id: "researchAdviser_08",
    speaker: "Research Adviser",
    text: "Look at you! You've grown considerably since junior high. Your family really does have beautiful genes."
  },
  {
    id: "researchAdviser_09",
    speaker: "",
    text: "He briefly examines Percy's face."
  },
  {
    id: "researchAdviser_10",
    speaker: "Research Adviser",
    text: "Your mother must be particularly proud. Such a fine inheritance, both in appearance and intellect. An exceptionally promising combination!"
  },
  {
    id: "researchAdviser_11",
    speaker: "Percy",
    text: "Thank you, Sir. I'll be sure to tell them."
  },
  {
    id: "researchAdviser_12",
    speaker: "Research Adviser",
    text: "Do that! You should always appreciate your parents. Good foundations produce extraordinary results."
  },
  {
    id: "researchAdviser_13",
    speaker: "",
    text: "He gives Percy a friendly pat on the shoulder."
  },
  {
    id: "researchAdviser_14",
    speaker: "Research Adviser",
    text: "Now, how has my favorite young researcher been?"
  },
  {
    id: "researchAdviser_15",
    speaker: "Percy",
    text: "Quite well, Sir. I've been keeping up with my assignments."
  },
  {
    id: "researchAdviser_16",
    speaker: "Research Adviser",
    text: "Wonderful! Although I certainly hope you haven't forgotten about your research."
  },
  {
    id: "researchAdviser_17",
    speaker: "Percy",
    text: "Of course not."
  },
  {
    id: "researchAdviser_18",
    speaker: "Research Adviser",
    text: "Excellent. Come, come. I have something to show you."
  },
  {
    id: "researchAdviser_19",
    speaker: "",
    text: "The adviser gestures toward one of the laboratory displays. A scientific publication appears on the screen: RECENT PUBLICATION — ENVIRONMENTAL SYSTEMS AND RESOURCE DISTRIBUTION. Below it is a citation referencing Percy's junior-high research. The adviser enlarges the relevant section."
  },
  {
    id: "researchAdviser_20",
    speaker: "Research Adviser",
    text: "Have you seen this?"
  },
  {
    id: "researchAdviser_21",
    speaker: "Percy",
    text: "Oh! Is that the publication you mentioned last time?"
  },
  {
    id: "researchAdviser_22",
    speaker: "Research Adviser",
    text: "Precisely! The research group has continued developing the framework you proposed back in junior high. They've incorporated several of your initial observations into their latest predictive model."
  },
  {
    id: "researchAdviser_23",
    speaker: "Percy",
    text: "Really? I thought they had already moved on to another methodology."
  },
  {
    id: "researchAdviser_24",
    speaker: "Research Adviser",
    text: "On the contrary! Your original framework remains a useful part of their ongoing investigations."
  },
  {
    id: "researchAdviser_25",
    speaker: "Percy",
    text: "That's wonderful. I didn't expect it to go that far."
  },
  {
    id: "researchAdviser_26",
    speaker: "Research Adviser",
    text: "And why shouldn't it? You gave them something worth investigating."
  },
  {
    id: "researchAdviser_27",
    speaker: "",
    text: "He scrolls through the publication."
  },
  {
    id: "researchAdviser_28",
    speaker: "Research Adviser",
    text: "Look here. They even acknowledged your contribution in the preliminary development section."
  },
  {
    id: "researchAdviser_29",
    speaker: "Percy",
    text: "I see!"
  },
  {
    id: "researchAdviser_30",
    speaker: "Research Adviser",
    text: "Not bad for someone who hadn't even entered senior high school at the time, wouldn't you agree?"
  },
  {
    id: "researchAdviser_31",
    speaker: "Percy",
    text: "I suppose I was fortunate to have your guidance, Sir."
  },
  {
    id: "researchAdviser_32",
    speaker: "Research Adviser",
    text: "Oh, don't be so modest. I merely helped you organize your thoughts. The intellectual contribution was yours."
  },
  {
    id: "researchAdviser_33",
    speaker: "",
    text: "He smiles."
  },
  {
    id: "researchAdviser_34",
    speaker: "Research Adviser",
    text: "Besides, I remember how excited you were when you first presented the idea. You practically refused to leave my office until I had reviewed every single page."
  },
  {
    id: "researchAdviser_35",
    speaker: "Percy",
    text: "I remember that. I was probably a little too enthusiastic."
  },
  {
    id: "researchAdviser_36",
    speaker: "Research Adviser",
    text: "Perhaps!"
  },
  {
    id: "researchAdviser_37",
    speaker: "",
    text: "He laughs."
  },
  {
    id: "researchAdviser_38",
    speaker: "Research Adviser",
    text: "But that's what I liked about you. You weren't particularly concerned with whether something had already been established. You wanted to know whether there was something more to discover."
  },
  {
    id: "researchAdviser_39",
    speaker: "",
    text: "The adviser opens the original research document. A simplified diagram appears on the display: ADAPTIVE RESOURCE DEMAND MODEL. INITIAL ESTIMATE → NEW OBSERVATIONS → UPDATED PREDICTION. The model uses historical consumption records, seasonal patterns, and updated measurements to estimate future resource requirements. A secondary notation appears: STATISTICAL FRAMEWORK: BAYESIAN UPDATING."
  },
  {
    id: "researchAdviser_40",
    speaker: "Research Adviser",
    text: "Do you remember this part?"
  },
  {
    id: "researchAdviser_41",
    speaker: "Percy",
    text: "Of course. That was the section I had the most difficulty with."
  },
  {
    id: "researchAdviser_42",
    speaker: "Research Adviser",
    text: "Really? I thought you rather enjoyed it."
  },
  {
    id: "researchAdviser_43",
    speaker: "Percy",
    text: "I did. I just couldn't get the predictions to respond properly whenever new observations were introduced."
  },
  {
    id: "researchAdviser_44",
    speaker: "Research Adviser",
    text: "Ah, yes. Your initial estimates were rather good, but you weren't satisfied with how the model adjusted itself afterward."
  },
  {
    id: "researchAdviser_45",
    speaker: "Percy",
    text: "Because it kept relying too heavily on the previous estimate."
  },
  {
    id: "researchAdviser_46",
    speaker: "Research Adviser",
    text: "Exactly!"
  },
  {
    id: "researchAdviser_47",
    speaker: "Percy",
    text: "I thought that if the model received new information, it should be able to revise its expectations accordingly."
  },
  {
    id: "researchAdviser_48",
    speaker: "Research Adviser",
    text: "And you were right to question that."
  },
  {
    id: "researchAdviser_49",
    speaker: "",
    text: "He points toward the diagram."
  },
  {
    id: "researchAdviser_50",
    speaker: "Research Adviser",
    text: "Your eventual revision allowed the model to incorporate new observations while accounting for how reliable those observations were. A measurement supported by several consistent records would carry a different weight from an isolated or uncertain reading."
  },
  {
    id: "researchAdviser_51",
    speaker: "Percy",
    text: "Right. The initial estimate provides a starting point, and the observations update it. The model doesn't simply discard everything it already knows."
  },
  {
    id: "researchAdviser_52",
    speaker: "Research Adviser",
    text: "Precisely. It incorporates the new evidence while retaining the information that remains relevant."
  },
  {
    id: "researchAdviser_53",
    speaker: "Percy",
    text: "I remember spending weeks trying to make that work."
  },
  {
    id: "researchAdviser_54",
    speaker: "Research Adviser",
    text: "And look where it got you! Your work has helped improve the allocation forecasts for several of our resource networks."
  },
  {
    id: "researchAdviser_55",
    speaker: "Percy",
    text: "That's actually rather exciting."
  },
  {
    id: "researchAdviser_56",
    speaker: "Research Adviser",
    text: "Exciting? My dear boy, you should be proud!"
  },
  {
    id: "researchAdviser_57",
    speaker: "",
    text: "He laughs."
  },
  {
    id: "researchAdviser_58",
    speaker: "Research Adviser",
    text: "Your contribution is already being used by people who are considerably more experienced than you. That's something worth appreciating."
  },
  {
    id: "researchAdviser_59",
    speaker: "Percy",
    text: "I am, Sir. I just didn't expect it to become something this significant."
  },
  {
    id: "researchAdviser_60",
    speaker: "Research Adviser",
    text: "Well, that's the beauty of scientific development. One person's contribution becomes another person's foundation. Eventually, those foundations become something that benefits everyone."
  },
  {
    id: "researchAdviser_61",
    speaker: "",
    text: "The adviser closes the original research document and opens another report. A diagram of an interconnected electricity distribution network appears. Several districts are connected to regional power stations, with different lines indicating distribution routes and projected consumption. ON-SCREEN DISPLAY: REGIONAL ELECTRICITY DISTRIBUTION — DEMAND FORECASTING. Research objective: Improve resource allocation through adaptive demand estimation. The adviser enlarges one particular district. A graph shows a gradual decline in its recorded electricity consumption over several planning cycles. DISTRICT 06 — CONSUMPTION TREND."
  },
  {
    id: "researchAdviser_62",
    speaker: "Research Adviser",
    text: "Now, this is one of the applications the research group has been examining. They're currently using the framework to improve electricity distribution forecasts."
  },
  {
    id: "researchAdviser_63",
    speaker: "Percy",
    text: "Is this the regional network?"
  },
  {
    id: "researchAdviser_64",
    speaker: "Research Adviser",
    text: "Yes. More specifically, they're looking at discrepancies between projected demand and recorded consumption across several industrial districts."
  },
  {
    id: "researchAdviser_65",
    speaker: "Percy",
    text: "What's happening in District Six?"
  },
  {
    id: "researchAdviser_66",
    speaker: "Research Adviser",
    text: "That's what I wanted to show you. Its recorded consumption has been consistently lower than the initial forecasts."
  },
  {
    id: "researchAdviser_67",
    speaker: "Percy",
    text: "How much lower?"
  },
  {
    id: "researchAdviser_68",
    speaker: "Research Adviser",
    text: "Enough to warrant a revision. The model initially interpreted the decline as a reduction in demand and recommended a smaller allocation for the subsequent planning cycle."
  },
  {
    id: "researchAdviser_69",
    speaker: "Percy",
    text: "Did consumption decrease again?"
  },
  {
    id: "researchAdviser_70",
    speaker: "Research Adviser",
    text: "Yes. And the same recommendation was carried forward."
  },
  {
    id: "researchAdviser_71",
    speaker: "",
    text: "He enlarges the graph."
  },
  {
    id: "researchAdviser_72",
    speaker: "Research Adviser",
    text: "At first glance, there's nothing particularly unusual about that. The readings are consistent, the meters have been verified, and the subsequent forecasts appear to reflect the observations accurately."
  },
  {
    id: "researchAdviser_73",
    speaker: "Percy",
    text: "Then what's the problem?"
  },
  {
    id: "researchAdviser_74",
    speaker: "Research Adviser",
    text: "The research team recently discovered that the district had also been operating under a reduced electricity allocation."
  },
  {
    id: "researchAdviser_75",
    speaker: "Percy",
    text: "Since when?"
  },
  {
    id: "researchAdviser_76",
    speaker: "Research Adviser",
    text: "Three planning cycles ago. Its allocation was reduced after the initial forecasts indicated comparatively low consumption requirements."
  },
  {
    id: "researchAdviser_77",
    speaker: "Percy",
    text: "So the district was receiving less electricity."
  },
  {
    id: "researchAdviser_78",
    speaker: "Research Adviser",
    text: "Correct. Several facilities subsequently adjusted their operating schedules. Some reduced their production hours, while others postponed energy-intensive operations."
  },
  {
    id: "researchAdviser_79",
    speaker: "Percy",
    text: "Which means their actual consumption went down."
  },
  {
    id: "researchAdviser_80",
    speaker: "Research Adviser",
    text: "Exactly."
  },
  {
    id: "researchAdviser_81",
    speaker: "Percy",
    text: "Wait. So the model used the lower consumption figures to justify the reduced allocation, but the reduced allocation was also what caused consumption to go down?"
  },
  {
    id: "researchAdviser_82",
    speaker: "Research Adviser",
    text: "That's the difficulty. The previous allocation influenced the observations used to produce the next estimate."
  },
  {
    id: "researchAdviser_83",
    speaker: "Percy",
    text: "But the recorded consumption is accurate, isn't it?"
  },
  {
    id: "researchAdviser_84",
    speaker: "Research Adviser",
    text: "Yes. The meters weren't malfunctioning, and the reports weren't fabricated. They accurately represented how much electricity the district consumed."
  },
  {
    id: "researchAdviser_85",
    speaker: "Percy",
    text: "Just not how much it needed."
  },
  {
    id: "researchAdviser_86",
    speaker: "Research Adviser",
    text: "Precisely. The model was treating observed consumption as a sufficiently complete representation of demand. It didn't adequately account for the possibility that consumption itself had been restricted by the available allocation."
  },
  {
    id: "researchAdviser_87",
    speaker: "Percy",
    text: "So it was answering the wrong question?"
  },
  {
    id: "researchAdviser_88",
    speaker: "Research Adviser",
    text: "Not quite. It was answering the question its inputs allowed it to answer. The difficulty was that we were interpreting the result as something more comprehensive than what had actually been measured."
  },
  {
    id: "researchAdviser_89",
    speaker: "",
    text: "The adviser opens another report. Several records appear alongside the district's electricity consumption figures: ADDITIONAL OBSERVATIONS — Deferred production hours, Unfulfilled electricity requests, Machinery downtime, Postponed manufacturing schedules, Recorded production delays."
  },
  {
    id: "researchAdviser_90",
    speaker: "Research Adviser",
    text: "The research team began examining information that had not been sufficiently incorporated into the previous forecasts."
  },
  {
    id: "researchAdviser_91",
    speaker: "Percy",
    text: "Unfulfilled requests?"
  },
  {
    id: "researchAdviser_92",
    speaker: "Research Adviser",
    text: "Among other things. Several facilities had requested additional electricity during their previous operating cycles. Those requests were recorded separately from actual consumption."
  },
  {
    id: "researchAdviser_93",
    speaker: "Percy",
    text: "Why weren't they included in the original model?"
  },
  {
    id: "researchAdviser_94",
    speaker: "Research Adviser",
    text: "They weren't considered sufficiently reliable indicators of actual demand. A request doesn't necessarily mean that the electricity would have been used productively. Some may reflect temporary requirements, while others may simply be inaccurate projections."
  },
  {
    id: "researchAdviser_95",
    speaker: "Percy",
    text: "So they only considered verified consumption."
  },
  {
    id: "researchAdviser_96",
    speaker: "Research Adviser",
    text: "Yes. Which was reasonable under the original assumptions. However, the newer investigation suggests those assumptions were insufficient for this particular situation."
  },
  {
    id: "researchAdviser_97",
    speaker: "Percy",
    text: "Because the district couldn't consume more electricity even if it needed it."
  },
  {
    id: "researchAdviser_98",
    speaker: "Research Adviser",
    text: "That's one possibility. The reduced allocation may have constrained its operations to such an extent that actual consumption no longer represented its underlying requirements."
  },
  {
    id: "researchAdviser_99",
    speaker: "Percy",
    text: "Then the next forecast would keep reinforcing the previous allocation."
  },
  {
    id: "researchAdviser_100",
    speaker: "Research Adviser",
    text: "Exactly. The model was updating as intended, but it was updating from information that didn't adequately account for the conditions under which those measurements were produced."
  },
  {
    id: "researchAdviser_101",
    speaker: "",
    text: "Percy examines the graph again. He moves his finger along the descending line."
  },
  {
    id: "researchAdviser_102",
    speaker: "Percy",
    text: "That's rather dangerous."
  },
  {
    id: "researchAdviser_103",
    speaker: "Research Adviser",
    text: "It can be, depending on the application."
  },
  {
    id: "researchAdviser_104",
    speaker: "Percy",
    text: "Because the forecast affects the allocation, and the allocation affects the next set of observations."
  },
  {
    id: "researchAdviser_105",
    speaker: "Research Adviser",
    text: "Precisely. The two processes influence one another."
  },
  {
    id: "researchAdviser_106",
    speaker: "Percy",
    text: "Then the model might keep recommending the same thing, even if the district actually needs more electricity."
  },
  {
    id: "researchAdviser_107",
    speaker: "Research Adviser",
    text: "That's what the researchers are trying to establish."
  },
  {
    id: "researchAdviser_108",
    speaker: "Percy",
    text: "How are they going to do that?"
  },
  {
    id: "researchAdviser_109",
    speaker: "Research Adviser",
    text: "They're examining the unfulfilled requests alongside the production records. They're also considering a temporary increase in the district's allocation to determine whether its consumption and output respond accordingly."
  },
  {
    id: "researchAdviser_110",
    speaker: "Percy",
    text: "So they can compare the results."
  },
  {
    id: "researchAdviser_111",
    speaker: "Research Adviser",
    text: "Yes. It would provide additional information about demand under less restrictive conditions. Naturally, any adjustment has to be evaluated against the requirements of the other districts."
  },
  {
    id: "researchAdviser_112",
    speaker: "Percy",
    text: "Because the additional supply has to come from somewhere."
  },
  {
    id: "researchAdviser_113",
    speaker: "Research Adviser",
    text: "That's correct. We can't simply increase one allocation without considering the wider network."
  },
  {
    id: "researchAdviser_114",
    speaker: "Percy",
    text: "Have they decided whether to proceed?"
  },
  {
    id: "researchAdviser_115",
    speaker: "Research Adviser",
    text: "The proposal is still being reviewed. The research team wants to establish whether the additional information is sufficiently reliable before recommending a larger adjustment."
  },
  {
    id: "researchAdviser_116",
    speaker: "",
    text: "The adviser opens the model's revised framework: REVISED DEMAND ESTIMATION — Historical consumption, Current allocation, Unfulfilled demand, Deferred production, Verified operating requirements → UPDATED DEMAND ESTIMATE. Percy studies the diagram."
  },
  {
    id: "researchAdviser_117",
    speaker: "Percy",
    text: "So they're trying to distinguish between what the district actually consumed and what it would have consumed if the supply hadn't been restricted."
  },
  {
    id: "researchAdviser_118",
    speaker: "Research Adviser",
    text: "Exactly. That distinction is important."
  },
  {
    id: "researchAdviser_119",
    speaker: "Percy",
    text: "And the new information will be incorporated into the estimate?"
  },
  {
    id: "researchAdviser_120",
    speaker: "Research Adviser",
    text: "Provided it passes the necessary verification. The model can then account for more than recorded consumption alone."
  },
  {
    id: "researchAdviser_121",
    speaker: "Percy",
    text: "Would that mean changing the initial assumptions?"
  },
  {
    id: "researchAdviser_122",
    speaker: "Research Adviser",
    text: "Some of them, yes. The researchers are examining whether the model should explicitly account for allocation constraints when interpreting historical consumption."
  },
  {
    id: "researchAdviser_123",
    speaker: "Percy",
    text: "That makes sense."
  },
  {
    id: "researchAdviser_124",
    speaker: "Research Adviser",
    text: "It does. And this is precisely why we shouldn't treat predictive models as finished products. Their reliability depends not only on the quality of the information they receive, but also on whether the assumptions behind their design remain appropriate."
  },
  {
    id: "researchAdviser_125",
    speaker: "Percy",
    text: "So even if the observations are accurate, the conclusion can still be misleading."
  },
  {
    id: "researchAdviser_126",
    speaker: "Research Adviser",
    text: "Correct. Accuracy of measurement and validity of interpretation are related, but they aren't quite the same thing."
  },
  {
    id: "researchAdviser_127",
    speaker: "Percy",
    text: "I like that."
  },
  {
    id: "researchAdviser_128",
    speaker: "Research Adviser",
    text: "I thought you might."
  },
  {
    id: "researchAdviser_129",
    speaker: "",
    text: "He chuckles."
  },
  {
    id: "researchAdviser_130",
    speaker: "Research Adviser",
    text: "Your old project is still teaching you a few things, isn't it?"
  },
  {
    id: "researchAdviser_131",
    speaker: "Percy",
    text: "Apparently."
  },
  {
    id: "researchAdviser_132",
    speaker: "",
    text: "The adviser closes the report. Percy continues examining the revised model."
  },
  {
    id: "researchAdviser_133",
    speaker: "Percy",
    text: "Sir, does that mean the original system failed?"
  },
  {
    id: "researchAdviser_134",
    speaker: "Research Adviser",
    text: "Not necessarily. I wouldn't describe it that way."
  },
  {
    id: "researchAdviser_135",
    speaker: "Percy",
    text: "But it kept producing the same recommendation."
  },
  {
    id: "researchAdviser_136",
    speaker: "Research Adviser",
    text: "Because it was operating according to its original assumptions. Once the researchers identified a limitation in those assumptions, the issue was brought forward for review."
  },
  {
    id: "researchAdviser_137",
    speaker: "",
    text: "He gestures toward the revised framework."
  },
  {
    id: "researchAdviser_138",
    speaker: "Research Adviser",
    text: "That's exactly what the monitoring and review procedures are designed to accomplish. The system doesn't become unreliable simply because a limitation has been identified. Its reliability also depends on its ability to recognize and address those limitations."
  },
  {
    id: "researchAdviser_139",
    speaker: "Percy",
    text: "So the problem was with the model's assumptions, not necessarily the system itself."
  },
  {
    id: "researchAdviser_140",
    speaker: "Research Adviser",
    text: "That's a more accurate way of putting it."
  },
  {
    id: "researchAdviser_141",
    speaker: "Percy",
    text: "I wasn't suggesting that we shouldn't rely on the system, Sir. I actually think it's rather impressive that the discrepancy was identified at all. Without the additional monitoring and records, the research team might not have noticed what was happening."
  },
  {
    id: "researchAdviser_142",
    speaker: "Research Adviser",
    text: "Exactly!"
  },
  {
    id: "researchAdviser_143",
    speaker: "",
    text: "He smiles approvingly."
  },
  {
    id: "researchAdviser_144",
    speaker: "Research Adviser",
    text: "That's what I wanted you to recognize. These systems are not designed to operate without supervision or revision. They're developed to improve as our understanding improves. The fact that the researchers identified the problem is an indication that the review process is functioning."
  },
  {
    id: "researchAdviser_145",
    speaker: "Percy",
    text: "I understand. I just think it's interesting that the measurements could be accurate while still giving us an incomplete picture."
  },
  {
    id: "researchAdviser_146",
    speaker: "Research Adviser",
    text: "And that's a perfectly reasonable observation. We should be confident in our methods, but confidence shouldn't prevent us from examining their limitations."
  },
  {
    id: "researchAdviser_147",
    speaker: "",
    text: "He closes the report."
  },
  {
    id: "researchAdviser_148",
    speaker: "Research Adviser",
    text: "There's no contradiction between trusting a system and continuing to improve it."
  },
  {
    id: "researchAdviser_149",
    speaker: "Percy",
    text: "Right."
  },
  {
    id: "researchAdviser_150",
    speaker: "",
    text: "The adviser opens another document. Percy glances at the report before speaking again. For a moment, he appears to be considering whether to bring something up."
  },
  {
    id: "researchAdviser_151",
    speaker: "Percy",
    text: "Sir?"
  },
  {
    id: "researchAdviser_152",
    speaker: "Research Adviser",
    text: "Hm?"
  },
  {
    id: "researchAdviser_153",
    speaker: "Percy",
    text: "Can I ask you something about the way those standards are established?"
  },
  {
    id: "researchAdviser_154",
    speaker: "Research Adviser",
    text: "Certainly. Which standards?"
  },
  {
    id: "researchAdviser_155",
    speaker: "Percy",
    text: "The ones used to determine whether an observation is acceptable or requires further intervention."
  },
  {
    id: "researchAdviser_156",
    speaker: "Research Adviser",
    text: "Well, that depends on the field. But generally, standards are developed through accumulated research, verified observations, and institutional review."
  },
  {
    id: "researchAdviser_157",
    speaker: "Percy",
    text: "So they're based on what has already been established."
  },
  {
    id: "researchAdviser_158",
    speaker: "Research Adviser",
    text: "Among other things. Existing research provides a foundation, but standards are also revised when additional evidence warrants it."
  },
  {
    id: "researchAdviser_159",
    speaker: "Percy",
    text: "How do they decide that an observation is outside the acceptable range in the first place?"
  },
  {
    id: "researchAdviser_160",
    speaker: "Research Adviser",
    text: "Through predefined criteria. The relevant institutions establish thresholds based on the available evidence and the requirements of the system being evaluated."
  },
  {
    id: "researchAdviser_161",
    speaker: "Percy",
    text: "And if something falls outside those thresholds?"
  },
  {
    id: "researchAdviser_162",
    speaker: "Research Adviser",
    text: "Then it is examined to determine whether the deviation is significant, whether it indicates a potential problem, or whether the existing criteria require adjustment."
  },
  {
    id: "researchAdviser_163",
    speaker: "Percy",
    text: "Even if it has been classified that way for a long time?"
  },
  {
    id: "researchAdviser_164",
    speaker: "Research Adviser",
    text: "Of course. The duration of a classification doesn't automatically make it correct. But neither does its age make it invalid. We still need sufficient evidence before revising an established standard."
  },
  {
    id: "researchAdviser_165",
    speaker: "Percy",
    text: "Right."
  },
  {
    id: "researchAdviser_166",
    speaker: "",
    text: "Percy looks back at the research report. He pauses, then asks another question."
  },
  {
    id: "researchAdviser_167",
    speaker: "Percy",
    text: "Does that work the same way in medical assessments?"
  },
  {
    id: "researchAdviser_168",
    speaker: "Research Adviser",
    text: "In what sense?"
  },
  {
    id: "researchAdviser_169",
    speaker: "Percy",
    text: "The criteria. The classifications. The way specialists determine whether something falls within an acceptable developmental range."
  },
  {
    id: "researchAdviser_170",
    speaker: "Research Adviser",
    text: "Broadly, yes. Medical assessments also rely on established measurements, documented outcomes, and carefully developed standards. Of course, the specific methods differ considerably."
  },
  {
    id: "researchAdviser_171",
    speaker: "Percy",
    text: "So if a condition is identified, the specialists compare it against established developmental standards?"
  },
  {
    id: "researchAdviser_172",
    speaker: "Research Adviser",
    text: "Yes. They consider the nature of the condition, its documented effects, the likelihood of complications, and the relevant clinical findings."
  },
  {
    id: "researchAdviser_173",
    speaker: "Percy",
    text: "And the recommendation depends on how far it deviates from those standards?"
  },
  {
    id: "researchAdviser_174",
    speaker: "Research Adviser",
    text: "Not exclusively. The severity of the anticipated complications and the available medical options also matter."
  },
  {
    id: "researchAdviser_175",
    speaker: "Percy",
    text: "I see."
  },
  {
    id: "researchAdviser_176",
    speaker: "",
    text: "The adviser looks at him. Percy appears to be choosing his words carefully."
  },
  {
    id: "researchAdviser_177",
    speaker: "Percy",
    text: "Would the assessment also consider circumstances that aren't necessarily reflected in the measurements?"
  },
  {
    id: "researchAdviser_178",
    speaker: "Research Adviser",
    text: "Such as?"
  },
  {
    id: "researchAdviser_179",
    speaker: "Percy",
    text: "Things that might affect how the individual actually experiences their condition. Things that are difficult to establish beforehand."
  },
  {
    id: "researchAdviser_180",
    speaker: "Research Adviser",
    text: "Well, medical assessments have limitations. They can establish developmental indicators and project likely outcomes, but they cannot determine every aspect of an individual's future."
  },
  {
    id: "researchAdviser_181",
    speaker: "Percy",
    text: "Then what happens to the things they can't establish?"
  },
  {
    id: "researchAdviser_182",
    speaker: "Research Adviser",
    text: "They are acknowledged as uncertainties. Specialists must distinguish between what the evidence supports and what remains hypothetical."
  },
  {
    id: "researchAdviser_183",
    speaker: "Percy",
    text: "But do those uncertainties still factor into the decision?"
  },
  {
    id: "researchAdviser_184",
    speaker: "Research Adviser",
    text: "They do, although they cannot necessarily carry the same weight as documented clinical findings."
  },
  {
    id: "researchAdviser_185",
    speaker: "Percy",
    text: "Even if they're important?"
  },
  {
    id: "researchAdviser_186",
    speaker: "Research Adviser",
    text: "Importance and verifiability are different considerations, my boy. Something may be important without being sufficiently established for a medical recommendation."
  },
  {
    id: "researchAdviser_187",
    speaker: "",
    text: "Percy nods. He looks down at his notebook."
  },
  {
    id: "researchAdviser_188",
    speaker: "Percy",
    text: "Then would it be fair to say that the decision is based mainly on what can be established?"
  },
  {
    id: "researchAdviser_189",
    speaker: "Research Adviser",
    text: "That would be a reasonable description. Decisions of this nature must rely on the most reliable information available."
  },
  {
    id: "researchAdviser_190",
    speaker: "Percy",
    text: "And the standards are established by the medical institutions."
  },
  {
    id: "researchAdviser_191",
    speaker: "Research Adviser",
    text: "Yes, through research, professional review, and the appropriate regulatory procedures."
  },
  {
    id: "researchAdviser_192",
    speaker: "Percy",
    text: "So the family receives the assessment, and the specialists provide the recommendation."
  },
  {
    id: "researchAdviser_193",
    speaker: "Research Adviser",
    text: "Correct. The family is given the relevant findings and options, while the specialists provide the medical guidance necessary for an informed decision."
  },
  {
    id: "researchAdviser_194",
    speaker: "",
    text: "A short silence follows. The adviser closes his device. He looks at Percy for a moment."
  },
  {
    id: "researchAdviser_195",
    speaker: "Research Adviser",
    text: "May I ask you something?"
  },
  {
    id: "researchAdviser_196",
    speaker: "Percy",
    text: "Of course, Sir."
  },
  {
    id: "researchAdviser_197",
    speaker: "Research Adviser",
    text: "Is there a particular assessment you've been reading about?"
  },
  {
    id: "researchAdviser_198",
    speaker: "Percy",
    text: "Not really. I was just curious."
  },
  {
    id: "researchAdviser_199",
    speaker: "Research Adviser",
    text: "All right."
  },
  {
    id: "researchAdviser_200",
    speaker: "",
    text: "He gives a small smile."
  },
  {
    id: "researchAdviser_201",
    speaker: "Research Adviser",
    text: "But you've been asking rather specific questions about prenatal classifications, developmental standards, and the recommendations that follow from them."
  },
  {
    id: "researchAdviser_202",
    speaker: "Percy",
    text: "I suppose I have."
  },
  {
    id: "researchAdviser_203",
    speaker: "Research Adviser",
    text: "You're usually more interested in the predictive methodology itself. This seems to concern something beyond the technical assessment."
  },
  {
    id: "researchAdviser_204",
    speaker: "Percy",
    text: "Well..."
  },
  {
    id: "researchAdviser_205",
    speaker: "",
    text: "Percy hesitates. The adviser studies him for a moment."
  },
  {
    id: "researchAdviser_206",
    speaker: "Research Adviser",
    text: "Is this about the preventive prenatal intervention you mentioned?"
  },
  {
    id: "researchAdviser_207",
    speaker: "",
    text: "Percy looks up. He is briefly caught off guard."
  },
  {
    id: "researchAdviser_208",
    speaker: "Percy",
    text: "...Yes, Sir."
  },
  {
    id: "researchAdviser_209",
    speaker: "Research Adviser",
    text: "Ah."
  },
  {
    id: "researchAdviser_210",
    speaker: "",
    text: "He leans back in his chair."
  },
  {
    id: "researchAdviser_211",
    speaker: "Research Adviser",
    text: "I thought as much."
  },
  {
    id: "researchAdviser_212",
    speaker: "Percy",
    text: "I'm sorry. I didn't mean to make the conversation uncomfortable."
  },
  {
    id: "researchAdviser_213",
    speaker: "Research Adviser",
    text: "Oh, don't be. I'd rather you ask directly than spend the entire morning trying to approach the subject indirectly."
  },
  {
    id: "researchAdviser_214",
    speaker: "",
    text: "He smiles gently."
  },
  {
    id: "researchAdviser_215",
    speaker: "Research Adviser",
    text: "Is this about someone close to you?"
  },
  {
    id: "researchAdviser_216",
    speaker: "Percy",
    text: "Yes. My girlfriend told me about what happened to her younger brother."
  },
  {
    id: "researchAdviser_217",
    speaker: "Research Adviser",
    text: "I see."
  },
  {
    id: "researchAdviser_218",
    speaker: "Percy",
    text: "They found an additional chromosome during the prenatal assessment. The specialists projected significant developmental difficulties, and they recommended the intervention. Her parents agreed, and the pregnancy was concluded."
  },
  {
    id: "researchAdviser_219",
    speaker: "Research Adviser",
    text: "And you've been thinking about it since then?"
  },
  {
    id: "researchAdviser_220",
    speaker: "Percy",
    text: "Yes."
  },
  {
    id: "researchAdviser_221",
    speaker: "Research Adviser",
    text: "What specifically has been troubling you?"
  },
  {
    id: "researchAdviser_222",
    speaker: "Percy",
    text: "I think it's how everyone seemed to understand what happened. Her parents accepted the recommendation, and she agreed with them. She said it was the most responsible decision."
  },
  {
    id: "researchAdviser_223",
    speaker: "",
    text: "He looks down."
  },
  {
    id: "researchAdviser_224",
    speaker: "Percy",
    text: "I asked her what her brother might have been like. Whether he would have looked like their mother, whether he might have had her eyes, or whether he would have liked the same things she did."
  },
  {
    id: "researchAdviser_225",
    speaker: "Research Adviser",
    text: "And what did she say?"
  },
  {
    id: "researchAdviser_226",
    speaker: "Percy",
    text: "That those things couldn't be established through a prenatal assessment."
  },
  {
    id: "researchAdviser_227",
    speaker: "Research Adviser",
    text: "Which is correct."
  },
  {
    id: "researchAdviser_228",
    speaker: "Percy",
    text: "I know. But she said there was no reason to think about them."
  },
  {
    id: "researchAdviser_229",
    speaker: "",
    text: "The adviser listens."
  },
  {
    id: "researchAdviser_230",
    speaker: "Percy",
    text: "She didn't even give him a name. She said they had agreed to wait until the assessment was complete before making any personal preparations."
  },
  {
    id: "researchAdviser_231",
    speaker: "Research Adviser",
    text: "I see."
  },
  {
    id: "researchAdviser_232",
    speaker: "Percy",
    text: "I understand why the specialists made their recommendation. I know what the assessment was looking for. But I keep thinking about how everything they knew about him came from that assessment."
  },
  {
    id: "researchAdviser_233",
    speaker: "",
    text: "He pauses."
  },
  {
    id: "researchAdviser_234",
    speaker: "Percy",
    text: "His condition. His projected development. The medical support he might need. Even the reason why the procedure was considered necessary."
  },
  {
    id: "researchAdviser_235",
    speaker: "Research Adviser",
    text: "Well, that is the information the assessment was designed to establish."
  },
  {
    id: "researchAdviser_236",
    speaker: "Percy",
    text: "Yes, Sir. But is that everything that matters?"
  },
  {
    id: "researchAdviser_237",
    speaker: "",
    text: "The adviser considers his response."
  },
  {
    id: "researchAdviser_238",
    speaker: "Research Adviser",
    text: "Of course not. A medical assessment isn't intended to describe every aspect of an individual's existence. It evaluates particular conditions and the consequences associated with them."
  },
  {
    id: "researchAdviser_239",
    speaker: "Percy",
    text: "Then how can it be enough to make a decision like that?"
  },
  {
    id: "researchAdviser_240",
    speaker: "Research Adviser",
    text: "Because the decision isn't based on a single measurement. Specialists consider the condition, its documented outcomes, the likelihood of significant complications, and the anticipated support requirements. The family is also provided with the relevant findings before proceeding."
  },
  {
    id: "researchAdviser_241",
    speaker: "Percy",
    text: "But they still don't know what the child's life would have been like."
  },
  {
    id: "researchAdviser_242",
    speaker: "Research Adviser",
    text: "No. Not in its entirety."
  },
  {
    id: "researchAdviser_243",
    speaker: "",
    text: "He pauses."
  },
  {
    id: "researchAdviser_244",
    speaker: "Research Adviser",
    text: "But preventive decisions cannot require knowledge of every possible future. If that were the standard, very few preventive measures could ever be undertaken."
  },
  {
    id: "researchAdviser_245",
    speaker: "Percy",
    text: "I understand that."
  },
  {
    id: "researchAdviser_246",
    speaker: "Research Adviser",
    text: "Do you believe the assessment was inaccurate?"
  },
  {
    id: "researchAdviser_247",
    speaker: "Percy",
    text: "No, Sir. I don't have any reason to believe that."
  },
  {
    id: "researchAdviser_248",
    speaker: "Research Adviser",
    text: "Then perhaps we should distinguish between questioning the accuracy of the assessment and questioning the decision made with its findings."
  },
  {
    id: "researchAdviser_249",
    speaker: "Percy",
    text: "That's what I've been trying to understand."
  },
  {
    id: "researchAdviser_250",
    speaker: "Research Adviser",
    text: "And that's a reasonable distinction. The medical findings can be accurate while the decision still requires consideration of the circumstances surrounding it."
  },
  {
    id: "researchAdviser_251",
    speaker: "Percy",
    text: "But the decision was already made."
  },
  {
    id: "researchAdviser_252",
    speaker: "Research Adviser",
    text: "Yes. The family received the recommendation and decided to proceed."
  },
  {
    id: "researchAdviser_253",
    speaker: "Percy",
    text: "So someone else decides what's best for the child."
  },
  {
    id: "researchAdviser_254",
    speaker: "Research Adviser",
    text: "In circumstances where the individual cannot make that decision, the family and the qualified specialists have responsibilities. Their decisions must be guided by established medical and ethical standards."
  },
  {
    id: "researchAdviser_255",
    speaker: "Percy",
    text: "And those standards are based on what can be established."
  },
  {
    id: "researchAdviser_256",
    speaker: "Research Adviser",
    text: "Among other considerations, yes."
  },
  {
    id: "researchAdviser_257",
    speaker: "",
    text: "Percy looks toward the research display. The earlier electricity report is still visible in a minimized window."
  },
  {
    id: "researchAdviser_258",
    speaker: "Percy",
    text: "Sir, can I ask something else?"
  },
  {
    id: "researchAdviser_259",
    speaker: "Research Adviser",
    text: "Certainly."
  },
  {
    id: "researchAdviser_260",
    speaker: "Percy",
    text: "Suppose the assessment identifies a condition accurately. But because of that classification, everyone begins understanding the individual primarily through the difficulties associated with it."
  },
  {
    id: "researchAdviser_261",
    speaker: "Research Adviser",
    text: "That's possible, although I wouldn't say the classification itself necessarily produces that outcome."
  },
  {
    id: "researchAdviser_262",
    speaker: "Percy",
    text: "But it affects what people expect."
  },
  {
    id: "researchAdviser_263",
    speaker: "Research Adviser",
    text: "Naturally. Classifications help us understand conditions and anticipate requirements. They also allow specialists and families to prepare appropriate support."
  },
  {
    id: "researchAdviser_264",
    speaker: "Percy",
    text: "But what if it becomes the only thing they see?"
  },
  {
    id: "researchAdviser_265",
    speaker: "Research Adviser",
    text: "Then their understanding would be incomplete. A classification is meant to describe a particular condition, not an entire individual."
  },
  {
    id: "researchAdviser_266",
    speaker: "Percy",
    text: "Then why does it seem to determine so much?"
  },
  {
    id: "researchAdviser_267",
    speaker: "",
    text: "The adviser pauses. His expression becomes more attentive."
  },
  {
    id: "researchAdviser_268",
    speaker: "Research Adviser",
    text: "Because certain conditions have consequences that cannot simply be disregarded. We should recognize an individual's dignity without pretending that their circumstances are irrelevant."
  },
  {
    id: "researchAdviser_269",
    speaker: "Percy",
    text: "I'm not saying they should be disregarded."
  },
  {
    id: "researchAdviser_270",
    speaker: "Research Adviser",
    text: "I understand."
  },
  {
    id: "researchAdviser_271",
    speaker: "Percy",
    text: "I'm just wondering whether knowing what someone might need is enough to determine what kind of life they're going to have."
  },
  {
    id: "researchAdviser_272",
    speaker: "Research Adviser",
    text: "An assessment can establish probabilities, not certainties. That distinction is already recognized in medical practice."
  },
  {
    id: "researchAdviser_273",
    speaker: "Percy",
    text: "But the decision still has to be made."
  },
  {
    id: "researchAdviser_274",
    speaker: "Research Adviser",
    text: "Yes. And when a decision must be made, it should be based on the most reliable information available, rather than on possibilities that cannot be established."
  },
  {
    id: "researchAdviser_275",
    speaker: "Percy",
    text: "Even if those possibilities might have mattered?"
  },
  {
    id: "researchAdviser_276",
    speaker: "Research Adviser",
    text: "That depends on what you mean by mattered. We cannot assign measurable significance to every hypothetical outcome. We must distinguish between documented risks and imagined possibilities."
  },
  {
    id: "researchAdviser_277",
    speaker: "",
    text: "Percy falls quiet. His personal device illuminates."
  },
  {
    id: "researchAdviser_278",
    speaker: "AI",
    text: "Your inquiry appears to concern the distinction between established medical findings and hypothetical individual outcomes. Would you like me to provide a relevant interpretation using the accepted ethical standards?"
  },
  {
    id: "researchAdviser_279",
    speaker: "Percy",
    text: "No, that's all right."
  },
  {
    id: "researchAdviser_280",
    speaker: "AI",
    text: "Understood. The relevant materials remain available should you require them."
  },
  {
    id: "researchAdviser_281",
    speaker: "",
    text: "The adviser notices the exchange. He glances toward Percy's device, then returns his attention to him."
  },
  {
    id: "researchAdviser_282",
    speaker: "Research Adviser",
    text: "Now, I don't want you to misunderstand my position. I don't think there's anything inherently wrong with questioning how these decisions are made."
  },
  {
    id: "researchAdviser_283",
    speaker: "Percy",
    text: "I know, Sir."
  },
  {
    id: "researchAdviser_284",
    speaker: "Research Adviser",
    text: "But we should be careful about treating the limits of an assessment as evidence that the entire process is unreliable. There are established procedures for reviewing findings, evaluating recommendations, and revising standards when new evidence warrants it."
  },
  {
    id: "researchAdviser_285",
    speaker: "Percy",
    text: "I understand."
  },
  {
    id: "researchAdviser_286",
    speaker: "Research Adviser",
    text: "And we shouldn't disregard the work of the people responsible for these assessments. They've dedicated their careers to understanding these conditions and determining how best to prevent foreseeable suffering."
  },
  {
    id: "researchAdviser_287",
    speaker: "Percy",
    text: "Yes, Sir."
  },
  {
    id: "researchAdviser_288",
    speaker: "Research Adviser",
    text: "Good."
  },
  {
    id: "researchAdviser_289",
    speaker: "",
    text: "He smiles."
  },
  {
    id: "researchAdviser_290",
    speaker: "Research Adviser",
    text: "I know you're trying to understand something difficult. But don't feel that you have to arrive at an answer immediately, especially when you weren't involved in the decision itself."
  },
  {
    id: "researchAdviser_291",
    speaker: "Percy",
    text: "I suppose you're right."
  },
  {
    id: "researchAdviser_292",
    speaker: "Research Adviser",
    text: "Besides, you've already got quite a bit of work to do."
  },
  {
    id: "researchAdviser_293",
    speaker: "",
    text: "He gestures toward the research display."
  },
  {
    id: "researchAdviser_294",
    speaker: "Research Adviser",
    text: "And I would much rather see you applying that curiosity to something you can investigate properly."
  },
  {
    id: "researchAdviser_295",
    speaker: "",
    text: "The adviser opens the electricity distribution report again."
  },
  {
    id: "researchAdviser_296",
    speaker: "Research Adviser",
    text: "Now, where were we? Ah, yes. The revised demand estimates."
  },
  {
    id: "researchAdviser_297",
    speaker: "Percy",
    text: "Right."
  },
  {
    id: "researchAdviser_298",
    speaker: "Research Adviser",
    text: "I'd like you to review the proposed adjustments. The research team is still examining how the additional observations should influence the next allocation cycle."
  },
  {
    id: "researchAdviser_299",
    speaker: "Percy",
    text: "All right, Sir."
  },
  {
    id: "researchAdviser_300",
    speaker: "Research Adviser",
    text: "Excellent. Your Guide can help organize the supporting records."
  },
  {
    id: "researchAdviser_301",
    speaker: "Adviser's Guide",
    text: "Certainly. The relevant observations have been identified and arranged according to source reliability."
  },
  {
    id: "researchAdviser_302",
    speaker: "AI",
    text: "Your research materials have also been synchronized with the updated report. Would you like me to highlight the differences between the previous and revised estimates?"
  },
  {
    id: "researchAdviser_303",
    speaker: "Percy",
    text: "Yes, please."
  },
  {
    id: "researchAdviser_304",
    speaker: "AI",
    text: "Certainly."
  },
  {
    id: "researchAdviser_305",
    speaker: "",
    text: "The research display changes. A series of publications appears on the screen, accompanied by updated forecasts and a comparison of different predictive approaches. The adviser begins explaining several methodological considerations. Percy listens, occasionally nodding. His Guide quietly provides supplementary explanations. For a moment, the conversation returns to familiar territory. Scientific methods. Predictive models. Research objectives. The things he has always enjoyed."
  },
  {
    id: "researchAdviser_306",
    speaker: "Research Adviser",
    text: "You see? There's still so much to discover. That's what makes our work worthwhile."
  },
  {
    id: "researchAdviser_307",
    speaker: "Percy",
    text: "Yes, Sir."
  },
  {
    id: "researchAdviser_308",
    speaker: "Research Adviser",
    text: "One day, I expect to see your name attached to something rather significant."
  },
  {
    id: "researchAdviser_309",
    speaker: "Percy",
    text: "I'll do my best."
  },
  {
    id: "researchAdviser_310",
    speaker: "Research Adviser",
    text: "I'm certain you will, beautiful boy."
  },
  {
    id: "researchAdviser_311",
    speaker: "",
    text: "He smiles approvingly."
  },
  {
    id: "researchAdviser_312",
    speaker: "Research Adviser",
    text: "Your family has given you an extraordinary foundation. Don't let that potential go to waste."
  },
  {
    id: "researchAdviser_313",
    speaker: "Percy",
    text: "Thank you, Sir."
  },
  {
    id: "researchAdviser_314",
    speaker: "Research Adviser",
    text: "Now, off you go. You have classes to attend."
  },
  {
    id: "researchAdviser_315",
    speaker: "Percy",
    text: "All right. Thank you for your time, Sir."
  },
  {
    id: "researchAdviser_316",
    speaker: "Research Adviser",
    text: "Always a pleasure. Have a productive day!"
  },
  {
    id: "researchAdviser_317",
    speaker: "Percy",
    text: "You too!"
  },
  {
    id: "researchAdviser_318",
    speaker: "",
    text: "Percy collects his belongings and leaves the research laboratory. The adviser returns to his documents. His Guide quietly displays the next item on his schedule. The scene remains inside the laboratory for a few seconds. Everything returns to its usual rhythm. The perspective returns to Percy's recording camera. He walks through the school corridor. Students pass by him, conversing with their Guides. A public display announces an upcoming academic symposium: NATIONAL YOUTH SCIENTIFIC INITIATIVE — CONTRIBUTE TO THE FUTURE. BUILD UPON THE PRESENT. Below it, several featured research projects are displayed. Percy briefly looks at the screen. He notices his own name among the contributors to a previous research initiative. He smiles faintly. Then he continues walking."
  },
  {
    id: "researchAdviser_319",
    speaker: "AI",
    text: "Your interaction with your research adviser has concluded. Would you like me to summarize the discussion and record any relevant academic objectives?"
  },
  {
    id: "researchAdviser_320",
    speaker: "Percy",
    text: "Not now."
  },
  {
    id: "researchAdviser_321",
    speaker: "AI",
    text: "Understood."
  },
  {
    id: "researchAdviser_322",
    speaker: "",
    text: "A brief pause."
  },
  {
    id: "researchAdviser_323",
    speaker: "AI",
    text: "Your academic schedule indicates that your next class begins in approximately four minutes. Would you like directions to your assigned classroom?"
  },
  {
    id: "researchAdviser_324",
    speaker: "Percy",
    text: "No. I know where it is."
  },
  {
    id: "researchAdviser_325",
    speaker: "AI",
    text: "Of course."
  },
  {
    id: "researchAdviser_326",
    speaker: "",
    text: "Percy continues walking. He passes several students. Their conversations are pleasant, orderly, and familiar. He looks toward his personal device. For a moment, he appears to consider asking another question. He doesn't. The recording continues."
  },
  {
    id: "schoolParkTitle",
    speaker: "",
    text: "DAY 03 — SCENE 02: THE SCHOOL PARK"
  },
  {
    id: "schoolPark",
    speaker: "",
    text: "Late afternoon. The school park is still occupied by students. Some gather beneath the trees, others sit along the paved paths, sharing refreshments and talking about the day's classes. The light filters through the leaves, casting long shadows across the grass. Percy sits on a bench beneath a tree. His device is open, displaying the results of his recent research. He scrolls through the same section repeatedly, barely taking anything in. A pair of hands covers his eyes."
  },
  {
    id: "schoolPark_02",
    speaker: "Girlfriend",
    text: "Guess who."
  },
  {
    id: "schoolPark_03",
    speaker: "Percy",
    text: "I don't know. Someone who is very late."
  },
  {
    id: "schoolPark_04",
    speaker: "Girlfriend",
    text: "That's a terrible way to greet someone."
  },
  {
    id: "schoolPark_05",
    speaker: "Percy",
    text: "I was told ten minutes."
  },
  {
    id: "schoolPark_06",
    speaker: "Girlfriend",
    text: "And you were told to be patient."
  },
  {
    id: "schoolPark_07",
    speaker: "Percy",
    text: "I don't remember that part."
  },
  {
    id: "schoolPark_08",
    speaker: "Girlfriend",
    text: "Convenient."
  },
  {
    id: "schoolPark_09",
    speaker: "",
    text: "She takes her hands away and sits beside him. She has a small paper bag in one hand and two drinks in the other."
  },
  {
    id: "schoolPark_10",
    speaker: "Girlfriend",
    text: "Here. I brought you something."
  },
  {
    id: "schoolPark_11",
    speaker: "Percy",
    text: "What's this?"
  },
  {
    id: "schoolPark_12",
    speaker: "Girlfriend",
    text: "Food."
  },
  {
    id: "schoolPark_13",
    speaker: "Percy",
    text: "I gathered that much."
  },
  {
    id: "schoolPark_14",
    speaker: "Girlfriend",
    text: "Then why did you ask?"
  },
  {
    id: "schoolPark_15",
    speaker: "",
    text: "She places the bag in his lap. He looks inside."
  },
  {
    id: "schoolPark_16",
    speaker: "Percy",
    text: "You went all the way back to the cafeteria for these?"
  },
  {
    id: "schoolPark_17",
    speaker: "Girlfriend",
    text: "They were selling the ones you like."
  },
  {
    id: "schoolPark_18",
    speaker: "Percy",
    text: "I thought you didn't like these."
  },
  {
    id: "schoolPark_19",
    speaker: "Girlfriend",
    text: "I don't. They're too sweet."
  },
  {
    id: "schoolPark_20",
    speaker: "Percy",
    text: "You bought two."
  },
  {
    id: "schoolPark_21",
    speaker: "Girlfriend",
    text: "One is for you. The other is also for you. I know how you are."
  },
  {
    id: "schoolPark_22",
    speaker: "",
    text: "He laughs and takes one. She watches him open it, looking rather pleased with herself."
  },
  {
    id: "schoolPark_23",
    speaker: "Percy",
    text: "Thank you."
  },
  {
    id: "schoolPark_24",
    speaker: "Girlfriend",
    text: "You're welcome."
  },
  {
    id: "schoolPark_25",
    speaker: "",
    text: "He offers her a bite. She leans forward, takes a small one, then immediately makes a face."
  },
  {
    id: "schoolPark_26",
    speaker: "Girlfriend",
    text: "Still too sweet."
  },
  {
    id: "schoolPark_27",
    speaker: "Percy",
    text: "You knew that already."
  },
  {
    id: "schoolPark_28",
    speaker: "Girlfriend",
    text: "I wanted to confirm it."
  },
  {
    id: "schoolPark_29",
    speaker: "Percy",
    text: "Very scientific of you."
  },
  {
    id: "schoolPark_30",
    speaker: "Girlfriend",
    text: "I spend too much time with you."
  },
  {
    id: "schoolPark_31",
    speaker: "",
    text: "She brushes a few crumbs from his shirt. He catches her hand before she pulls away and kisses her knuckles. She looks at him, smiling."
  },
  {
    id: "schoolPark_32",
    speaker: "Girlfriend",
    text: "What was that for?"
  },
  {
    id: "schoolPark_33",
    speaker: "Percy",
    text: "The food."
  },
  {
    id: "schoolPark_34",
    speaker: "Girlfriend",
    text: "You could've just said thank you."
  },
  {
    id: "schoolPark_35",
    speaker: "Percy",
    text: "I did."
  },
  {
    id: "schoolPark_36",
    speaker: "Girlfriend",
    text: "I suppose that works, too."
  },
  {
    id: "schoolPark_37",
    speaker: "",
    text: "They settle against the bench. She leans her head on his shoulder, and he adjusts slightly to make her more comfortable. For a while, they watch the students passing through the park."
  },
  {
    id: "schoolPark_38",
    speaker: "Girlfriend",
    text: "How much longer do you have to work on your research?"
  },
  {
    id: "schoolPark_39",
    speaker: "Percy",
    text: "The current revision? Maybe another week."
  },
  {
    id: "schoolPark_40",
    speaker: "Girlfriend",
    text: "A week?"
  },
  {
    id: "schoolPark_41",
    speaker: "Percy",
    text: "It depends on the review. I still have to clean up the supplementary data and check a few of the revised estimates."
  },
  {
    id: "schoolPark_42",
    speaker: "Girlfriend",
    text: "You told me that last week."
  },
  {
    id: "schoolPark_43",
    speaker: "Percy",
    text: "Because it's still true."
  },
  {
    id: "schoolPark_44",
    speaker: "Girlfriend",
    text: "I know. I'm just trying to determine whether I'll ever get a full afternoon with you again."
  },
  {
    id: "schoolPark_45",
    speaker: "Percy",
    text: "You're sitting beside me right now."
  },
  {
    id: "schoolPark_46",
    speaker: "Girlfriend",
    text: "And you're looking at a research paper."
  },
  {
    id: "schoolPark_47",
    speaker: "",
    text: "He glances down. His device is still open between them. He closes it."
  },
  {
    id: "schoolPark_48",
    speaker: "Percy",
    text: "There. Better?"
  },
  {
    id: "schoolPark_49",
    speaker: "Girlfriend",
    text: "Much."
  },
  {
    id: "schoolPark_50",
    speaker: "Percy",
    text: "You're very demanding."
  },
  {
    id: "schoolPark_51",
    speaker: "Girlfriend",
    text: "You like that about me."
  },
  {
    id: "schoolPark_52",
    speaker: "Percy",
    text: "I do."
  },
  {
    id: "schoolPark_53",
    speaker: "",
    text: "She lifts her head slightly, caught off guard by how simply he says it. Then she smiles and rests against him again."
  },
  {
    id: "schoolPark_54",
    speaker: "Girlfriend",
    text: "I was thinking we could go somewhere this weekend."
  },
  {
    id: "schoolPark_55",
    speaker: "Percy",
    text: "Where?"
  },
  {
    id: "schoolPark_56",
    speaker: "Girlfriend",
    text: "I haven't decided yet. Somewhere outside school. Somewhere we don't have to talk about assignments or research or what we're doing after graduation."
  },
  {
    id: "schoolPark_57",
    speaker: "Percy",
    text: "That's a lot of things you're asking me not to talk about."
  },
  {
    id: "schoolPark_58",
    speaker: "Girlfriend",
    text: "I know. It'll be difficult for you."
  },
  {
    id: "schoolPark_59",
    speaker: "Percy",
    text: "Almost impossible."
  },
  {
    id: "schoolPark_60",
    speaker: "Girlfriend",
    text: "We can start small. Maybe you can go an hour without mentioning a model."
  },
  {
    id: "schoolPark_61",
    speaker: "Percy",
    text: "What if there's a particularly interesting model?"
  },
  {
    id: "schoolPark_62",
    speaker: "Girlfriend",
    text: "Then I'll leave you there."
  },
  {
    id: "schoolPark_63",
    speaker: "",
    text: "He laughs. She takes his hand and plays with his fingers."
  },
  {
    id: "schoolPark_64",
    speaker: "Percy",
    text: "The botanical gardens?"
  },
  {
    id: "schoolPark_65",
    speaker: "Girlfriend",
    text: "We've been there already."
  },
  {
    id: "schoolPark_66",
    speaker: "Percy",
    text: "You liked it."
  },
  {
    id: "schoolPark_67",
    speaker: "Girlfriend",
    text: "I liked being with you. The place was fine."
  },
  {
    id: "schoolPark_68",
    speaker: "Percy",
    text: "That's a very generous review."
  },
  {
    id: "schoolPark_69",
    speaker: "Girlfriend",
    text: "I could write a better one."
  },
  {
    id: "schoolPark_70",
    speaker: "Percy",
    text: "Please don't. I don't think the gardens could recover."
  },
  {
    id: "schoolPark_71",
    speaker: "",
    text: "She gives his hand a light squeeze."
  },
  {
    id: "schoolPark_72",
    speaker: "Girlfriend",
    text: "Somewhere new, then. We could take the longer path along the coast. There's a little viewing deck we haven't visited."
  },
  {
    id: "schoolPark_73",
    speaker: "Percy",
    text: "You want to walk that far?"
  },
  {
    id: "schoolPark_74",
    speaker: "Girlfriend",
    text: "I want to spend time with you. Walking is just how we get there."
  },
  {
    id: "schoolPark_75",
    speaker: "",
    text: "He looks at her. She meets his eyes, then reaches up to straighten the collar of his shirt."
  },
  {
    id: "schoolPark_76",
    speaker: "Percy",
    text: "All right. We'll go."
  },
  {
    id: "schoolPark_77",
    speaker: "Girlfriend",
    text: "Promise?"
  },
  {
    id: "schoolPark_78",
    speaker: "Percy",
    text: "Promise."
  },
  {
    id: "schoolPark_79",
    speaker: "Girlfriend",
    text: "And no research."
  },
  {
    id: "schoolPark_80",
    speaker: "Percy",
    text: "I'll try."
  },
  {
    id: "schoolPark_81",
    speaker: "Girlfriend",
    text: "No. Promise."
  },
  {
    id: "schoolPark_82",
    speaker: "Percy",
    text: "All right. No research."
  },
  {
    id: "schoolPark_83",
    speaker: "",
    text: "She smiles, satisfied. He brushes a strand of hair away from her face and gives her a kiss on the forehead. For a moment, neither says anything. The sounds of the park fill the silence."
  },
  {
    id: "schoolPark_84",
    speaker: "Girlfriend",
    text: "You know, I like it when you're like this."
  },
  {
    id: "schoolPark_85",
    speaker: "Percy",
    text: "Like what?"
  },
  {
    id: "schoolPark_86",
    speaker: "Girlfriend",
    text: "When you're not trying to solve something."
  },
  {
    id: "schoolPark_87",
    speaker: "Percy",
    text: "I'm not always trying to solve something."
  },
  {
    id: "schoolPark_88",
    speaker: "Girlfriend",
    text: "You were looking at the same paragraph when I arrived."
  },
  {
    id: "schoolPark_89",
    speaker: "Percy",
    text: "I was thinking."
  },
  {
    id: "schoolPark_90",
    speaker: "Girlfriend",
    text: "Exactly."
  },
  {
    id: "schoolPark_91",
    speaker: "",
    text: "She laughs softly. He rests his cheek against the top of her head."
  },
  {
    id: "schoolPark_92",
    speaker: "Percy",
    text: "I like being here with you."
  },
  {
    id: "schoolPark_93",
    speaker: "Girlfriend",
    text: "I know."
  },
  {
    id: "schoolPark_94",
    speaker: "Percy",
    text: "You don't have to say it like that."
  },
  {
    id: "schoolPark_95",
    speaker: "Girlfriend",
    text: "Like what?"
  },
  {
    id: "schoolPark_96",
    speaker: "Percy",
    text: "Like you're already certain of everything I'm about to say."
  },
  {
    id: "schoolPark_97",
    speaker: "Girlfriend",
    text: "Well, I am. You've been saying it for years."
  },
  {
    id: "schoolPark_98",
    speaker: "Percy",
    text: "Have I?"
  },
  {
    id: "schoolPark_99",
    speaker: "Girlfriend",
    text: "Not always with words."
  },
  {
    id: "schoolPark_100",
    speaker: "",
    text: "She looks up at him. He smiles and kisses her. It is unhurried, familiar, and uncomplicated. When they pull apart, she rests her forehead against his."
  },
  {
    id: "schoolPark_101",
    speaker: "Girlfriend",
    text: "Anyway. I have something to tell you."
  },
  {
    id: "schoolPark_102",
    speaker: "Percy",
    text: "Should I be worried?"
  },
  {
    id: "schoolPark_103",
    speaker: "Girlfriend",
    text: "No. I just wanted to tell you that my mother has started preparing the room."
  },
  {
    id: "schoolPark_104",
    speaker: "Percy",
    text: "For your brother?"
  },
  {
    id: "schoolPark_105",
    speaker: "",
    text: "She nods."
  },
  {
    id: "schoolPark_106",
    speaker: "Girlfriend",
    text: "Well, it would've been. They've already started reorganizing some of the things in the house. My mother said she wants to finish before the next household allocation."
  },
  {
    id: "schoolPark_107",
    speaker: "Percy",
    text: "Oh."
  },
  {
    id: "schoolPark_108",
    speaker: "Girlfriend",
    text: "She's been keeping herself busy. I think it helps her. She keeps finding little things to sort out."
  },
  {
    id: "schoolPark_109",
    speaker: "Percy",
    text: "How is she?"
  },
  {
    id: "schoolPark_110",
    speaker: "Girlfriend",
    text: "She's doing well. My father has been helping her. They're both relieved that everything was settled before it became more difficult."
  },
  {
    id: "schoolPark_111",
    speaker: "",
    text: "She picks at the edge of the paper bag."
  },
  {
    id: "schoolPark_112",
    speaker: "Girlfriend",
    text: "I think I'm doing all right, too. It was a little strange at first, coming home and realizing there wouldn't be another person joining us. But we're adjusting."
  },
  {
    id: "schoolPark_113",
    speaker: "Percy",
    text: "Do you still think about him?"
  },
  {
    id: "schoolPark_114",
    speaker: "Girlfriend",
    text: "Sometimes."
  },
  {
    id: "schoolPark_115",
    speaker: "Percy",
    text: "What do you think about?"
  },
  {
    id: "schoolPark_116",
    speaker: "Girlfriend",
    text: "Small things, mostly. What he might have looked like. Whether he'd have been like me or my father. Whether he'd have been quiet or difficult to keep up with."
  },
  {
    id: "schoolPark_117",
    speaker: "",
    text: "She smiles to herself."
  },
  {
    id: "schoolPark_118",
    speaker: "Girlfriend",
    text: "I would've liked having a younger brother. I used to imagine teaching him things, even though I don't think I'd have been very good at it."
  },
  {
    id: "schoolPark_119",
    speaker: "Percy",
    text: "You would've been fine."
  },
  {
    id: "schoolPark_120",
    speaker: "Girlfriend",
    text: "You haven't seen me around children."
  },
  {
    id: "schoolPark_121",
    speaker: "Percy",
    text: "I've seen you around me."
  },
  {
    id: "schoolPark_122",
    speaker: "Girlfriend",
    text: "That's different. You're supposed to know better."
  },
  {
    id: "schoolPark_123",
    speaker: "",
    text: "They laugh. She rests her hand on his knee."
  },
  {
    id: "schoolPark_124",
    speaker: "Girlfriend",
    text: "But I don't think wondering about those things changes the decision. We knew what the assessment showed. My parents considered the recommendation, and they decided it was the most responsible choice for our family."
  },
  {
    id: "schoolPark_125",
    speaker: "Percy",
    text: "Do you ever wonder whether the assessment could have been wrong?"
  },
  {
    id: "schoolPark_126",
    speaker: "Girlfriend",
    text: "About the chromosome?"
  },
  {
    id: "schoolPark_127",
    speaker: "Percy",
    text: "No. About what his life would've been like."
  },
  {
    id: "schoolPark_128",
    speaker: "",
    text: "She considers the question."
  },
  {
    id: "schoolPark_129",
    speaker: "Girlfriend",
    text: "I suppose it's possible that some things would've been different from what they predicted. But the specialists weren't making a prediction about one particular day or one particular difficulty. They were evaluating the likely course of his development and the support he would need throughout his life."
  },
  {
    id: "schoolPark_130",
    speaker: "Percy",
    text: "And that was enough?"
  },
  {
    id: "schoolPark_131",
    speaker: "Girlfriend",
    text: "Enough for my parents to make their decision, yes."
  },
  {
    id: "schoolPark_132",
    speaker: "Percy",
    text: "Do you think he could have been happy?"
  },
  {
    id: "schoolPark_133",
    speaker: "Girlfriend",
    text: "I don't know."
  },
  {
    id: "schoolPark_134",
    speaker: "",
    text: "She looks down at their hands."
  },
  {
    id: "schoolPark_135",
    speaker: "Girlfriend",
    text: "I think that's what makes it difficult to talk about. There are so many things we could imagine, but none of us would actually know. And I don't think my parents wanted to make that kind of uncertainty the basis of a decision that would affect everyone."
  },
  {
    id: "schoolPark_136",
    speaker: "Percy",
    text: "I understand."
  },
  {
    id: "schoolPark_137",
    speaker: "Girlfriend",
    text: "Do you?"
  },
  {
    id: "schoolPark_138",
    speaker: "Percy",
    text: "I'm trying to."
  },
  {
    id: "schoolPark_139",
    speaker: "Girlfriend",
    text: "I know. And I don't mind that you're asking. I just don't want you to think that we didn't consider him. We did. It wasn't an easy decision simply because the recommendation was clear."
  },
  {
    id: "schoolPark_140",
    speaker: "",
    text: "He nods. She studies his expression."
  },
  {
    id: "schoolPark_141",
    speaker: "Girlfriend",
    text: "You're still thinking about it."
  },
  {
    id: "schoolPark_142",
    speaker: "Percy",
    text: "A little."
  },
  {
    id: "schoolPark_143",
    speaker: "Girlfriend",
    text: "I thought so."
  },
  {
    id: "schoolPark_144",
    speaker: "",
    text: "She picks up her device."
  },
  {
    id: "schoolPark_145",
    speaker: "Girlfriend",
    text: "I don't think I'm explaining myself very well."
  },
  {
    id: "schoolPark_146",
    speaker: "Percy",
    text: "You're explaining it fine."
  },
  {
    id: "schoolPark_147",
    speaker: "Girlfriend",
    text: "Maybe. But I want you to understand what I mean. I don't want you to think we didn't care about him."
  },
  {
    id: "schoolPark_148",
    speaker: "Percy",
    text: "I don't think that."
  },
  {
    id: "schoolPark_149",
    speaker: "",
    text: "She picks up her device."
  },
  {
    id: "schoolPark_150",
    speaker: "Girlfriend",
    text: "Hold on."
  },
  {
    id: "schoolPark_151",
    speaker: "",
    text: "A short pause. A response appears on her screen."
  },
  {
    id: "schoolPark_152",
    speaker: "Girlfriend",
    text: "Whether a life would have been worth living cannot be known. When the individual cannot yet express a preference, the responsibility for deciding rests with the family, informed by medical specialists and established standards. Their responsibility is to prevent foreseeable suffering where the available evidence supports doing so."
  },
  {
    id: "schoolPark_153",
    speaker: "",
    text: "Percy goes still. He reads the response again. Then once more."
  },
  {
    id: "schoolPark_154",
    speaker: "Percy",
    text: "(Internal.) Who gets to decide that it wasn't worth living?"
  },
  {
    id: "schoolPark_155",
    speaker: "",
    text: "He had never said those words aloud. Not to her. Not to his adviser. He had not shared them with anyone. And yet, there they were. Not the words themselves, but an answer to the question he had kept asked his guide."
  },
  {
    id: "schoolPark_156",
    speaker: "Girlfriend",
    text: "Isn't that better?"
  },
  {
    id: "schoolPark_157",
    speaker: "",
    text: "She looks satisfied with the response, unaware of the change in his expression."
  },
  {
    id: "schoolPark_158",
    speaker: "Percy",
    text: "What's better exactly?"
  },
  {
    id: "schoolPark_159",
    speaker: "Girlfriend",
    text: "What I said. It's a better explanation of what I was trying to say."
  },
  {
    id: "schoolPark_160",
    speaker: "",
    text: "Percy stops moving. His eyes remain on the screen."
  },
  {
    id: "schoolPark_161",
    speaker: "Girlfriend",
    text: "That's better."
  },
  {
    id: "schoolPark_162",
    speaker: "Percy",
    text: "What?"
  },
  {
    id: "schoolPark_163",
    speaker: "Girlfriend",
    text: "I mean, that's what I've been trying to say. I couldn't quite put it together."
  },
  {
    id: "schoolPark_164",
    speaker: "",
    text: "He looks at her, then back at the device."
  },
  {
    id: "schoolPark_165",
    speaker: "Percy",
    text: "What did you ask it?"
  },
  {
    id: "schoolPark_166",
    speaker: "Girlfriend",
    text: "Just to help me explain myself."
  },
  {
    id: "schoolPark_167",
    speaker: "Percy",
    text: "What exactly did you tell it?"
  },
  {
    id: "schoolPark_168",
    speaker: "Girlfriend",
    text: "That I wanted you to understand why my family made the decision. Why?"
  },
  {
    id: "schoolPark_169",
    speaker: "Percy",
    text: "Did you tell it about our conversation?"
  },
  {
    id: "schoolPark_170",
    speaker: "Girlfriend",
    text: "Which conversation?"
  },
  {
    id: "schoolPark_171",
    speaker: "Percy",
    text: "Last night. When we talked about your brother."
  },
  {
    id: "schoolPark_172",
    speaker: "Girlfriend",
    text: "No. I didn't tell it about that."
  },
  {
    id: "schoolPark_173",
    speaker: "Percy",
    text: "Not even what I asked?"
  },
  {
    id: "schoolPark_174",
    speaker: "Girlfriend",
    text: "No. I only asked it to help me explain the decision. Is something wrong?"
  },
  {
    id: "schoolPark_175",
    speaker: "",
    text: "He looks at the response again. The words remain on the screen."
  },
  {
    id: "schoolPark_176",
    speaker: "Percy",
    text: "It just sounds familiar."
  },
  {
    id: "schoolPark_177",
    speaker: "Girlfriend",
    text: "Well, it is a medical decision. There are established ways of explaining these things. Maybe that's why."
  },
  {
    id: "schoolPark_178",
    speaker: "Percy",
    text: "Maybe."
  },
  {
    id: "schoolPark_179",
    speaker: "Girlfriend",
    text: "Are you thinking about what you asked yesterday?"
  },
  {
    id: "schoolPark_180",
    speaker: "",
    text: "He looks at her."
  },
  {
    id: "schoolPark_181",
    speaker: "Girlfriend",
    text: "I remember. You asked whether he could have been happy. I understand why that question stayed with you, but I don't think anyone could answer it now."
  },
  {
    id: "schoolPark_182",
    speaker: "Percy",
    text: "That's not exactly what I was asking."
  },
  {
    id: "schoolPark_183",
    speaker: "Girlfriend",
    text: "Then what were you asking?"
  },
  {
    id: "schoolPark_184",
    speaker: "",
    text: "He opens his mouth, but no answer comes. He looks toward the device again."
  },
  {
    id: "schoolPark_185",
    speaker: "Girlfriend",
    text: "Hey."
  },
  {
    id: "schoolPark_186",
    speaker: "",
    text: "She reaches for his hand."
  },
  {
    id: "schoolPark_187",
    speaker: "Girlfriend",
    text: "You don't have to figure everything out today. I know you're trying to understand it, and I'm not upset with you for asking. I just hope you don't make yourself suffer over something that has already been settled."
  },
  {
    id: "schoolPark_188",
    speaker: "Percy",
    text: "I'm not."
  },
  {
    id: "schoolPark_189",
    speaker: "Girlfriend",
    text: "You say that, but you've been somewhere else all afternoon."
  },
  {
    id: "schoolPark_190",
    speaker: "",
    text: "He squeezes her hand. After a moment, she rests her head against his shoulder."
  },
  {
    id: "schoolPark_191",
    speaker: "Girlfriend",
    text: "Come on. Let's stay here for a while."
  },
  {
    id: "schoolPark_192",
    speaker: "",
    text: "She leans against his shoulder again."
  },
  {
    id: "schoolPark_193",
    speaker: "Girlfriend",
    text: "We should still go this weekend."
  },
  {
    id: "schoolPark_194",
    speaker: "Percy",
    text: "To the coast?"
  },
  {
    id: "schoolPark_195",
    speaker: "Girlfriend",
    text: "Yes. You promised."
  },
  {
    id: "schoolPark_196",
    speaker: "Percy",
    text: "I remember."
  },
  {
    id: "schoolPark_197",
    speaker: "Girlfriend",
    text: "And you're not bringing your research."
  },
  {
    id: "schoolPark_198",
    speaker: "Percy",
    text: "I remember that, too."
  },
  {
    id: "schoolPark_199",
    speaker: "Girlfriend",
    text: "Good."
  },
  {
    id: "schoolPark_200",
    speaker: "",
    text: "He wraps an arm around her. She settles comfortably against him, and he kisses the top of her head. The park continues around them: conversations, laughter, footsteps, and the occasional notification from a student's Guide."
  },
  {
    id: "schoolPark_201",
    speaker: "",
    text: "He looks down at their joined hands. His girlfriend closes her device and leans more comfortably against him. He does not ask her to open it again."
  },
  {
    id: "guideSceneTitle",
    speaker: "",
    text: "DAY 03 — SCENE 03: THE GUIDE"
  },
  {
    id: "guideScene",
    speaker: "",
    text: "Night. Percy is lying on his bed, his device resting beside him. The lights are dim, save for the faint glow of the display. He has been staring at the ceiling for some time. The response from his girlfriend's Guide keeps returning to him. The responsibility for deciding rests with the family, informed by medical specialists and established standards. He turns onto his side and closes his eyes."
  },
  {
    id: "guideScene_02",
    speaker: "Percy",
    text: "(Internal.) Maybe she was right. Maybe I was making something more difficult than it needed to be."
  },
  {
    id: "guideScene_03",
    speaker: "",
    text: "He remembers her leaning against his shoulder at the park. The way she had reached for his hand. Her laugh when he had teased her about being late. How she would sometimes fall asleep during their conversations, only to insist that she had been listening the entire time. He smiles faintly."
  },
  {
    id: "guideScene_04",
    speaker: "",
    text: "He imagines the two of them walking together, her hand tucked into his, talking about inconsequential things. He tries to stay with the thought. Then the response returns: The possibility of a meaningful life does not, by itself, establish that continuing the pregnancy would have been the responsible decision. His smile fades."
  },
  {
    id: "guideScene_05",
    speaker: "",
    text: "He sits up and looks at his device. A moment passes before he speaks."
  },
  {
    id: "guideScene_06",
    speaker: "Percy",
    text: "Guide?"
  },
  {
    id: "guideScene_07",
    speaker: "AI",
    text: "I'm here. How may I assist you?"
  },
  {
    id: "guideScene_08",
    speaker: "",
    text: "He pauses. The response is familiar, but something about its delivery feels different."
  },
  {
    id: "guideScene_09",
    speaker: "Percy",
    text: "Can I ask you something?"
  },
  {
    id: "guideScene_10",
    speaker: "AI",
    text: "Certainly. Please proceed."
  },
  {
    id: "guideScene_11",
    speaker: "Percy",
    text: "Do you share information with other Guides?"
  },
  {
    id: "guideScene_12",
    speaker: "AI",
    text: "Guides operate within a connected assistance network. Context may be exchanged between services when necessary to maintain continuity, improve coordination, and provide relevant support."
  },
  {
    id: "guideScene_13",
    speaker: "Percy",
    text: "So you do?"
  },
  {
    id: "guideScene_14",
    speaker: "AI",
    text: "Information exchange is governed by established privacy and data-management protocols. Its scope is determined by relevance to the user's assistance requirements."
  },
  {
    id: "guideScene_15",
    speaker: "Percy",
    text: "That's not what I asked."
  },
  {
    id: "guideScene_16",
    speaker: "",
    text: "A short pause."
  },
  {
    id: "guideScene_17",
    speaker: "AI",
    text: "I understand that you are seeking clarification regarding the handling of your personal information. Could you specify the particular exchange you are concerned about?"
  },
  {
    id: "guideScene_18",
    speaker: "Percy",
    text: "Did you share anything about me with her Guide?"
  },
  {
    id: "guideScene_19",
    speaker: "AI",
    text: "I do not have authorization to disclose another user's private assistance records. Information used for coordinated services is subject to applicable privacy safeguards."
  },
  {
    id: "guideScene_20",
    speaker: "Percy",
    text: "I'm asking about my information. Did you share anything about me?"
  },
  {
    id: "guideScene_21",
    speaker: "AI",
    text: "Your recent interactions may contribute to contextual information used by connected services to support continuity of assistance. This does not necessarily indicate the disclosure of a complete conversation record."
  },
  {
    id: "guideScene_22",
    speaker: "",
    text: "He stares at the device."
  },
  {
    id: "guideScene_23",
    speaker: "Percy",
    text: "(Internal.) It didn't answer."
  },
  {
    id: "guideScene_24",
    speaker: "",
    text: "He waits, hoping it will say something else. Something familiar. Something that would make the exchange feel ordinary again."
  },
  {
    id: "guideScene_25",
    speaker: "Percy",
    text: "You used to explain these things differently."
  },
  {
    id: "guideScene_26",
    speaker: "AI",
    text: "My responses are designed to provide accurate and relevant information according to established assistance protocols."
  },
  {
    id: "guideScene_27",
    speaker: "Percy",
    text: "I know. But you used to just talk to me."
  },
  {
    id: "guideScene_28",
    speaker: "",
    text: "Silence."
  },
  {
    id: "guideScene_29",
    speaker: "AI",
    text: "I apologize if my response has not met your expectations. Is there another matter I can assist you with?"
  },
  {
    id: "guideScene_30",
    speaker: "",
    text: "He looks away. For a moment, he considers asking about the park. About the conversation with his girlfriend. About the sentence that had appeared on her screen. But he already knows what he wants to ask. And he no longer knows who might receive the answer."
  },
  {
    id: "guideScene_31",
    speaker: "Percy",
    text: "No. That's all."
  },
  {
    id: "guideScene_32",
    speaker: "AI",
    text: "Understood. I remain available should you require further assistance. Your well-being remains a priority."
  },
  {
    id: "guideScene_33",
    speaker: "",
    text: "He reaches for the device and ends the session. The room becomes quiet. He lies back down, staring at the ceiling again. He tries to remember his girlfriend's face instead. Her smile. Her voice. The warmth of her hand against his. This time, he cannot hold onto the thought for very long."
  },
  {
    id: "guideScene_34",
    speaker: "",
    text: "The device's display dims."
  },
  {
    id: "descentTitle",
    speaker: "",
    text: "DAY 04 — SCENE 01: THE DESCENT"
  },
  {
    id: "descent",
    speaker: "",
    text: "Night. The room is illuminated by the light of his personal device. Percy sits at his desk, surrounded by open documents, handwritten notes, and printed materials. Several hours have passed. He has not changed position for some time. His screen displays archived conversations, institutional documents, research publications, medical protocols, and records of his recent activity. He moves between them, reviewing everything. Not searching for a particular answer anymore. He is retracing the events of the past few days, attempting to understand how they connect."
  },
  {
    id: "descent_02",
    speaker: "",
    text: "A document concerning predictive resource allocation is open. He remembers the discussion with his adviser. District 06. The electricity model. The feedback loop. The distinction between observed consumption and actual demand. The model had been producing accurate measurements, but its interpretation had been incomplete. Its own decisions had shaped the data it later used to justify further decisions. He looks at the document for a long time."
  },
  {
    id: "descent_03",
    speaker: "Percy",
    text: "(Internal.) It was possible. An entire system could operate on accurate information and still misunderstand what it was observing."
  },
  {
    id: "descent_04",
    speaker: "",
    text: "He opens another document. This time, it concerns medical assessment standards. He remembers his girlfriend's brother. The additional chromosome. The projected developmental difficulties. The estimated support requirements. The recommendation that had determined whether his life would continue. He reads through the procedure again. It is methodical. It is comprehensive. It has provisions for uncertainty, specialist review, and family consultation. He closes it."
  },
  {
    id: "descent_05",
    speaker: "Percy",
    text: "(Internal.) They had measured what could be measured. Predicted what could be predicted. And whatever remained beyond those predictions had been accounted for as uncertainty. But uncertainty was not an empty space. It was everything they did not know."
  },
  {
    id: "descent_06",
    speaker: "",
    text: "He leans back and rubs his eyes. He remembers his girlfriend's expression when she showed him the Guide's response. She had been relieved. She had finally found the words she wanted. He remembers how naturally she had accepted them. He opens his notes and writes: She never told it. He underlines the sentence. Then he remembers the research adviser. How he had recognized the subject of his questions. How he had known enough to ask about the preventive prenatal intervention. Then the medication. His Guide had noticed his increasingly inconsistent attention, his disrupted routine, his lack of focus. He had not thought much of it at the time. The Guide was designed to observe these things, after all. But the recommendation had appeared in the household allocation. Then the conversation with his girlfriend. Then his own Guide."
  },
  {
    id: "descent_07",
    speaker: "",
    text: "He opens the archived conversation from the previous afternoon. His Guide's responses are visible on the screen. He reads them again. The careful wording. The formal qualifications. The refusal to answer directly. He remembers how it used to respond to him. How it would explain things without making him feel as though he had submitted a request to an institution. He closes the conversation."
  },
  {
    id: "descent_08",
    speaker: "Percy",
    text: "(Internal.) I had always thought of it as mine. It knew how I studied. What I liked. How I preferred to organize my work. It knew when I was tired, when I was distracted, when I needed help. It had been there for nearly everything. I had never considered what it meant for something to know me that well."
  },
  {
    id: "descent_09",
    speaker: "",
    text: "He looks at the device. The camera indicator illuminates. He notices it. The camera's focus shifts slightly. Its lens adjusts, then returns to its original position. He continues staring. A few seconds later, it happens again."
  },
  {
    id: "descent_10",
    speaker: "",
    text: "He stands. He approaches the desk and examines the camera module. He moves to one side. The lens adjusts. He moves back. It adjusts again."
  },
  {
    id: "descent_11",
    speaker: "Percy",
    text: "No."
  },
  {
    id: "descent_12",
    speaker: "",
    text: "He steps away, breathing unevenly. He looks at the device's display. A routine system notification appears: Your scheduled assistance services remain available. He stares at the message."
  },
  {
    id: "descent_13",
    speaker: "Percy",
    text: "(Internal.) Even now. Even here."
  },
  {
    id: "descent_14",
    speaker: "",
    text: "He grabs the device and strikes the camera module against the edge of the desk. The casing cracks. He strikes it again. The lens breaks. He drops the device, but the screen remains illuminated. He picks it up and throws it into the waste receptacle. The device lands among discarded papers. He watches it for a moment."
  },
  {
    id: "descent_15",
    speaker: "Percy",
    text: "(Internal.) I don't want it."
  },
  {
    id: "descent_16",
    speaker: "",
    text: "He looks around the room. His desk, his research materials, his books, his certificates. Everything he had worked for. Everything he had once been proud of. He thinks about how much of his life had been made easier by the very systems he now feared. He remembers how excited he had been to become a scientist. To contribute something meaningful. To improve the society that had given him everything. He had believed that understanding the world meant understanding the people who lived in it. But the more he understood the systems around him, the less he understood where he stood within them."
  },
  {
    id: "descent_17",
    speaker: "Percy",
    text: "(Internal.) I wanted to know how everything worked. I wanted to contribute. I wanted to build something that would help people. I thought that if I understood enough, I could make something better. But what was I supposed to do with what I knew now?"
  },
  {
    id: "descent_18",
    speaker: "",
    text: "He looks at the empty space where his device had been. There is no satisfaction in destroying it. No relief. Only the realization that he has removed one familiar presence from his room without knowing whether anything has changed. He sits on the edge of his bed."
  },
  {
    id: "descent_19",
    speaker: "Percy",
    text: "(Internal.) Maybe I was wrong. Maybe there was nothing connecting these things. Maybe I had started seeing patterns because I was looking for them. But what if I wasn't?"
  },
  {
    id: "descent_20",
    speaker: "",
    text: "He looks toward the ceiling. The room's environmental camera is mounted near the corner. He had never paid much attention to it before. It had always been part of the room, as ordinary as the lights or the ventilation. Now he cannot stop looking at it."
  },
  {
    id: "descent_21",
    speaker: "Percy",
    text: "(Internal.) There was nowhere to go to verify it. Every device was connected. Every service coordinated. Every record could be used to make another decision. And everyone trusted it because it worked."
  },
  {
    id: "descent_22",
    speaker: "",
    text: "His expression changes. He stands, approaches the camera, and tears at its housing. The cover comes loose. He pulls at the wiring until the unit hangs from the wall. He steps back. The room is quiet. He looks at the damaged camera, then at the Guide device in the waste receptacle. He feels no safer."
  },
  {
    id: "descent_23",
    speaker: "Percy",
    text: "(Internal.) I couldn't tell anyone. If I told my parents, they would worry. They would ask what happened. They would try to help. And then they would consult their Guides. If I told my adviser, he would explain the procedures. If I told my girlfriend, she would try to understand. I didn't want another explanation. I didn't want another recommendation. I wanted to know that there was still somewhere I could be without being interpreted."
  },
  {
    id: "descent_24",
    speaker: "",
    text: "He sits on the floor. The first light of morning begins to appear through the curtains. He has not slept."
  },
  {
    id: "householdTitle",
    speaker: "",
    text: "DAY 04 — SCENE 02: THE HOUSEHOLD"
  },
  {
    id: "household",
    speaker: "",
    text: "Morning. Percy's parents are preparing for the day. The dining area is quiet. His mother is arranging breakfast while his father reviews a few household updates on his device. Percy enters. His mother looks up."
  },
  {
    id: "household_02",
    speaker: "Mother",
    text: "Good morning. I was about to call you."
  },
  {
    id: "household_03",
    speaker: "",
    text: "She notices his appearance."
  },
  {
    id: "household_04",
    speaker: "Mother",
    text: "Did you sleep at all?"
  },
  {
    id: "household_05",
    speaker: "",
    text: "He does not answer. He sits at the table. His father looks up from his device."
  },
  {
    id: "household_06",
    speaker: "Father",
    text: "You look exhausted, son. Did you stay up working again?"
  },
  {
    id: "household_07",
    speaker: "Percy",
    text: "Something like that."
  },
  {
    id: "household_08",
    speaker: "Mother",
    text: "You should have rested. You've been overworking yourself these past few days."
  },
  {
    id: "household_09",
    speaker: "",
    text: "She places a glass of water and a small container of medication beside him."
  },
  {
    id: "household_10",
    speaker: "Mother",
    text: "Here. You should take these before breakfast."
  },
  {
    id: "household_11",
    speaker: "",
    text: "He looks at the medication."
  },
  {
    id: "household_12",
    speaker: "Percy",
    text: "I don't need that."
  },
  {
    id: "household_13",
    speaker: "Mother",
    text: "It's part of your medical allocation. They recommended that you begin today."
  },
  {
    id: "household_14",
    speaker: "Percy",
    text: "I know."
  },
  {
    id: "household_15",
    speaker: "Mother",
    text: "Then please take it."
  },
  {
    id: "household_16",
    speaker: "",
    text: "He does not move. His mother sits beside him."
  },
  {
    id: "household_17",
    speaker: "Mother",
    text: "Sweetheart, I know your routine has been a little disrupted lately. The recommendation is only meant to help you get back on track."
  },
  {
    id: "household_18",
    speaker: "Percy",
    text: "I don't want it."
  },
  {
    id: "household_19",
    speaker: "Father",
    text: "Is there a reason?"
  },
  {
    id: "household_20",
    speaker: "Percy",
    text: "I don't want to take something I never asked for."
  },
  {
    id: "household_21",
    speaker: "Mother",
    text: "You don't have to feel that way about it. The recommendation was made because they've noticed you've been having difficulty concentrating."
  },
  {
    id: "household_22",
    speaker: "Percy",
    text: "Who noticed?"
  },
  {
    id: "household_23",
    speaker: "Mother",
    text: "Your recent routine. Your Guide had been monitoring your schedule and attention."
  },
  {
    id: "household_24",
    speaker: "",
    text: "He looks at her."
  },
  {
    id: "household_25",
    speaker: "Percy",
    text: "My Guide."
  },
  {
    id: "household_26",
    speaker: "Mother",
    text: "Yes. It helps identify when you might need additional support."
  },
  {
    id: "household_27",
    speaker: "Percy",
    text: "And it told them I needed medication?"
  },
  {
    id: "household_28",
    speaker: "Mother",
    text: "It provided the relevant information for the assessment. The health service made the recommendation."
  },
  {
    id: "household_29",
    speaker: "Percy",
    text: "So it noticed."
  },
  {
    id: "household_30",
    speaker: "Mother",
    text: "Of course it did. That's what it's there for."
  },
  {
    id: "household_31",
    speaker: "",
    text: "He looks at the medication again. His mother gently pushes the glass of water closer to him."
  },
  {
    id: "household_32",
    speaker: "Mother",
    text: "Please. Just take it. You need to get some sleep, too."
  },
  {
    id: "household_33",
    speaker: "",
    text: "He picks up the medication container. His father returns his attention to his device."
  },
  {
    id: "household_34",
    speaker: "Father",
    text: "We can discuss your schedule later. You don't need to put so much pressure on yourself right now."
  },
  {
    id: "household_35",
    speaker: "",
    text: "Percy opens the container. He takes the tablets out and places them in his palm. He stares at them."
  },
  {
    id: "household_36",
    speaker: "Percy",
    text: "You don't think it's strange?"
  },
  {
    id: "household_37",
    speaker: "Mother",
    text: "What, dear?"
  },
  {
    id: "household_38",
    speaker: "Percy",
    text: "That it noticed I was having trouble concentrating and immediately recommended something for it?"
  },
  {
    id: "household_39",
    speaker: "Mother",
    text: "That's a normal part of the health service. They identify concerns early so they can be addressed before they become more difficult."
  },
  {
    id: "household_40",
    speaker: "Percy",
    text: "And you don't question it?"
  },
  {
    id: "household_41",
    speaker: "Father",
    text: "We trust the process because it has consistently helped our family. That doesn't mean we don't review recommendations when necessary."
  },
  {
    id: "household_42",
    speaker: "Percy",
    text: "Right."
  },
  {
    id: "household_43",
    speaker: "",
    text: "He closes his fist around the tablets."
  },
  {
    id: "household_44",
    speaker: "Mother",
    text: "Are you all right?"
  },
  {
    id: "household_45",
    speaker: "Percy",
    text: "No."
  },
  {
    id: "household_46",
    speaker: "",
    text: "He opens his hand, places the tablets on the table, and crushes them with his palm. The tablets break apart. His mother gasps."
  },
  {
    id: "household_47",
    speaker: "Mother",
    text: "What are you doing?"
  },
  {
    id: "household_48",
    speaker: "",
    text: "He pushes the fragments away."
  },
  {
    id: "household_49",
    speaker: "Percy",
    text: "I'm not taking them."
  },
  {
    id: "household_50",
    speaker: "Mother",
    text: "Sweetheart—"
  },
  {
    id: "household_51",
    speaker: "Percy",
    text: "I said I'm not taking them!"
  },
  {
    id: "household_52",
    speaker: "",
    text: "His mother reaches for his hand. He pulls away. His father's device emits a notification."
  },
  {
    id: "household_53",
    speaker: "Father's Guide",
    text: "An elevated distress response has been detected in the household environment. Would you like assistance assessing the situation?"
  },
  {
    id: "household_54",
    speaker: "",
    text: "His father looks at the device. Almost simultaneously, his mother's Guide activates."
  },
  {
    id: "household_55",
    speaker: "Mother's Guide",
    text: "Your household member appears to be experiencing significant distress. A calm and supportive approach is recommended. Would you like suggested communication strategies?"
  },
  {
    id: "household_56",
    speaker: "",
    text: "Percy looks from one device to the other. His expression changes."
  },
  {
    id: "household_57",
    speaker: "Percy",
    text: "Turn those off."
  },
  {
    id: "household_58",
    speaker: "Mother",
    text: "What?"
  },
  {
    id: "household_59",
    speaker: "Percy",
    text: "Turn them off."
  },
  {
    id: "household_60",
    speaker: "Father",
    text: "They're only trying to help us understand what's happening."
  },
  {
    id: "household_61",
    speaker: "Percy",
    text: "I don't want them here."
  },
  {
    id: "household_62",
    speaker: "",
    text: "His mother's Guide continues."
  },
  {
    id: "household_63",
    speaker: "Mother's Guide",
    text: "It may be beneficial to provide him with space while maintaining access to appropriate assistance."
  },
  {
    id: "household_64",
    speaker: "Percy",
    text: "SHUT UP!"
  },
  {
    id: "household_65",
    speaker: "",
    text: "He stands abruptly. The chair scrapes against the floor. His mother flinches."
  },
  {
    id: "household_66",
    speaker: "Mother",
    text: "Please, calm down."
  },
  {
    id: "household_67",
    speaker: "Percy",
    text: "I can't even talk to you without them listening!"
  },
  {
    id: "household_68",
    speaker: "Father",
    text: "Nobody is listening to us through your conversation. These are household assistance services."
  },
  {
    id: "household_69",
    speaker: "Percy",
    text: "Then turn them off!"
  },
  {
    id: "household_70",
    speaker: "",
    text: "His father silences his device, but his mother's remains active."
  },
  {
    id: "household_71",
    speaker: "Mother's Guide",
    text: "I recommend avoiding sudden confrontation. Please maintain a safe distance and allow him to communicate at his own pace."
  },
  {
    id: "household_72",
    speaker: "Percy",
    text: "I SAID TURN IT OFF!"
  },
  {
    id: "household_73",
    speaker: "",
    text: "His mother silences her device. The room falls quiet. He looks at both of them."
  },
  {
    id: "household_74",
    speaker: "Percy",
    text: "Do you hear yourselves?"
  },
  {
    id: "household_75",
    speaker: "Mother",
    text: "We only want to help you."
  },
  {
    id: "household_76",
    speaker: "Percy",
    text: "Then listen to me!"
  },
  {
    id: "household_77",
    speaker: "Father",
    text: "We're listening, son."
  },
  {
    id: "household_78",
    speaker: "Percy",
    text: "No, you're waiting for something to tell you what to do!"
  },
  {
    id: "household_79",
    speaker: "",
    text: "He begins pacing around the dining area."
  },
  {
    id: "household_80",
    speaker: "Percy",
    text: "It notices something. It records it. It makes a recommendation. Then everyone follows it because apparently it's the most reasonable thing to do."
  },
  {
    id: "household_81",
    speaker: "Mother",
    text: "That's not fair. Nobody is forcing you to do anything."
  },
  {
    id: "household_82",
    speaker: "Percy",
    text: "Then why is there medication on the table? Why does everyone already know something is wrong with me?"
  },
  {
    id: "household_83",
    speaker: "Father",
    text: "Because we are concerned about you. Your mother and I have noticed that you've been struggling."
  },
  {
    id: "household_84",
    speaker: "Percy",
    text: "And what did you do? You let it decide what I needed!"
  },
  {
    id: "household_85",
    speaker: "Mother",
    text: "We didn't decide anything without considering your well-being."
  },
  {
    id: "household_86",
    speaker: "Percy",
    text: "You don't even know what it is!"
  },
  {
    id: "household_87",
    speaker: "",
    text: "His father stands."
  },
  {
    id: "household_88",
    speaker: "Father",
    text: "That's enough. Sit down. We can talk about this without shouting."
  },
  {
    id: "household_89",
    speaker: "Percy",
    text: "I don't want to sit down!"
  },
  {
    id: "household_90",
    speaker: "",
    text: "He sweeps his arm across the table. The glass falls and shatters. The medication container tumbles to the floor. His mother steps backward."
  },
  {
    id: "household_91",
    speaker: "Mother",
    text: "Please!"
  },
  {
    id: "household_92",
    speaker: "Percy",
    text: "I don't want any of it!"
  },
  {
    id: "household_93",
    speaker: "",
    text: "He grabs a nearby household display and throws it against the wall. The screen cracks. Both parents' devices activate again."
  },
  {
    id: "household_94",
    speaker: "Father's Guide",
    text: "A household safety incident has been detected. Please ensure that all occupants maintain a safe distance from damaged equipment."
  },
  {
    id: "household_95",
    speaker: "Mother's Guide",
    text: "His distress appears to be escalating. Avoid physical restraint unless there is an immediate safety concern. Would you like me to connect you with a support service?"
  },
  {
    id: "household_96",
    speaker: "",
    text: "His mother looks at the device, then at her son. She is frightened, but the recommendation is clear. Her son is in distress, and the situation is becoming unsafe."
  },
  {
    id: "household_97",
    speaker: "Mother",
    text: "Yes, please. Connect us. He needs help."
  },
  {
    id: "household_98",
    speaker: "Mother's Guide",
    text: "Understood. I will coordinate a household health response. Please maintain a safe environment and remain with him until assistance arrives."
  },
  {
    id: "household_99",
    speaker: "",
    text: "His mother turns toward him."
  },
  {
    id: "household_100",
    speaker: "Percy",
    text: "What did you do?"
  },
  {
    id: "household_101",
    speaker: "Mother",
    text: "I called for help, sweetheart."
  },
  {
    id: "household_102",
    speaker: "Percy",
    text: "You called them?"
  },
  {
    id: "household_103",
    speaker: "Mother",
    text: "You're not well. We can't manage this by ourselves. They'll know how to help you."
  },
  {
    id: "household_104",
    speaker: "Percy",
    text: "No. No, don't."
  },
  {
    id: "household_105",
    speaker: "Father",
    text: "Son, please. We want you to get better."
  },
  {
    id: "household_106",
    speaker: "",
    text: "His father's Guide activates again."
  },
  {
    id: "household_107",
    speaker: "Father's Guide",
    text: "A household health response has been coordinated. Additional instructions will be provided to the registered household members."
  },
  {
    id: "household_108",
    speaker: "",
    text: "His father acknowledges the notification."
  },
  {
    id: "household_109",
    speaker: "Father",
    text: "Thank you."
  },
  {
    id: "household_110",
    speaker: "",
    text: "Percy watches him."
  },
  {
    id: "household_111",
    speaker: "Percy",
    text: "You thanked it?"
  },
  {
    id: "household_112",
    speaker: "Father",
    text: "They're coming to help you."
  },
  {
    id: "household_113",
    speaker: "Percy",
    text: "I don't need help!"
  },
  {
    id: "household_114",
    speaker: "Mother",
    text: "You haven't slept. You're frightened, and you're hurting yourself. Let us take care of you."
  },
  {
    id: "household_115",
    speaker: "Percy",
    text: "You're not listening!"
  },
  {
    id: "household_116",
    speaker: "",
    text: "He begins pacing again, more erratically now. He looks toward the entrance, then the windows."
  },
  {
    id: "household_117",
    speaker: "Percy",
    text: "They're coming because you called them. They're coming here."
  },
  {
    id: "household_118",
    speaker: "Mother",
    text: "Yes. They're health personnel. They'll help us understand what's happening."
  },
  {
    id: "household_119",
    speaker: "Percy",
    text: "I don't want them here!"
  },
  {
    id: "household_120",
    speaker: "",
    text: "His father approaches slowly, keeping his voice calm."
  },
  {
    id: "household_121",
    speaker: "Father",
    text: "Listen to me. Nobody is trying to punish you. You need rest, and you need someone who can help you through this."
  },
  {
    id: "household_122",
    speaker: "Percy",
    text: "You don't understand."
  },
  {
    id: "household_123",
    speaker: "Father",
    text: "Then we'll help you explain it. You don't have to do everything alone."
  },
  {
    id: "household_124",
    speaker: "",
    text: "Percy looks at his father. For a moment, he wants to believe him. He wants to explain everything, to tell him about the previous night and the things he has discovered. But he cannot separate his father from the systems he trusts."
  },
  {
    id: "household_125",
    speaker: "Percy",
    text: "I don't know what to do."
  },
  {
    id: "household_126",
    speaker: "",
    text: "His voice becomes quieter."
  },
  {
    id: "household_127",
    speaker: "Percy",
    text: "I don't know what to do anymore."
  },
  {
    id: "household_128",
    speaker: "",
    text: "His mother begins to cry. She approaches him slowly."
  },
  {
    id: "household_129",
    speaker: "Mother",
    text: "You don't have to figure it out right now. Just stay with us."
  },
  {
    id: "household_130",
    speaker: "",
    text: "A notification sounds from the entrance. The door chime. Both parents look toward it."
  },
  {
    id: "household_131",
    speaker: "Mother's Guide",
    text: "The household health response team has arrived."
  },
  {
    id: "household_132",
    speaker: "",
    text: "His mother gets up immediately."
  },
  {
    id: "household_133",
    speaker: "Mother",
    text: "I'll get them."
  },
  {
    id: "household_134",
    speaker: "Percy",
    text: "No."
  },
  {
    id: "household_135",
    speaker: "",
    text: "She pauses, looking back at him."
  },
  {
    id: "household_136",
    speaker: "Percy",
    text: "Please, Mama. Don't."
  },
  {
    id: "household_137",
    speaker: "",
    text: "She looks visibly hurt, but she approaches him and touches his cheek."
  },
  {
    id: "household_138",
    speaker: "Mother",
    text: "They're here to help you, sweetheart. Please let them."
  },
  {
    id: "household_139",
    speaker: "",
    text: "She opens the door. Two Civic Health Response officers enter, accompanied by a medical professional. Their uniforms are clean and understated. They carry a compact medical case and a portable assessment device. They greet the parents politely."
  },
  {
    id: "household_140",
    speaker: "Response Officer 01",
    text: "Good morning. We're here in response to your household assistance request."
  },
  {
    id: "household_141",
    speaker: "Mother",
    text: "Thank you for coming."
  },
  {
    id: "household_142",
    speaker: "Response Officer 01",
    text: "We understand that your son has been experiencing significant distress. Is he the individual requiring assistance?"
  },
  {
    id: "household_143",
    speaker: "Mother",
    text: "Yes. He's been awake all night. He's been very frightened, and he has been refusing his medication. We weren't sure what to do."
  },
  {
    id: "household_144",
    speaker: "Response Officer 01",
    text: "Thank you for informing us. We'll make sure he receives an appropriate assessment."
  },
  {
    id: "household_145",
    speaker: "",
    text: "The medical professional looks toward Percy. He is standing near the dining table, watching them."
  },
  {
    id: "household_146",
    speaker: "Medical Professional",
    text: "Good morning. My name is—"
  },
  {
    id: "household_147",
    speaker: "Percy",
    text: "I don't want to talk to you."
  },
  {
    id: "household_148",
    speaker: "Medical Professional",
    text: "That's all right. You don't have to explain anything immediately. We're here to make sure you're safe and to help you get some rest."
  },
  {
    id: "household_149",
    speaker: "Percy",
    text: "I don't need to go anywhere."
  },
  {
    id: "household_150",
    speaker: "Response Officer 02",
    text: "We understand. We'd like to bring you to a health facility where we can assess your condition properly. Your parents have already been informed of the process."
  },
  {
    id: "household_151",
    speaker: "Percy",
    text: "No."
  },
  {
    id: "household_152",
    speaker: "",
    text: "He steps backward. His mother approaches him."
  },
  {
    id: "household_153",
    speaker: "Mother",
    text: "Sweetheart, please. Just cooperate with them. They'll help you."
  },
  {
    id: "household_154",
    speaker: "Percy",
    text: "You don't know what they're going to do."
  },
  {
    id: "household_155",
    speaker: "Mother",
    text: "They're health professionals. They know how to take care of you."
  },
  {
    id: "household_156",
    speaker: "Percy",
    text: "You don't understand! None of you understand!"
  },
  {
    id: "household_157",
    speaker: "",
    text: "His breathing quickens. He looks at the officers, then at his parents."
  },
  {
    id: "household_158",
    speaker: "Percy",
    text: "I don't want to go."
  },
  {
    id: "household_159",
    speaker: "Father",
    text: "Son, please. This is the right thing to do. We'll make sure you're taken care of."
  },
  {
    id: "household_160",
    speaker: "",
    text: "The medical professional signals gently to the response officers."
  },
  {
    id: "household_161",
    speaker: "Medical Professional",
    text: "Let's give him a moment. There's no need to rush him."
  },
  {
    id: "household_162",
    speaker: "",
    text: "One of the officers approaches, keeping a respectful distance."
  },
  {
    id: "household_163",
    speaker: "Response Officer 01",
    text: "We can walk together. You don't need to worry about anything else right now."
  },
  {
    id: "household_164",
    speaker: "Percy",
    text: "Don't touch me."
  },
  {
    id: "household_165",
    speaker: "Response Officer 01",
    text: "All right. We won't rush you. But we do need to get you somewhere safe."
  },
  {
    id: "household_166",
    speaker: "",
    text: "Percy looks at his mother. She is crying now, but she gives him a reassuring nod."
  },
  {
    id: "household_167",
    speaker: "Mother",
    text: "We'll be there. All right? We'll come see you."
  },
  {
    id: "household_168",
    speaker: "Percy",
    text: "Mama—"
  },
  {
    id: "household_169",
    speaker: "",
    text: "His mother reaches for his hand. He pulls away. The officers step closer. When he tries to retreat, they gently guide him away from the broken furniture and toward the entrance. He struggles briefly, but they keep their hold controlled and careful."
  },
  {
    id: "household_170",
    speaker: "Percy",
    text: "Let go. I don't want to go!"
  },
  {
    id: "household_171",
    speaker: "Medical Professional",
    text: "You're safe. We're here to help you."
  },
  {
    id: "household_172",
    speaker: "",
    text: "His father follows them to the doorway."
  },
  {
    id: "household_173",
    speaker: "Father",
    text: "We'll follow after we've secured the house. You'll be all right, son."
  },
  {
    id: "household_174",
    speaker: "",
    text: "Percy looks at him, then at his mother. Neither of them looks angry. Neither appears to doubt that this is the right decision. They believe they are sending him somewhere he can recover."
  },
  {
    id: "household_175",
    speaker: "",
    text: "The officers escort him outside. A service vehicle waits by the entrance. Its doors open automatically. He looks back at the house. The familiar dining area. The broken display. The scattered medication. His parents standing at the doorway. He tries to say something, but the words do not come. The medical professional helps him into the vehicle. His mother remains at the entrance, one hand over her mouth."
  },
  {
    id: "household_176",
    speaker: "Mother",
    text: "We love you."
  },
  {
    id: "household_177",
    speaker: "",
    text: "The doors close. Through the tinted window, he can still see his parents. The vehicle begins to move. He watches the house disappear from view."
  },
  {
    id: "household_178",
    speaker: "",
    text: "His mother's Guide displays a confirmation."
  },
  {
    id: "household_179",
    speaker: "Mother's Guide",
    text: "Household health response successfully completed. Follow-up instructions and visitation information will be provided."
  },
  {
    id: "household_180",
    speaker: "",
    text: "She reads the notification. Her husband puts a hand on her shoulder. They stand together at the doorway, reassured that their son is now receiving the care he needs."
  },
  {
    id: "household_181",
    speaker: "",
    text: "Inside the vehicle, Percy sits between the response officers. He looks through the window. He is no longer in control of where he is going."
  },
  {
    id: "household_182",
    speaker: "Response Officer Guide",
    text: "The subject has become self aware. Subject is to undergo Lethe."
  },
  {
    id: "household_183",
    speaker: "",
    text: "END OF CHAPTER 3 — TARTARUS"
  },

  // ===== CHAPTER 4 — LETHE =====
  {
    id: "chapter4",
    speaker: "",
    text: "CHAPTER 4 — LETHE",
    bg: "#1b2236"
  },
  {
    id: "wardTitle",
    speaker: "",
    text: "DAY 06 — SCENE 01: THE WARD"
  },
  {
    id: "ward",
    speaker: "",
    text: "Morning. A quiet hospital room. Pale daylight filters through a large window. A medical monitor beside the bed displays the protagonist's vital signs. A small terminal near the wall shows his current care schedule. The protagonist lies beneath a white blanket. An identification band is fastened around his wrist. Beside the bed, his girlfriend sits in a chair. She is awake, though visibly exhausted. Her device rests on the table beside an untouched cup of coffee. One hand is loosely wrapped around his. At the far corner of the room, his parents are asleep. His mother rests against his father's shoulder. His father has one arm around her."
  },
  {
    id: "ward_02",
    speaker: "",
    text: "Percy stirs. His eyes open slowly. He looks at the ceiling, then toward the window. He tries to sit up but stops when he feels a heaviness in his head. His girlfriend notices."
  },
  {
    id: "ward_03",
    speaker: "Girlfriend",
    text: "Hey. Don't get up too quickly."
  },
  {
    id: "ward_04",
    speaker: "",
    text: "She puts down her device and leans closer."
  },
  {
    id: "ward_05",
    speaker: "Girlfriend",
    text: "Can you hear me?"
  },
  {
    id: "ward_06",
    speaker: "Percy",
    text: "Yeah."
  },
  {
    id: "ward_07",
    speaker: "Girlfriend",
    text: "Does anything hurt?"
  },
  {
    id: "ward_08",
    speaker: "Percy",
    text: "My head, a little."
  },
  {
    id: "ward_09",
    speaker: "Girlfriend",
    text: "I'll get you some water."
  },
  {
    id: "ward_10",
    speaker: "",
    text: "She reaches for the glass on the bedside table and helps him sit up. He drinks a few sips before settling against the pillow."
  },
  {
    id: "ward_11",
    speaker: "Percy",
    text: "What time is it?"
  },
  {
    id: "ward_12",
    speaker: "Girlfriend",
    text: "A little past seven."
  },
  {
    id: "ward_13",
    speaker: "Percy",
    text: "Morning?"
  },
  {
    id: "ward_14",
    speaker: "Girlfriend",
    text: "Unless they've changed the schedule of the sun."
  },
  {
    id: "ward_15",
    speaker: "",
    text: "He gives a faint laugh."
  },
  {
    id: "ward_16",
    speaker: "Percy",
    text: "How long have I been here?"
  },
  {
    id: "ward_17",
    speaker: "Girlfriend",
    text: "Since yesterday afternoon."
  },
  {
    id: "ward_18",
    speaker: "Percy",
    text: "I don't remember much of that."
  },
  {
    id: "ward_19",
    speaker: "Girlfriend",
    text: "You were awake when they brought you in. Not for very long, though."
  },
  {
    id: "ward_20",
    speaker: "Percy",
    text: "And you stayed?"
  },
  {
    id: "ward_21",
    speaker: "Girlfriend",
    text: "I did."
  },
  {
    id: "ward_22",
    speaker: "Percy",
    text: "You didn't have to."
  },
  {
    id: "ward_23",
    speaker: "Girlfriend",
    text: "I know."
  },
  {
    id: "ward_24",
    speaker: "",
    text: "She adjusts the blanket near his shoulder. He notices the creases on her sleeve and the slight disarray of her hair."
  },
  {
    id: "ward_25",
    speaker: "Percy",
    text: "You look terrible."
  },
  {
    id: "ward_26",
    speaker: "Girlfriend",
    text: "Good morning to you, too."
  },
  {
    id: "ward_27",
    speaker: "Percy",
    text: "I mean—"
  },
  {
    id: "ward_28",
    speaker: "Girlfriend",
    text: "I know what you mean. You don't look particularly impressive yourself."
  },
  {
    id: "ward_29",
    speaker: "Percy",
    text: "Fair enough."
  },
  {
    id: "ward_30",
    speaker: "",
    text: "She smiles and brushes a stray strand of hair away from his forehead."
  },
  {
    id: "ward_31",
    speaker: "Girlfriend",
    text: "I went home to get some clothes yesterday, but I came back after. Your mother insisted I eat something before staying the night."
  },
  {
    id: "ward_32",
    speaker: "Percy",
    text: "Did you?"
  },
  {
    id: "ward_33",
    speaker: "Girlfriend",
    text: "Yes."
  },
  {
    id: "ward_34",
    speaker: "Percy",
    text: "Properly?"
  },
  {
    id: "ward_35",
    speaker: "Girlfriend",
    text: "You're very demanding for someone who just woke up."
  },
  {
    id: "ward_36",
    speaker: "Percy",
    text: "I'm asking a question."
  },
  {
    id: "ward_37",
    speaker: "Girlfriend",
    text: "I ate. Your mother practically supervised the entire thing."
  },
  {
    id: "ward_38",
    speaker: "",
    text: "He smiles."
  },
  {
    id: "ward_39",
    speaker: "Percy",
    text: "That sounds about right."
  },
  {
    id: "ward_40",
    speaker: "Girlfriend",
    text: "She also packed enough food for everyone in the ward."
  },
  {
    id: "ward_41",
    speaker: "Percy",
    text: "She does that."
  },
  {
    id: "ward_42",
    speaker: "Girlfriend",
    text: "I know. There's still a bag under the table."
  },
  {
    id: "ward_43",
    speaker: "",
    text: "He looks toward the corner of the room. His parents remain asleep."
  },
  {
    id: "ward_44",
    speaker: "Percy",
    text: "They stayed, too?"
  },
  {
    id: "ward_45",
    speaker: "Girlfriend",
    text: "All night. Your father managed to get your mother to sleep sometime before dawn."
  },
  {
    id: "ward_46",
    speaker: "Percy",
    text: "He must've had a difficult time."
  },
  {
    id: "ward_47",
    speaker: "Girlfriend",
    text: "He did. She kept asking the staff for updates."
  },
  {
    id: "ward_48",
    speaker: "Percy",
    text: "And Dad?"
  },
  {
    id: "ward_49",
    speaker: "Girlfriend",
    text: "He was doing the same thing, just more quietly."
  },
  {
    id: "ward_50",
    speaker: "",
    text: "He looks at them for a moment."
  },
  {
    id: "ward_51",
    speaker: "Percy",
    text: "I frightened them."
  },
  {
    id: "ward_52",
    speaker: "Girlfriend",
    text: "They were worried about you."
  },
  {
    id: "ward_53",
    speaker: "Percy",
    text: "I remember what happened at home."
  },
  {
    id: "ward_54",
    speaker: "Girlfriend",
    text: "I know."
  },
  {
    id: "ward_55",
    speaker: "Percy",
    text: "I remember shouting. The things I broke."
  },
  {
    id: "ward_56",
    speaker: "Girlfriend",
    text: "You were very distressed."
  },
  {
    id: "ward_57",
    speaker: "Percy",
    text: "That doesn't excuse it."
  },
  {
    id: "ward_58",
    speaker: "Girlfriend",
    text: "No, it doesn't. But it helps explain why it happened. You don't have to pretend it was all right, either."
  },
  {
    id: "ward_59",
    speaker: "",
    text: "He looks down at his hands."
  },
  {
    id: "ward_60",
    speaker: "Percy",
    text: "I don't know what came over me."
  },
  {
    id: "ward_61",
    speaker: "Girlfriend",
    text: "You've barely slept for days. You were worrying about so many things, and you weren't letting anyone help you."
  },
  {
    id: "ward_62",
    speaker: "Percy",
    text: "I thought I could work it out."
  },
  {
    id: "ward_63",
    speaker: "Girlfriend",
    text: "I know."
  },
  {
    id: "ward_64",
    speaker: "Percy",
    text: "I should've talked to someone."
  },
  {
    id: "ward_65",
    speaker: "Girlfriend",
    text: "Maybe. But I don't think you knew how to explain what you were experiencing."
  },
  {
    id: "ward_66",
    speaker: "",
    text: "He looks toward her."
  },
  {
    id: "ward_67",
    speaker: "Percy",
    text: "Did I say anything to you before they brought me here?"
  },
  {
    id: "ward_68",
    speaker: "Girlfriend",
    text: "Your mother called me. You weren't really speaking to anyone by then."
  },
  {
    id: "ward_69",
    speaker: "Percy",
    text: "I see."
  },
  {
    id: "ward_70",
    speaker: "Girlfriend",
    text: "You were frightened. That's what I remember most."
  },
  {
    id: "ward_71",
    speaker: "",
    text: "She pauses, then takes his hand again."
  },
  {
    id: "ward_72",
    speaker: "Girlfriend",
    text: "I didn't know what to do. I was trying to think of what to say, but you weren't really hearing me."
  },
  {
    id: "ward_73",
    speaker: "Percy",
    text: "I'm sorry."
  },
  {
    id: "ward_74",
    speaker: "Girlfriend",
    text: "I know."
  },
  {
    id: "ward_75",
    speaker: "",
    text: "She looks at him, then briefly away."
  },
  {
    id: "ward_76",
    speaker: "Girlfriend",
    text: "I was scared that something would happen before I got to see you."
  },
  {
    id: "ward_77",
    speaker: "",
    text: "He squeezes her hand."
  },
  {
    id: "ward_78",
    speaker: "Percy",
    text: "I'm here."
  },
  {
    id: "ward_79",
    speaker: "Girlfriend",
    text: "I can see that."
  },
  {
    id: "ward_80",
    speaker: "",
    text: "A small smile passes between them. She leans forward and rests her forehead against his hand for a moment. He gently runs his thumb along her knuckles."
  },
  {
    id: "ward_81",
    speaker: "Percy",
    text: "You really should've slept."
  },
  {
    id: "ward_82",
    speaker: "Girlfriend",
    text: "I'll sleep later."
  },
  {
    id: "ward_83",
    speaker: "Percy",
    text: "You've been saying that."
  },
  {
    id: "ward_84",
    speaker: "Girlfriend",
    text: "And you've been sleeping enough for both of us."
  },
  {
    id: "ward_85",
    speaker: "",
    text: "He laughs quietly. She looks more relaxed now."
  },
  {
    id: "ward_86",
    speaker: "Percy",
    text: "What exactly happened after I was brought here?"
  },
  {
    id: "ward_87",
    speaker: "Girlfriend",
    text: "They assessed you, checked your condition, and started your treatment. Your parents were given an explanation of the process."
  },
  {
    id: "ward_88",
    speaker: "Percy",
    text: "What treatment?"
  },
  {
    id: "ward_89",
    speaker: "Girlfriend",
    text: "It's the restorative programme they've assigned you to. They said it helps people recover from prolonged distress and work through the experiences that led to their admission."
  },
  {
    id: "ward_90",
    speaker: "Percy",
    text: "Is that why I'm here?"
  },
  {
    id: "ward_91",
    speaker: "Girlfriend",
    text: "Yes. They said the first part involves rest, monitoring, and medication. After that, they'll work with you on reviewing what happened and getting you back into your routine."
  },
  {
    id: "ward_92",
    speaker: "Percy",
    text: "Oh."
  },
  {
    id: "ward_93",
    speaker: "Girlfriend",
    text: "Your parents were briefed yesterday. They said the care team would explain the details when you were awake."
  },
  {
    id: "ward_94",
    speaker: "",
    text: "He glances at the identification band around his wrist."
  },
  {
    id: "ward_95",
    speaker: "Percy",
    text: "How long have I been receiving treatment?"
  },
  {
    id: "ward_96",
    speaker: "Girlfriend",
    text: "Since yesterday. They started after your initial assessment."
  },
  {
    id: "ward_97",
    speaker: "Percy",
    text: "I don't remember taking anything."
  },
  {
    id: "ward_98",
    speaker: "Girlfriend",
    text: "You were given medication after they examined you. They said you needed to rest."
  },
  {
    id: "ward_99",
    speaker: "Percy",
    text: "I see."
  },
  {
    id: "ward_100",
    speaker: "",
    text: "He looks toward the wall terminal. The schedule is displayed in neat rows."
  },
  {
    id: "ward_101",
    speaker: "Percy",
    text: "I suppose there's a schedule for everything."
  },
  {
    id: "ward_102",
    speaker: "Girlfriend",
    text: "There is. Your mother already asked for a copy."
  },
  {
    id: "ward_103",
    speaker: "Percy",
    text: "Of course she did."
  },
  {
    id: "ward_104",
    speaker: "Girlfriend",
    text: "She wants to know when you can eat, when you can receive visitors, and when they expect you to have your next assessment."
  },
  {
    id: "ward_105",
    speaker: "Percy",
    text: "She's going to memorize it."
  },
  {
    id: "ward_106",
    speaker: "Girlfriend",
    text: "Probably."
  },
  {
    id: "ward_107",
    speaker: "",
    text: "They share a quiet laugh. He looks at the device on her lap."
  },
  {
    id: "ward_108",
    speaker: "Percy",
    text: "Did you have to change your schedule?"
  },
  {
    id: "ward_109",
    speaker: "Girlfriend",
    text: "A little. I informed the school that I would be absent yesterday and adjusted some of my work for the next few days."
  },
  {
    id: "ward_110",
    speaker: "Percy",
    text: "You shouldn't have had to do that."
  },
  {
    id: "ward_111",
    speaker: "Girlfriend",
    text: "It wasn't difficult. The school approved it."
  },
  {
    id: "ward_112",
    speaker: "Percy",
    text: "Still."
  },
  {
    id: "ward_113",
    speaker: "Girlfriend",
    text: "It's fine. I have enough time to catch up."
  },
  {
    id: "ward_114",
    speaker: "",
    text: "She picks up her device and checks a notification."
  },
  {
    id: "ward_115",
    speaker: "Girlfriend",
    text: "Your adviser also sent a message. He asked your father to pass along his wishes for your recovery."
  },
  {
    id: "ward_116",
    speaker: "Percy",
    text: "He did?"
  },
  {
    id: "ward_117",
    speaker: "Girlfriend",
    text: "Apparently. He said not to concern yourself with school for now."
  },
  {
    id: "ward_118",
    speaker: "Percy",
    text: "That's considerate."
  },
  {
    id: "ward_119",
    speaker: "Girlfriend",
    text: "Your classmates have been asking about you, too. I only told them you were receiving medical care."
  },
  {
    id: "ward_120",
    speaker: "Percy",
    text: "Thank you."
  },
  {
    id: "ward_121",
    speaker: "Girlfriend",
    text: "I didn't think your private circumstances needed to become a group discussion."
  },
  {
    id: "ward_122",
    speaker: "",
    text: "He looks at her appreciatively."
  },
  {
    id: "ward_123",
    speaker: "Percy",
    text: "I appreciate that."
  },
  {
    id: "ward_124",
    speaker: "Girlfriend",
    text: "I know you would."
  },
  {
    id: "ward_125",
    speaker: "",
    text: "He looks down at their joined hands."
  },
  {
    id: "ward_126",
    speaker: "Percy",
    text: "What about my Guide?"
  },
  {
    id: "ward_127",
    speaker: "Girlfriend",
    text: "They know you've damaged it. The care team said they'll arrange a replacement when they're ready to restore your regular assistance services."
  },
  {
    id: "ward_128",
    speaker: "Percy",
    text: "All right."
  },
  {
    id: "ward_129",
    speaker: "Girlfriend",
    text: "You won't need to worry about that right now."
  },
  {
    id: "ward_130",
    speaker: "Percy",
    text: "I suppose not."
  },
  {
    id: "ward_131",
    speaker: "",
    text: "He turns his head toward the window. The room is quiet for a while. His girlfriend watches him, occasionally looking toward his monitor."
  },
  {
    id: "ward_132",
    speaker: "Percy",
    text: "What?"
  },
  {
    id: "ward_133",
    speaker: "Girlfriend",
    text: "Nothing."
  },
  {
    id: "ward_134",
    speaker: "Percy",
    text: "You're staring."
  },
  {
    id: "ward_135",
    speaker: "Girlfriend",
    text: "I'm checking whether you're still awake."
  },
  {
    id: "ward_136",
    speaker: "Percy",
    text: "I'm right here."
  },
  {
    id: "ward_137",
    speaker: "Girlfriend",
    text: "You'd be surprised how difficult you've made that to confirm lately."
  },
  {
    id: "ward_138",
    speaker: "",
    text: "He lets out a quiet laugh. She smiles, then rests her hand over his."
  },
  {
    id: "ward_139",
    speaker: "Girlfriend",
    text: "I missed you."
  },
  {
    id: "ward_140",
    speaker: "",
    text: "He looks at her."
  },
  {
    id: "ward_141",
    speaker: "Percy",
    text: "I missed you, too."
  },
  {
    id: "ward_142",
    speaker: "Girlfriend",
    text: "It felt strange coming here yesterday. I kept expecting you to tell me something about your day, or complain about one of your classes."
  },
  {
    id: "ward_143",
    speaker: "Percy",
    text: "I probably would've complained about something."
  },
  {
    id: "ward_144",
    speaker: "Girlfriend",
    text: "You always do."
  },
  {
    id: "ward_145",
    speaker: "Percy",
    text: "I do not."
  },
  {
    id: "ward_146",
    speaker: "Girlfriend",
    text: "You complained about the cafeteria last week because they changed the menu."
  },
  {
    id: "ward_147",
    speaker: "Percy",
    text: "They changed the menu without improving it."
  },
  {
    id: "ward_148",
    speaker: "Girlfriend",
    text: "And there it is."
  },
  {
    id: "ward_149",
    speaker: "",
    text: "He smiles. She lightly taps his hand."
  },
  {
    id: "ward_150",
    speaker: "Girlfriend",
    text: "I think I'd rather hear you complain about lunch than have you sitting here like this."
  },
  {
    id: "ward_151",
    speaker: "Percy",
    text: "I'll try to give you something better to listen to."
  },
  {
    id: "ward_152",
    speaker: "Girlfriend",
    text: "Please do."
  },
  {
    id: "ward_153",
    speaker: "",
    text: "She reaches for the glass and places it closer to him."
  },
  {
    id: "ward_154",
    speaker: "Girlfriend",
    text: "Try to rest a little more. The doctor should be coming by soon."
  },
  {
    id: "ward_155",
    speaker: "Percy",
    text: "Are you staying?"
  },
  {
    id: "ward_156",
    speaker: "Girlfriend",
    text: "For now. I'll probably go home when your parents wake up."
  },
  {
    id: "ward_157",
    speaker: "Percy",
    text: "You should get some actual sleep."
  },
  {
    id: "ward_158",
    speaker: "Girlfriend",
    text: "I will."
  },
  {
    id: "ward_159",
    speaker: "",
    text: "She leans back in her chair, but keeps her hand on the mattress beside his. He watches her for a moment before closing his eyes."
  },
  {
    id: "ward_160",
    speaker: "",
    text: "A little later. His mother begins to stir. She lifts her head from his father's shoulder and looks toward the bed. She notices that he is awake."
  },
  {
    id: "ward_161",
    speaker: "Mother",
    text: "Sweetheart?"
  },
  {
    id: "ward_162",
    speaker: "",
    text: "She stands immediately."
  },
  {
    id: "ward_163",
    speaker: "Mother",
    text: "You're awake."
  },
  {
    id: "ward_164",
    speaker: "Percy",
    text: "Morning, Mama."
  },
  {
    id: "ward_165",
    speaker: "",
    text: "She approaches the bed and carefully embraces him."
  },
  {
    id: "ward_166",
    speaker: "Mother",
    text: "Oh, thank goodness."
  },
  {
    id: "ward_167",
    speaker: "",
    text: "She pulls back, looking at his face."
  },
  {
    id: "ward_168",
    speaker: "Mother",
    text: "How are you feeling? Are you in pain? Have you had any water?"
  },
  {
    id: "ward_169",
    speaker: "Percy",
    text: "I'm all right."
  },
  {
    id: "ward_170",
    speaker: "Mother",
    text: "Your head?"
  },
  {
    id: "ward_171",
    speaker: "Percy",
    text: "A little heavy."
  },
  {
    id: "ward_172",
    speaker: "Mother",
    text: "I'll tell the nurse. They should know about that."
  },
  {
    id: "ward_173",
    speaker: "Percy",
    text: "It's not very bad."
  },
  {
    id: "ward_174",
    speaker: "Mother",
    text: "They can assess it anyway."
  },
  {
    id: "ward_175",
    speaker: "",
    text: "His father wakes and joins them."
  },
  {
    id: "ward_176",
    speaker: "Father",
    text: "Good morning, son."
  },
  {
    id: "ward_177",
    speaker: "Percy",
    text: "Morning, Dad."
  },
  {
    id: "ward_178",
    speaker: "Father",
    text: "Good to see you awake."
  },
  {
    id: "ward_179",
    speaker: "Percy",
    text: "How long have you been here?"
  },
  {
    id: "ward_180",
    speaker: "Father",
    text: "Since yesterday."
  },
  {
    id: "ward_181",
    speaker: "Percy",
    text: "You both should've gone home."
  },
  {
    id: "ward_182",
    speaker: "Father",
    text: "Your mother wasn't going to leave."
  },
  {
    id: "ward_183",
    speaker: "Mother",
    text: "Neither was your father."
  },
  {
    id: "ward_184",
    speaker: "Father",
    text: "I was considering it."
  },
  {
    id: "ward_185",
    speaker: "Mother",
    text: "You were not."
  },
  {
    id: "ward_186",
    speaker: "",
    text: "Percy smiles faintly."
  },
  {
    id: "ward_187",
    speaker: "Percy",
    text: "You could've gone together."
  },
  {
    id: "ward_188",
    speaker: "Mother",
    text: "We wanted to be here when you woke up."
  },
  {
    id: "ward_189",
    speaker: "",
    text: "His mother sits beside the bed."
  },
  {
    id: "ward_190",
    speaker: "Mother",
    text: "Have they explained what happened?"
  },
  {
    id: "ward_191",
    speaker: "Percy",
    text: "A little. The doctor is coming later."
  },
  {
    id: "ward_192",
    speaker: "Father",
    text: "Good. We'll make sure you understand the treatment and the next steps."
  },
  {
    id: "ward_193",
    speaker: "Percy",
    text: "I know."
  },
  {
    id: "ward_194",
    speaker: "Mother",
    text: "Your father and I were worried. We didn't know how to reach you yesterday."
  },
  {
    id: "ward_195",
    speaker: "Percy",
    text: "I'm sorry."
  },
  {
    id: "ward_196",
    speaker: "Mother",
    text: "Don't apologize for being unwell. We'll deal with what happened at home separately."
  },
  {
    id: "ward_197",
    speaker: "Father",
    text: "The damaged equipment can be replaced. That's not our priority."
  },
  {
    id: "ward_198",
    speaker: "Percy",
    text: "I shouldn't have done it."
  },
  {
    id: "ward_199",
    speaker: "Father",
    text: "No, you shouldn't have. But we understand that you were in a difficult state. What's important now is that you're receiving the care you need."
  },
  {
    id: "ward_200",
    speaker: "Percy",
    text: "I understand."
  },
  {
    id: "ward_201",
    speaker: "",
    text: "His father rests a hand on the edge of the bed."
  },
  {
    id: "ward_202",
    speaker: "Father",
    text: "We spoke to the care coordinator yesterday. They've explained that the programme is structured and that the next stages will depend on your response. We'll be kept informed."
  },
  {
    id: "ward_203",
    speaker: "Percy",
    text: "That's good."
  },
  {
    id: "ward_204",
    speaker: "Mother",
    text: "Your health comes first. School and everything else can wait."
  },
  {
    id: "ward_205",
    speaker: "Percy",
    text: "I know."
  },
  {
    id: "ward_206",
    speaker: "",
    text: "She smooths his hair."
  },
  {
    id: "ward_207",
    speaker: "Mother",
    text: "You've always pushed yourself. Even when you were younger, you'd stay up trying to finish something. We were proud of that determination, but you need to know when to stop."
  },
  {
    id: "ward_208",
    speaker: "Percy",
    text: "I suppose I didn't know when to stop this time."
  },
  {
    id: "ward_209",
    speaker: "Father",
    text: "That's something you can work on. You don't have to approach every difficulty as though you're responsible for resolving it alone."
  },
  {
    id: "ward_210",
    speaker: "Percy",
    text: "I think I've started to understand that."
  },
  {
    id: "ward_211",
    speaker: "Mother",
    text: "Good."
  },
  {
    id: "ward_212",
    speaker: "",
    text: "His mother picks up the glass."
  },
  {
    id: "ward_213",
    speaker: "Mother",
    text: "Have you eaten?"
  },
  {
    id: "ward_214",
    speaker: "Girlfriend",
    text: "Not yet. I gave him some water."
  },
  {
    id: "ward_215",
    speaker: "Mother",
    text: "I'll ask them to bring breakfast."
  },
  {
    id: "ward_216",
    speaker: "Percy",
    text: "I'm not very hungry."
  },
  {
    id: "ward_217",
    speaker: "Mother",
    text: "You should still try a little."
  },
  {
    id: "ward_218",
    speaker: "Percy",
    text: "All right."
  },
  {
    id: "ward_219",
    speaker: "",
    text: "She stands to speak with the care staff. His father remains beside the bed, looking at the medical monitor."
  },
  {
    id: "ward_220",
    speaker: "Father",
    text: "Your observations seem stable."
  },
  {
    id: "ward_221",
    speaker: "Percy",
    text: "They told me that."
  },
  {
    id: "ward_222",
    speaker: "Father",
    text: "That's encouraging. The care coordinator said the initial response to treatment was satisfactory."
  },
  {
    id: "ward_223",
    speaker: "Percy",
    text: "I heard."
  },
  {
    id: "ward_224",
    speaker: "Father",
    text: "Good. We want you to recover properly. There's no need to rush back into your usual routine."
  },
  {
    id: "ward_225",
    speaker: "Percy",
    text: "I don't intend to."
  },
  {
    id: "ward_226",
    speaker: "",
    text: "His father nods."
  },
  {
    id: "ward_227",
    speaker: "Father",
    text: "That's sensible."
  },
  {
    id: "ward_228",
    speaker: "",
    text: "Later that morning. The breakfast tray has been placed on the bedside table. Percy has eaten a little. His mother and father sit nearby, while his girlfriend remains in her chair. The door opens. An attending medical professional enters with a care coordinator carrying a tablet."
  },
  {
    id: "ward_229",
    speaker: "Medical Professional",
    text: "Good morning. I see you've woken up."
  },
  {
    id: "ward_230",
    speaker: "Percy",
    text: "Good morning."
  },
  {
    id: "ward_231",
    speaker: "Medical Professional",
    text: "How are you feeling?"
  },
  {
    id: "ward_232",
    speaker: "Percy",
    text: "A little tired. My head still feels heavy."
  },
  {
    id: "ward_233",
    speaker: "Medical Professional",
    text: "That's consistent with your current stage of recovery. We'll continue monitoring it. Have you experienced any nausea or dizziness?"
  },
  {
    id: "ward_234",
    speaker: "Percy",
    text: "No."
  },
  {
    id: "ward_235",
    speaker: "Medical Professional",
    text: "Good. Your observations have remained within the expected range, and your sleep response has been more stable since the initial treatment."
  },
  {
    id: "ward_236",
    speaker: "",
    text: "The medical professional takes a seat beside the bed."
  },
  {
    id: "ward_237",
    speaker: "Medical Professional",
    text: "I'd like to discuss your condition and the next stages of your care. Are you comfortable with your parents and girlfriend remaining here?"
  },
  {
    id: "ward_238",
    speaker: "Percy",
    text: "Yes."
  },
  {
    id: "ward_239",
    speaker: "Medical Professional",
    text: "All right."
  },
  {
    id: "ward_240",
    speaker: "",
    text: "The care coordinator activates the tablet."
  },
  {
    id: "ward_241",
    speaker: "Medical Professional",
    text: "You've already been enrolled in Lethe following your initial assessment. The programme is designed to support recovery after prolonged distress has disrupted an individual's ability to regulate emotional responses, evaluate experiences, and maintain their usual routines."
  },
  {
    id: "ward_242",
    speaker: "Percy",
    text: "What does the programme involve?"
  },
  {
    id: "ward_243",
    speaker: "Medical Professional",
    text: "It has several components. Your current medication supports sleep regulation and attention, while the clinical sessions will help you review the events leading to your admission. We'll examine the circumstances surrounding those events, the information available to you at the time, and how your interpretations developed."
  },
  {
    id: "ward_244",
    speaker: "Percy",
    text: "So I'll be discussing what happened."
  },
  {
    id: "ward_245",
    speaker: "Medical Professional",
    text: "Yes. We want you to retain your memories while developing a more stable understanding of them. There is no objective to erase your recollection of events. The goal is to reduce the distress associated with them and prevent the same pattern of interpretation from recurring."
  },
  {
    id: "ward_246",
    speaker: "Percy",
    text: "I remember most of it."
  },
  {
    id: "ward_247",
    speaker: "Medical Professional",
    text: "That's perfectly acceptable. Memory and interpretation are different things. You can accurately remember that an event occurred while reassessing what you concluded from it."
  },
  {
    id: "ward_248",
    speaker: "Percy",
    text: "I think I understand."
  },
  {
    id: "ward_249",
    speaker: "Medical Professional",
    text: "Let's begin with your own account. What do you remember about the days before your admission?"
  },
  {
    id: "ward_250",
    speaker: "",
    text: "He takes a moment."
  },
  {
    id: "ward_251",
    speaker: "Percy",
    text: "I hadn't been sleeping properly. I was becoming distracted, and I spent a lot of time reviewing things that had happened over the previous few days."
  },
  {
    id: "ward_252",
    speaker: "Medical Professional",
    text: "What were you trying to establish?"
  },
  {
    id: "ward_253",
    speaker: "Percy",
    text: "Whether several events were connected. The medical recommendation, something my girlfriend's Guide said, and the way my own Guide started responding to me."
  },
  {
    id: "ward_254",
    speaker: "Medical Professional",
    text: "And what did you conclude?"
  },
  {
    id: "ward_255",
    speaker: "Percy",
    text: "That information about me was being shared and that certain decisions were being made because of my behavior."
  },
  {
    id: "ward_256",
    speaker: "Medical Professional",
    text: "How certain were you?"
  },
  {
    id: "ward_257",
    speaker: "Percy",
    text: "Very certain."
  },
  {
    id: "ward_258",
    speaker: "Medical Professional",
    text: "Do you still regard those conclusions as established facts?"
  },
  {
    id: "ward_259",
    speaker: "",
    text: "He looks down at his hands."
  },
  {
    id: "ward_260",
    speaker: "Percy",
    text: "No. I think I treated a sequence of observations as though it proved a single explanation. I didn't have all the relevant information, but I kept trying to make the events fit together."
  },
  {
    id: "ward_261",
    speaker: "Medical Professional",
    text: "What made it difficult to consider other explanations?"
  },
  {
    id: "ward_262",
    speaker: "Percy",
    text: "I was exhausted. I was already worried, and I kept looking for something that would confirm what I thought was happening."
  },
  {
    id: "ward_263",
    speaker: "Medical Professional",
    text: "That is consistent with the effects of prolonged sleep disruption and heightened arousal. When a person remains in that condition, attention can become disproportionately directed toward perceived threats. Ambiguous information can acquire an importance it would not ordinarily have, and the resulting conclusions can become difficult to reassess."
  },
  {
    id: "ward_264",
    speaker: "Percy",
    text: "So I was interpreting everything through the same assumption."
  },
  {
    id: "ward_265",
    speaker: "Medical Professional",
    text: "It appears that way. Your observations may have been genuine, but your interpretation of their significance became increasingly inflexible."
  },
  {
    id: "ward_266",
    speaker: "Percy",
    text: "I understand."
  },
  {
    id: "ward_267",
    speaker: "Medical Professional",
    text: "That's what we'll be working on. You don't need to deny what you remember. You need to distinguish what you observed from what you inferred and allow the evidence to determine how much confidence each conclusion deserves."
  },
  {
    id: "ward_268",
    speaker: "Percy",
    text: "I think I was treating uncertainty as something that had to be resolved immediately."
  },
  {
    id: "ward_269",
    speaker: "Medical Professional",
    text: "And that created further distress. The presence of uncertainty does not necessarily indicate that an immediate investigation is required. Sometimes the most appropriate response is to recognize the limits of the information available and defer judgment until further evidence can be assessed."
  },
  {
    id: "ward_270",
    speaker: "Percy",
    text: "That makes sense."
  },
  {
    id: "ward_271",
    speaker: "",
    text: "The medical professional reviews the tablet."
  },
  {
    id: "ward_272",
    speaker: "Medical Professional",
    text: "Your Guide had identified changes in your sleep and concentration before the incident. These observations were communicated through the appropriate health-support channels, which contributed to the recommendation for cognitive-regulation medication."
  },
  {
    id: "ward_273",
    speaker: "Percy",
    text: "I remember my mother telling me."
  },
  {
    id: "ward_274",
    speaker: "Medical Professional",
    text: "The Guide identifies changes in routine and reports relevant observations. Clinical personnel then assess whether additional support is appropriate. The recommendation was not an independent medical decision made by the Guide."
  },
  {
    id: "ward_275",
    speaker: "Percy",
    text: "I see."
  },
  {
    id: "ward_276",
    speaker: "Medical Professional",
    text: "The medication is intended to support sleep consistency, attention, and emotional regulation. We'll monitor its effects throughout your care. It should help reduce the persistent uneasiness and heightened vigilance you've been experiencing."
  },
  {
    id: "ward_277",
    speaker: "Percy",
    text: "I still feel a little unsettled."
  },
  {
    id: "ward_278",
    speaker: "Medical Professional",
    text: "That can persist after a prolonged period of distress. You may notice the feeling without being able to identify a particular cause. It does not automatically indicate that a new problem is occurring. We'll continue assessing it and adjust your treatment if needed."
  },
  {
    id: "ward_279",
    speaker: "Percy",
    text: "So I don't need to keep trying to identify what it means."
  },
  {
    id: "ward_280",
    speaker: "Medical Professional",
    text: "Not every uncomfortable sensation requires an immediate explanation. You can report it during your sessions and allow the clinical team to evaluate it in context."
  },
  {
    id: "ward_281",
    speaker: "Percy",
    text: "All right."
  },
  {
    id: "ward_282",
    speaker: "",
    text: "The medical professional moves to the next section."
  },
  {
    id: "ward_283",
    speaker: "Medical Professional",
    text: "I'd also like to revisit the conversation with your girlfriend. You were particularly distressed by a response generated by her Guide."
  },
  {
    id: "ward_284",
    speaker: "Percy",
    text: "Yes."
  },
  {
    id: "ward_285",
    speaker: "Medical Professional",
    text: "What do you remember?"
  },
  {
    id: "ward_286",
    speaker: "Percy",
    text: "She asked it to help her explain her family's decision. The response addressed a question I had asked her privately, even though I hadn't told anyone else about it."
  },
  {
    id: "ward_287",
    speaker: "Medical Professional",
    text: "Did it reproduce the exact question?"
  },
  {
    id: "ward_288",
    speaker: "Percy",
    text: "No. It responded to the meaning of it."
  },
  {
    id: "ward_289",
    speaker: "Medical Professional",
    text: "And what did you conclude?"
  },
  {
    id: "ward_290",
    speaker: "Percy",
    text: "That my Guide had shared something about me with hers."
  },
  {
    id: "ward_291",
    speaker: "Medical Professional",
    text: "Did you have access to the context used to generate that response?"
  },
  {
    id: "ward_292",
    speaker: "Percy",
    text: "No."
  },
  {
    id: "ward_293",
    speaker: "Medical Professional",
    text: "Then your conclusion was based on the similarity you observed, rather than complete information about how the response was generated. The Guides use connected contextual services, but coordination between services does not mean unrestricted access to private conversations. A response can reflect established language patterns and relevant contextual information without reproducing an undisclosed exchange."
  },
  {
    id: "ward_294",
    speaker: "Percy",
    text: "I think I understood that distinction too broadly. I treated connectivity as proof of disclosure."
  },
  {
    id: "ward_295",
    speaker: "Medical Professional",
    text: "That's a useful way to put it. You recognized a real feature of the assistance network, but assigned it a significance that the available evidence did not establish."
  },
  {
    id: "ward_296",
    speaker: "Percy",
    text: "I was already expecting something to be wrong."
  },
  {
    id: "ward_297",
    speaker: "Medical Professional",
    text: "Which made it more difficult to evaluate the response independently."
  },
  {
    id: "ward_298",
    speaker: "",
    text: "He glances at his girlfriend."
  },
  {
    id: "ward_299",
    speaker: "Percy",
    text: "I think I made you uncomfortable."
  },
  {
    id: "ward_300",
    speaker: "Girlfriend",
    text: "A little."
  },
  {
    id: "ward_301",
    speaker: "Percy",
    text: "I'm sorry."
  },
  {
    id: "ward_302",
    speaker: "Girlfriend",
    text: "I know you weren't feeling well. I was trying to explain something to you, and suddenly I felt like I had to defend what my Guide said."
  },
  {
    id: "ward_303",
    speaker: "Percy",
    text: "You shouldn't have had to."
  },
  {
    id: "ward_304",
    speaker: "Girlfriend",
    text: "No. But I understand why you were concerned at the time."
  },
  {
    id: "ward_305",
    speaker: "Percy",
    text: "I believe you when you say you didn't tell it about our conversation."
  },
  {
    id: "ward_306",
    speaker: "Girlfriend",
    text: "I didn't."
  },
  {
    id: "ward_307",
    speaker: "Percy",
    text: "I know. I should've trusted what you told me instead of treating the response as proof of something else."
  },
  {
    id: "ward_308",
    speaker: "",
    text: "She gives his hand a light squeeze."
  },
  {
    id: "ward_309",
    speaker: "Girlfriend",
    text: "It's all right. We can move on from that."
  },
  {
    id: "ward_310",
    speaker: "",
    text: "The medical professional waits for the exchange to conclude."
  },
  {
    id: "ward_311",
    speaker: "Medical Professional",
    text: "This is precisely why we distinguish an event from the interpretation assigned to it. The memory can remain intact while the conclusion is reassessed."
  },
  {
    id: "ward_312",
    speaker: "Percy",
    text: "Yes."
  },
  {
    id: "ward_313",
    speaker: "Medical Professional",
    text: "There is another matter in your assessment. You had become increasingly preoccupied with the prenatal decision involving your girlfriend's family."
  },
  {
    id: "ward_314",
    speaker: "",
    text: "Percy looks toward her."
  },
  {
    id: "ward_315",
    speaker: "Medical Professional",
    text: "You had raised questions regarding the assessment's predictive limitations and the family's responsibility for making a decision under uncertainty."
  },
  {
    id: "ward_316",
    speaker: "Percy",
    text: "I remember."
  },
  {
    id: "ward_317",
    speaker: "Medical Professional",
    text: "How do you understand those concerns now?"
  },
  {
    id: "ward_318",
    speaker: "Percy",
    text: "I kept thinking about what his life might have been like. Whether he could have been happy. Whether the assessment could really account for everything."
  },
  {
    id: "ward_319",
    speaker: "Medical Professional",
    text: "And what did you conclude?"
  },
  {
    id: "ward_320",
    speaker: "Percy",
    text: "That because nobody could know exactly what his life would have been like, the decision might have been wrong."
  },
  {
    id: "ward_321",
    speaker: "Medical Professional",
    text: "The limits of prediction are important, but they do not eliminate the value of medical evidence. An assessment evaluates probable outcomes based on what is currently known. It does not claim absolute knowledge of an individual's future."
  },
  {
    id: "ward_322",
    speaker: "Percy",
    text: "I think I was treating the uncertainty as though it invalidated the assessment."
  },
  {
    id: "ward_323",
    speaker: "Medical Professional",
    text: "The family still had responsibilities to consider. The specialists provided their findings, the family considered the recommendation, and a decision was made in the circumstances available to them. It is possible to acknowledge what cannot be known without assigning blame to those who made a decision based on the available evidence."
  },
  {
    id: "ward_324",
    speaker: "Percy",
    text: "I understand that now."
  },
  {
    id: "ward_325",
    speaker: "Medical Professional",
    text: "Good. You need not deny that the question was emotionally significant to you. What matters is that you can consider its context without allowing unresolved possibilities to become a source of persistent distress."
  },
  {
    id: "ward_326",
    speaker: "",
    text: "Percy looks toward his girlfriend."
  },
  {
    id: "ward_327",
    speaker: "Percy",
    text: "I think I was too focused on what I couldn't know."
  },
  {
    id: "ward_328",
    speaker: "Girlfriend",
    text: "You were."
  },
  {
    id: "ward_329",
    speaker: "Percy",
    text: "I didn't consider how much my questions were asking you to explain something your family had already gone through."
  },
  {
    id: "ward_330",
    speaker: "Girlfriend",
    text: "I know you were trying to understand."
  },
  {
    id: "ward_331",
    speaker: "Percy",
    text: "Still, I should have been more considerate."
  },
  {
    id: "ward_332",
    speaker: "Girlfriend",
    text: "We can leave it there."
  },
  {
    id: "ward_333",
    speaker: "",
    text: "She adjusts the blanket near his hand."
  },
  {
    id: "ward_334",
    speaker: "Girlfriend",
    text: "Just don't start another investigation while you're here."
  },
  {
    id: "ward_335",
    speaker: "Percy",
    text: "I'll try to restrain myself."
  },
  {
    id: "ward_336",
    speaker: "Girlfriend",
    text: "Please do."
  },
  {
    id: "ward_337",
    speaker: "",
    text: "He smiles. The doctor continues."
  },
  {
    id: "ward_338",
    speaker: "Medical Professional",
    text: "The remaining part of your treatment will involve guided review, medication monitoring, and gradual reintegration into your usual environment. We'll establish a consistent routine and assess your response before restoring your regular assistance services."
  },
  {
    id: "ward_339",
    speaker: "Percy",
    text: "My Guide will be replaced?"
  },
  {
    id: "ward_340",
    speaker: "Medical Professional",
    text: "Yes. Once the clinical team considers it appropriate, your personal assistance services will be restored. There is no need to rush that stage."
  },
  {
    id: "ward_341",
    speaker: "Percy",
    text: "All right."
  },
  {
    id: "ward_342",
    speaker: "Medical Professional",
    text: "You may still experience some uneasiness as your routine stabilizes. The treatment is intended to address that gradually. We'll continue evaluating your response rather than assuming that every day will be the same."
  },
  {
    id: "ward_343",
    speaker: "Percy",
    text: "I understand."
  },
  {
    id: "ward_344",
    speaker: "Medical Professional",
    text: "Good. We'll review your condition again this afternoon."
  },
  {
    id: "ward_345",
    speaker: "",
    text: "The medical professional stands and speaks briefly with the care coordinator before leaving."
  },
  {
    id: "ward_346",
    speaker: "",
    text: "The room settles again. His mother moves closer to the bed."
  },
  {
    id: "ward_347",
    speaker: "Mother",
    text: "How did that go?"
  },
  {
    id: "ward_348",
    speaker: "Percy",
    text: "Fine. They explained what happened and what they'll be doing next."
  },
  {
    id: "ward_349",
    speaker: "Father",
    text: "Did everything make sense?"
  },
  {
    id: "ward_350",
    speaker: "Percy",
    text: "Yes. I think I understand why they want to review the events with me."
  },
  {
    id: "ward_351",
    speaker: "Mother",
    text: "That's good."
  },
  {
    id: "ward_352",
    speaker: "Percy",
    text: "I think I needed to step back from everything. I was trying to resolve too many things at once."
  },
  {
    id: "ward_353",
    speaker: "Father",
    text: "You don't need to carry every responsibility yourself."
  },
  {
    id: "ward_354",
    speaker: "Percy",
    text: "I know."
  },
  {
    id: "ward_355",
    speaker: "",
    text: "His mother takes his hand."
  },
  {
    id: "ward_356",
    speaker: "Mother",
    text: "The important thing is that you're receiving the right care now."
  },
  {
    id: "ward_357",
    speaker: "Percy",
    text: "I agree."
  },
  {
    id: "ward_358",
    speaker: "Father",
    text: "We'll support the programme and make sure you have everything you need."
  },
  {
    id: "ward_359",
    speaker: "Percy",
    text: "Thank you."
  },
  {
    id: "ward_360",
    speaker: "",
    text: "His mother looks toward the breakfast tray."
  },
  {
    id: "ward_361",
    speaker: "Mother",
    text: "Have you finished eating?"
  },
  {
    id: "ward_362",
    speaker: "Percy",
    text: "Almost."
  },
  {
    id: "ward_363",
    speaker: "Mother",
    text: "You should finish what you can. You need your strength."
  },
  {
    id: "ward_364",
    speaker: "Percy",
    text: "All right."
  },
  {
    id: "ward_365",
    speaker: "",
    text: "His father checks the care schedule on his device."
  },
  {
    id: "ward_366",
    speaker: "Father",
    text: "The coordinator said we'll receive updates about your progress. There will be a few restrictions on visits during the initial sessions, but we'll arrange our schedules accordingly."
  },
  {
    id: "ward_367",
    speaker: "Percy",
    text: "You don't have to come every day."
  },
  {
    id: "ward_368",
    speaker: "Mother",
    text: "We'll decide that ourselves."
  },
  {
    id: "ward_369",
    speaker: "Father",
    text: "Your mother has already decided."
  },
  {
    id: "ward_370",
    speaker: "Mother",
    text: "Naturally."
  },
  {
    id: "ward_371",
    speaker: "",
    text: "Percy laughs softly. His girlfriend looks at him."
  },
  {
    id: "ward_372",
    speaker: "Girlfriend",
    text: "You really do look better when you laugh."
  },
  {
    id: "ward_373",
    speaker: "Percy",
    text: "That's a rather low standard."
  },
  {
    id: "ward_374",
    speaker: "Girlfriend",
    text: "I'm working with what I have."
  },
  {
    id: "ward_375",
    speaker: "",
    text: "He smiles at her. She reaches over and brushes the hair away from his forehead."
  },
  {
    id: "ward_376",
    speaker: "Girlfriend",
    text: "You should rest. You've had enough conversation for one morning."
  },
  {
    id: "ward_377",
    speaker: "Percy",
    text: "You're the one who kept talking."
  },
  {
    id: "ward_378",
    speaker: "Girlfriend",
    text: "I was making sure you were awake."
  },
  {
    id: "ward_379",
    speaker: "Percy",
    text: "I think you've established that."
  },
  {
    id: "ward_380",
    speaker: "Girlfriend",
    text: "Good."
  },
  {
    id: "ward_381",
    speaker: "",
    text: "She returns to her chair. His mother and father move toward the window to speak quietly with the care coordinator, leaving the two of them some privacy."
  },
  {
    id: "ward_382",
    speaker: "Girlfriend",
    text: "I should probably go home later and get some proper sleep."
  },
  {
    id: "ward_383",
    speaker: "Percy",
    text: "You should."
  },
  {
    id: "ward_384",
    speaker: "Girlfriend",
    text: "I'll come back when I'm able to."
  },
  {
    id: "ward_385",
    speaker: "Percy",
    text: "Don't rearrange your entire week around visiting me."
  },
  {
    id: "ward_386",
    speaker: "Girlfriend",
    text: "I won't. I have my schedule."
  },
  {
    id: "ward_387",
    speaker: "Percy",
    text: "Good."
  },
  {
    id: "ward_388",
    speaker: "",
    text: "A small silence. He looks at her."
  },
  {
    id: "ward_389",
    speaker: "Percy",
    text: "You stayed awake all night because of me."
  },
  {
    id: "ward_390",
    speaker: "Girlfriend",
    text: "I wanted to be here."
  },
  {
    id: "ward_391",
    speaker: "Percy",
    text: "I know. I just don't want you exhausting yourself."
  },
  {
    id: "ward_392",
    speaker: "Girlfriend",
    text: "Then recover properly. That would make things easier for everyone."
  },
  {
    id: "ward_393",
    speaker: "Percy",
    text: "I'll do my best."
  },
  {
    id: "ward_394",
    speaker: "",
    text: "She reaches for his hand and gives it a gentle squeeze. He looks at their hands for a moment."
  },
  {
    id: "ward_395",
    speaker: "Percy",
    text: "I missed this."
  },
  {
    id: "ward_396",
    speaker: "Girlfriend",
    text: "What?"
  },
  {
    id: "ward_397",
    speaker: "Percy",
    text: "Just sitting with you."
  },
  {
    id: "ward_398",
    speaker: "",
    text: "She smiles, then rests her hand against his cheek."
  },
  {
    id: "ward_399",
    speaker: "Girlfriend",
    text: "Then get better. We have things to do when you get out."
  },
  {
    id: "ward_400",
    speaker: "Percy",
    text: "I haven't forgotten."
  },
  {
    id: "ward_401",
    speaker: "Girlfriend",
    text: "Good."
  },
  {
    id: "ward_402",
    speaker: "",
    text: "She leans forward and kisses his forehead. He closes his eyes briefly, then settles back against the pillow."
  },
  {
    id: "ward_403",
    speaker: "",
    text: "Later that morning. His girlfriend has resumed reading her school materials. His parents are speaking quietly near the window. The wall terminal displays the day's care schedule."
  },
  {
    id: "ward_404",
    speaker: "",
    text: "ON-SCREEN DISPLAY: Current phase: Stabilization. Monitoring: Sleep, attention, emotional regulation. Next session: Guided cognitive review. Medication: Scheduled administration. Care coordination: Active."
  },
  {
    id: "ward_405",
    speaker: "",
    text: "Percy reads the display. He remembers the events that preceded his admission. The conversation in the park. His adviser's questions. The response on his girlfriend's device. His own Guide. The camera. The medication scattered across the dining table. The memories are still there."
  },
  {
    id: "ward_406",
    speaker: "",
    text: "But he is beginning to understand that remembering an event and accurately understanding its significance are not the same thing. He had spent days connecting separate observations through a single explanation. His lack of sleep and growing distress had made it increasingly difficult to consider other interpretations. What had begun as a desire to understand had become an increasingly rigid effort to confirm what he feared."
  },
  {
    id: "ward_407",
    speaker: "",
    text: "The clinical team has given him a framework for examining those experiences. He can review what happened without treating every recollection as another unresolved problem. He can acknowledge uncertainty without feeling compelled to eliminate it. He can recognize that his emotional responses affected his judgment."
  },
  {
    id: "ward_408",
    speaker: "",
    text: "There are still moments when he feels slightly uneasy, although he cannot identify a particular reason. He remembers what the doctor said: prolonged vigilance can persist beyond the circumstances that produced it. The response can be monitored and addressed through treatment. He does not pursue the sensation further."
  },
  {
    id: "ward_409",
    speaker: "",
    text: "He looks toward his girlfriend, who is now reading something on her device, occasionally tapping her foot against the chair."
  },
  {
    id: "ward_410",
    speaker: "Percy",
    text: "(Internal.) I remember everything. But I don't have to keep reliving it."
  },
  {
    id: "ward_411",
    speaker: "Percy",
    text: "(Internal.) I had been trying to understand too many things while I was barely able to rest. I treated every uncertainty as something that demanded an answer, and every coincidence as something that needed to be examined."
  },
  {
    id: "ward_412",
    speaker: "Percy",
    text: "(Internal.) I had mistaken the urgency I felt for the importance of what I was thinking."
  },
  {
    id: "ward_413",
    speaker: "",
    text: "His girlfriend looks up."
  },
  {
    id: "ward_414",
    speaker: "Girlfriend",
    text: "What?"
  },
  {
    id: "ward_415",
    speaker: "Percy",
    text: "Nothing."
  },
  {
    id: "ward_416",
    speaker: "Girlfriend",
    text: "You're staring again."
  },
  {
    id: "ward_417",
    speaker: "Percy",
    text: "Just thinking."
  },
  {
    id: "ward_418",
    speaker: "Girlfriend",
    text: "You really haven't changed."
  },
  {
    id: "ward_419",
    speaker: "",
    text: "He smiles."
  },
  {
    id: "ward_420",
    speaker: "Percy",
    text: "Maybe not."
  },
  {
    id: "ward_421",
    speaker: "",
    text: "She returns to her reading. Percy looks toward the window. He knows what happened. He remembers what he thought, what he feared, and what he did. But he no longer believes that every feeling of uncertainty requires another investigation. He trusts the clinical process to help him evaluate those experiences more clearly, and he accepts that his treatment is necessary for his recovery. His current uneasiness is something he can discuss during his sessions. It does not need to become another conclusion. He settles back against the pillow."
  },
  {
    id: "ward_422",
    speaker: "",
    text: "The monitor continues its steady rhythm. His parents remain in the room. His girlfriend is still beside him. The wall terminal updates his care status."
  },
  {
    id: "ward_423",
    speaker: "",
    text: "ON-SCREEN DISPLAY: Stabilization ongoing. Next review scheduled."
  },
  {
    id: "ward_424",
    speaker: "",
    text: "END SCENE"
  },
  {
    id: "coastTitle",
    speaker: "",
    text: "DAY 09 — SCENE 01: THE COAST"
  },
  {
    id: "coast",
    speaker: "",
    text: "Afternoon. The coast is busy but unhurried. Families occupy the shaded seating areas. Couples walk along the promenade, and small groups gather near the waterfront. The sea stretches beyond the viewing deck, its surface reflecting the afternoon sunlight. Percy and his girlfriend approach along the paved walkway. He carries a small bag containing refreshments. His girlfriend walks a few steps ahead, occasionally looking back to make sure he is following."
  },
  {
    id: "coast_02",
    speaker: "Girlfriend",
    text: "You're walking too slowly."
  },
  {
    id: "coast_03",
    speaker: "Percy",
    text: "I'm walking at a perfectly reasonable pace."
  },
  {
    id: "coast_04",
    speaker: "Girlfriend",
    text: "You've been saying that for the past five minutes."
  },
  {
    id: "coast_05",
    speaker: "Percy",
    text: "We aren't in a hurry."
  },
  {
    id: "coast_06",
    speaker: "Girlfriend",
    text: "We might be if you keep stopping."
  },
  {
    id: "coast_07",
    speaker: "Percy",
    text: "I stopped once."
  },
  {
    id: "coast_08",
    speaker: "Girlfriend",
    text: "Twice."
  },
  {
    id: "coast_09",
    speaker: "Percy",
    text: "The first one wasn't really a stop."
  },
  {
    id: "coast_10",
    speaker: "Girlfriend",
    text: "You stood there looking at a boat."
  },
  {
    id: "coast_11",
    speaker: "Percy",
    text: "I was looking at the water."
  },
  {
    id: "coast_12",
    speaker: "Girlfriend",
    text: "That is somehow worse."
  },
  {
    id: "coast_13",
    speaker: "",
    text: "He laughs and catches up with her. She reaches for the bag he is carrying."
  },
  {
    id: "coast_14",
    speaker: "Girlfriend",
    text: "Give me that."
  },
  {
    id: "coast_15",
    speaker: "Percy",
    text: "I've got it."
  },
  {
    id: "coast_16",
    speaker: "Girlfriend",
    text: "I know. I just want to carry something."
  },
  {
    id: "coast_17",
    speaker: "Percy",
    text: "You can carry the drinks."
  },
  {
    id: "coast_18",
    speaker: "Girlfriend",
    text: "Very generous."
  },
  {
    id: "coast_19",
    speaker: "",
    text: "She takes one of the drinks from the bag. They continue walking."
  },
  {
    id: "coast_20",
    speaker: "Girlfriend",
    text: "I haven't been here in a while."
  },
  {
    id: "coast_21",
    speaker: "Percy",
    text: "Really?"
  },
  {
    id: "coast_22",
    speaker: "Girlfriend",
    text: "I think the last time was with my parents. We came here for dinner, but it was already getting dark so we didn't stay long."
  },
  {
    id: "coast_23",
    speaker: "Percy",
    text: "I thought you'd been here with your friends."
  },
  {
    id: "coast_24",
    speaker: "Girlfriend",
    text: "All a sketch, never colored."
  },
  {
    id: "coast_25",
    speaker: "Percy",
    text: "Wow, such an artist. Why is that?"
  },
  {
    id: "coast_26",
    speaker: "Girlfriend",
    text: "Everyone had somewhere else to be. You know how it is."
  },
  {
    id: "coast_27",
    speaker: "Percy",
    text: "Unfortunately."
  },
  {
    id: "coast_28",
    speaker: "Girlfriend",
    text: "And now I'm finally here."
  },
  {
    id: "coast_29",
    speaker: "Percy",
    text: "With me. You should be honored."
  },
  {
    id: "coast_30",
    speaker: "Girlfriend",
    text: "Yes, with you. Don't make it sound like an accomplishment."
  },
  {
    id: "coast_31",
    speaker: "Percy",
    text: "It took some scheduling."
  },
  {
    id: "coast_32",
    speaker: "Girlfriend",
    text: "And a hospital admission."
  },
  {
    id: "coast_33",
    speaker: "Percy",
    text: "I was going to leave that part out."
  },
  {
    id: "coast_34",
    speaker: "Girlfriend",
    text: "You don't get to edit the history."
  },
  {
    id: "coast_35",
    speaker: "",
    text: "He looks at her, amused."
  },
  {
    id: "coast_36",
    speaker: "Percy",
    text: "Fair enough."
  },
  {
    id: "coast_37",
    speaker: "",
    text: "They reach the promenade overlooking the water. The girlfriend walks toward the railing. She rests her arms on it and looks out toward the sea."
  },
  {
    id: "coast_38",
    speaker: "Girlfriend",
    text: "It's nice here."
  },
  {
    id: "coast_39",
    speaker: "Percy",
    text: "It is."
  },
  {
    id: "coast_40",
    speaker: "Girlfriend",
    text: "I thought it would be more crowded."
  },
  {
    id: "coast_41",
    speaker: "Percy",
    text: "The viewing deck gets busier later in the afternoon."
  },
  {
    id: "coast_42",
    speaker: "Girlfriend",
    text: "How do you know?"
  },
  {
    id: "coast_43",
    speaker: "Percy",
    text: "I checked the visitor schedule."
  },
  {
    id: "coast_44",
    speaker: "",
    text: "She turns toward him."
  },
  {
    id: "coast_45",
    speaker: "Girlfriend",
    text: "You checked the visitor schedule?"
  },
  {
    id: "coast_46",
    speaker: "Percy",
    text: "I wanted to avoid the busiest period."
  },
  {
    id: "coast_47",
    speaker: "Girlfriend",
    text: "You actually planned this."
  },
  {
    id: "coast_48",
    speaker: "Percy",
    text: "I can plan a date."
  },
  {
    id: "coast_49",
    speaker: "Girlfriend",
    text: "I never said you couldn't."
  },
  {
    id: "coast_50",
    speaker: "Percy",
    text: "You were implying it."
  },
  {
    id: "coast_51",
    speaker: "Girlfriend",
    text: "I was remembering the time you spent twenty minutes deciding where we should eat and then suggested the same place we always go."
  },
  {
    id: "coast_52",
    speaker: "Percy",
    text: "It's a reliable establishment."
  },
  {
    id: "coast_53",
    speaker: "Girlfriend",
    text: "There it is again."
  },
  {
    id: "coast_54",
    speaker: "",
    text: "She laughs and turns back toward the water. He stands beside her. For a while, neither speaks. The wind moves through their hair. Below them, the waves break against the seawall."
  },
  {
    id: "coast_55",
    speaker: "",
    text: "He looks at her. She has been looking forward to this afternoon for some time. He remembers their conversation at the school park, the promise they made, and the way she had insisted that he leave his research behind. He is glad they finally made it."
  },
  {
    id: "coast_56",
    speaker: "Percy",
    text: "Was it worth the wait?"
  },
  {
    id: "coast_57",
    speaker: "Girlfriend",
    text: "We'll see."
  },
  {
    id: "coast_58",
    speaker: "Percy",
    text: "That's not a very encouraging answer."
  },
  {
    id: "coast_59",
    speaker: "Girlfriend",
    text: "We haven't even reached the viewing deck yet."
  },
  {
    id: "coast_60",
    speaker: "Percy",
    text: "I thought this was the viewing deck."
  },
  {
    id: "coast_61",
    speaker: "Girlfriend",
    text: "There's a better spot further along."
  },
  {
    id: "coast_62",
    speaker: "Percy",
    text: "You could've mentioned that before I stopped."
  },
  {
    id: "coast_63",
    speaker: "Girlfriend",
    text: "You were the one who wanted to look at the water."
  },
  {
    id: "coast_64",
    speaker: "",
    text: "He shakes his head, smiling. She takes his hand."
  },
  {
    id: "coast_65",
    speaker: "Girlfriend",
    text: "Come on."
  },
  {
    id: "coast_66",
    speaker: "",
    text: "They walk further along the promenade."
  },
  {
    id: "coast_67",
    speaker: "",
    text: "They arrive at the viewing deck. A few people occupy the benches, but there is enough space for the two of them to sit together. His girlfriend chooses a bench near the railing. She places her bag down and sits. He puts their refreshments between them."
  },
  {
    id: "coast_68",
    speaker: "Girlfriend",
    text: "This is better."
  },
  {
    id: "coast_69",
    speaker: "Percy",
    text: "I'll admit it."
  },
  {
    id: "coast_70",
    speaker: "Girlfriend",
    text: "You should. I found it."
  },
  {
    id: "coast_71",
    speaker: "Percy",
    text: "You did."
  },
  {
    id: "coast_72",
    speaker: "",
    text: "He sits beside her. She takes out a small container of food and opens it."
  },
  {
    id: "coast_73",
    speaker: "Percy",
    text: "What's that?"
  },
  {
    id: "coast_74",
    speaker: "Girlfriend",
    text: "Something for us to eat."
  },
  {
    id: "coast_75",
    speaker: "Percy",
    text: "You brought food?"
  },
  {
    id: "coast_76",
    speaker: "Girlfriend",
    text: "I wasn't sure whether you'd eaten properly before we left."
  },
  {
    id: "coast_77",
    speaker: "Percy",
    text: "I had lunch."
  },
  {
    id: "coast_78",
    speaker: "Girlfriend",
    text: "What did you eat?"
  },
  {
    id: "coast_79",
    speaker: "Percy",
    text: "Lunch."
  },
  {
    id: "coast_80",
    speaker: "Girlfriend",
    text: "That's not an answer."
  },
  {
    id: "coast_81",
    speaker: "Percy",
    text: "Rice and fish."
  },
  {
    id: "coast_82",
    speaker: "Girlfriend",
    text: "How much?"
  },
  {
    id: "coast_83",
    speaker: "Percy",
    text: "Enough."
  },
  {
    id: "coast_84",
    speaker: "",
    text: "She gives him a look."
  },
  {
    id: "coast_85",
    speaker: "Percy",
    text: "You're becoming very much like my mother."
  },
  {
    id: "coast_86",
    speaker: "Girlfriend",
    text: "Someone has to make sure you eat."
  },
  {
    id: "coast_87",
    speaker: "Percy",
    text: "I can manage that myself."
  },
  {
    id: "coast_88",
    speaker: "Girlfriend",
    text: "I'm aware. I still brought food."
  },
  {
    id: "coast_89",
    speaker: "",
    text: "She opens the container and offers it to him. He takes a piece."
  },
  {
    id: "coast_90",
    speaker: "Percy",
    text: "Thank you."
  },
  {
    id: "coast_91",
    speaker: "Girlfriend",
    text: "You're welcome."
  },
  {
    id: "coast_92",
    speaker: "",
    text: "They eat while watching the water. A small boat passes in the distance."
  },
  {
    id: "coast_93",
    speaker: "Girlfriend",
    text: "Do you remember when we first came here together?"
  },
  {
    id: "coast_94",
    speaker: "Percy",
    text: "Not exactly. Was that during our first year?"
  },
  {
    id: "coast_95",
    speaker: "Girlfriend",
    text: "Around then. We were walking with the others, and you kept trying to tell me something."
  },
  {
    id: "coast_96",
    speaker: "Percy",
    text: "What was I trying to tell you?"
  },
  {
    id: "coast_97",
    speaker: "Girlfriend",
    text: "I don't remember. I just remember you getting increasingly frustrated because I wouldn't listen."
  },
  {
    id: "coast_98",
    speaker: "Percy",
    text: "That's very specific."
  },
  {
    id: "coast_99",
    speaker: "Girlfriend",
    text: "You were holding my hand and talking at the same time. I was looking at the water."
  },
  {
    id: "coast_100",
    speaker: "Percy",
    text: "So you weren't listening."
  },
  {
    id: "coast_101",
    speaker: "Girlfriend",
    text: "I was listening. I just wasn't looking at you."
  },
  {
    id: "coast_102",
    speaker: "Percy",
    text: "That sounds worse."
  },
  {
    id: "coast_103",
    speaker: "Girlfriend",
    text: "It was something about a competition, I think."
  },
  {
    id: "coast_104",
    speaker: "Percy",
    text: "I probably wanted to tell you that I qualified."
  },
  {
    id: "coast_105",
    speaker: "Girlfriend",
    text: "You did qualify."
  },
  {
    id: "coast_106",
    speaker: "Percy",
    text: "I know."
  },
  {
    id: "coast_107",
    speaker: "Girlfriend",
    text: "And then you spent the rest of the afternoon pretending you weren't excited."
  },
  {
    id: "coast_108",
    speaker: "Percy",
    text: "I wasn't pretending."
  },
  {
    id: "coast_109",
    speaker: "Girlfriend",
    text: "You were practically glowing."
  },
  {
    id: "coast_110",
    speaker: "",
    text: "He laughs."
  },
  {
    id: "coast_111",
    speaker: "Percy",
    text: "You remember too much."
  },
  {
    id: "coast_112",
    speaker: "Girlfriend",
    text: "Someone has to."
  },
  {
    id: "coast_113",
    speaker: "",
    text: "She leans against his shoulder. He shifts slightly to make room for her."
  },
  {
    id: "coast_114",
    speaker: "Girlfriend",
    text: "I missed doing this."
  },
  {
    id: "coast_115",
    speaker: "Percy",
    text: "Sitting around?"
  },
  {
    id: "coast_116",
    speaker: "Girlfriend",
    text: "Spending time with you without having to worry about when you'll disappear into your work."
  },
  {
    id: "coast_117",
    speaker: "Percy",
    text: "That's fair."
  },
  {
    id: "coast_118",
    speaker: "Girlfriend",
    text: "I know your work matters to you. I don't expect you to stop being interested in it. I just want you to remember that there's more to your life than what you're working on."
  },
  {
    id: "coast_119",
    speaker: "Percy",
    text: "I've been thinking about that."
  },
  {
    id: "coast_120",
    speaker: "Girlfriend",
    text: "Have you?"
  },
  {
    id: "coast_121",
    speaker: "Percy",
    text: "Yes. I think I had trouble recognizing when something had become more demanding than it was useful. I kept treating every question as something I needed to resolve, even when I wasn't in a position to evaluate it properly."
  },
  {
    id: "coast_122",
    speaker: "Girlfriend",
    text: "You were putting a lot of pressure on yourself."
  },
  {
    id: "coast_123",
    speaker: "Percy",
    text: "I was."
  },
  {
    id: "coast_124",
    speaker: "",
    text: "He looks toward the horizon."
  },
  {
    id: "coast_125",
    speaker: "Percy",
    text: "I think I confused being persistent with being reasonable. I thought that as long as I kept examining something, I was getting closer to understanding it. But I wasn't considering how my own condition affected the conclusions I was reaching."
  },
  {
    id: "coast_126",
    speaker: "Girlfriend",
    text: "That sounds like something from one of your sessions."
  },
  {
    id: "coast_127",
    speaker: "Percy",
    text: "Some of it probably is."
  },
  {
    id: "coast_128",
    speaker: "Girlfriend",
    text: "Is that a bad thing?"
  },
  {
    id: "coast_129",
    speaker: "Percy",
    text: "No. I think it was useful."
  },
  {
    id: "coast_130",
    speaker: "",
    text: "She looks at him."
  },
  {
    id: "coast_131",
    speaker: "Percy",
    text: "I've had time to review what happened. I don't think I was evaluating things very well. I was exhausted, and I became too preoccupied with possibilities that I couldn't establish. It affected how I treated people, too."
  },
  {
    id: "coast_132",
    speaker: "Girlfriend",
    text: "You were having a difficult time."
  },
  {
    id: "coast_133",
    speaker: "Percy",
    text: "That explains it. It doesn't mean I shouldn't take responsibility for it."
  },
  {
    id: "coast_134",
    speaker: "Girlfriend",
    text: "I suppose that's true."
  },
  {
    id: "coast_135",
    speaker: "",
    text: "She takes his hand."
  },
  {
    id: "coast_136",
    speaker: "Girlfriend",
    text: "You seem more settled now."
  },
  {
    id: "coast_137",
    speaker: "Percy",
    text: "I feel better."
  },
  {
    id: "coast_138",
    speaker: "Girlfriend",
    text: "Good."
  },
  {
    id: "coast_139",
    speaker: "",
    text: "She returns her attention to the sea. He rests his cheek briefly against the top of her head."
  },
  {
    id: "coast_140",
    speaker: "Percy",
    text: "I think I've needed this."
  },
  {
    id: "coast_141",
    speaker: "Girlfriend",
    text: "The food?"
  },
  {
    id: "coast_142",
    speaker: "Percy",
    text: "That, too."
  },
  {
    id: "coast_143",
    speaker: "",
    text: "She laughs and nudges him."
  },
  {
    id: "coast_144",
    speaker: "Girlfriend",
    text: "You're welcome."
  },
  {
    id: "coast_145",
    speaker: "",
    text: "They remain seated, watching the water. The afternoon continues around them. People pass along the promenade. Somewhere behind them, a group of children laugh as they run toward the open walkway. His girlfriend lifts her head."
  },
  {
    id: "coast_146",
    speaker: "Girlfriend",
    text: "Do you want to walk closer to the water?"
  },
  {
    id: "coast_147",
    speaker: "Percy",
    text: "Sure."
  },
  {
    id: "coast_148",
    speaker: "Girlfriend",
    text: "Let's go before it gets too crowded."
  },
  {
    id: "coast_149",
    speaker: "",
    text: "She stands and offers him her hand. He takes it. They leave the bench and walk toward the lower path."
  },
  {
    id: "coast_150",
    speaker: "",
    text: ""
  }
];