// Survey questions and options, from the "Model Template v3" sheet of
// "Support SF Schools Qs: Placements". The keys are the ids shared by the
// frontend survey and the model; the strings are the labels shown to users.
export const SURVEY = {
  motivation: {
    question:
      "What is motivating your interest in supporting SF Public Schools?",
    options: {
      general_support: "I generally support public education",
      local_school:
        "I live nearby and would like to help a local public school",
      alumni: "I am an alumni of SFUSD",
      current_parent: "I am the parent/guardian of a current SFUSD student",
      alumni_parent: "I am the parent/guardian of an SFUSD alumni",
      share_skills:
        "There are specific skills I’m interested in sharing with students",
      other: "Other",
    },
  },
  interests: {
    question: "What types of volunteer opportunities are you interested in?",
    options: {
      cs_tutoring: "Computer Science tutoring/ support",
      writing_literacy: "Writing and literacy support",
      college_career: "College/ Career mentorship",
      classroom_support: "Classroom support",
      event: "Event Volunteering (field trips, festivals, etc.)",
      admin: "Help with administrative tasks",
      translation: "Language translation (Spanish, Mandarin, Tagalog, etc.)",
      flexible: "Flexible depending on what the school needs",
      other: "Other",
    },
  },
  grade: {
    question: "What grade levels are you interested in supporting?",
    options: {
      elementary: "Elementary (TK-5)",
      middle: "Middle (6-8)",
      high: "High (9-12)",
    },
  },
  student_contact: {
    question: "How closely do you want to work with students?",
    options: {
      direct_1to1: "Directly with students 1:1",
      classroom: "Directly with students in a classroom setting",
      behind_scenes:
        "Behind-the-scenes support for the school or education partner organization (admin tasks, fundraising, translation)",
    },
  },
  availability: {
    question: "When are you available to volunteer?",
    options: {
      weekday_morning_ip: "Mon-Fri 8am-3pm, in person",
      weekday_morning_remote: "Mon-Fri 8am-3pm, remote",
      weekday_afternoon_ip: "Mon-Fri 3-6pm, in person",
      weekday_afternoon_remote: "Mon-Fri 3-6pm, remote",
      weekday_evening: "Weekdays after 6pm",
      weekends_ip: "Weekends in person",
      flexible_schedule: "I’m flexible",
    },
  },
  frequency: {
    question: "How often would you like to help?",
    options: {
      weekly: "Once a week",
      monthly: "Once a month",
      ad_hoc: "Ad hoc opportunities",
      unsure: "Not sure yet",
    },
  },
  specific: {
    question:
      "Is there a specific school or neighborhood you are interested in?",
    options: {
      specific_school: "Specific school",
      specific_neighborhood: "Specific neighborhood",
      priority_school: "Volunteering at a Priority School.",
    },
  },
} as const;

export const PARTNERS = ["826", "MB", "EF", "GNL"] as const;

export type Survey = typeof SURVEY;
export type QuestionId = keyof Survey;
export type OptionId<Q extends QuestionId> = keyof Survey[Q]["options"];
export type Partner = (typeof PARTNERS)[number];

// The options a volunteer selected for each question (empty if none).
export type SurveyAnswers = {
  readonly [Q in QuestionId]: readonly OptionId<Q>[];
};

// Each partner's score; 0 if the partner's rules were not met.
export type Scores = Record<Partner, number>;
