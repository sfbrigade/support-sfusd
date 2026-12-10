import type { ReactNode } from "react";
import Link from "next/link";

export type MatchResult = {
  orgName: string;
  roleTitle: string;
  tags: string[];
  description: string;
  whatVolunteersDo: ReactNode;
  schedule: ReactNode;
  gettingStarted: ReactNode;
  websiteUrl: string;
  /** Standalone mascot art (no grass baked in) — see ResultState for layout. */
  characterSrc: string;
  characterWidth: number;
  characterHeight: number;
};

const linkClass = "font-semibold text-brand-azure underline";

export const SF_EDUCATION_FUND: MatchResult = {
  orgName: "SF Education Fund",
  roleTitle: "AI/ Computer Science Mentor",
  tags: ["Remote-Friendly", "Weekdays", "Middle & High School"],
  description:
    "The San Francisco Education Fund is a local nonprofit that partners with the San Francisco school district to place volunteers in classrooms in priority schools. The Ed Fund also provides other services to the district, such as educator grants and paid positions such as literacy tutors in priority schools.",
  whatVolunteersDo: (
    <ul className="list-disc space-y-1 pl-5">
      <li>
        <span className="font-semibold">Classroom support:</span> provide
        academic support to students
      </li>
      <li>
        <span className="font-semibold">Mindfulness volunteer:</span> lead
        mindfulness sessions for social-emotional learning in the classroom
      </li>
      <li>
        <span className="font-semibold">Mentorship volunteer:</span> one-on-one
        student/mentor pairings to help the student build school and life skills
      </li>
    </ul>
  ),
  schedule: "Once a week during the school day, usually 9am-3pm",
  gettingStarted: (
    <>
      <Link href="#" className={linkClass}>
        Sign up here
      </Link>
      . The next step will be to take the SF Ed Fund&apos;s quick training and
      then you&apos;ll be placed in a school!
    </>
  ),
  websiteUrl: "https://sfedfund.org/",
  characterSrc: "/survey-page/character-sfedfund.svg",
  characterWidth: 197,
  characterHeight: 288,
};

export const VALENCIA_826: MatchResult = {
  orgName: "826 Valencia",
  roleTitle: "Writing Tutor",
  tags: ["Remote-Friendly", "Weekdays", "Middle & High School"],
  description:
    "826 Valencia is a nonprofit dedicated to supporting under-resourced students ages 6–18 with their creative and expository writing skills and helping teachers inspire their students to write.",
  whatVolunteersDo: (
    <p>
      Volunteer tutors work directly with students to support writing and
      literacy development. This may include helping students brainstorm ideas,
      revise drafts, build reading comprehension skills, complete homework, or
      develop projects like stories, essays, or podcasts. Volunteers do not need
      to be writing experts! Being encouraging, present, and supportive goes a
      long way.
    </p>
  ),
  schedule:
    "You can sign up for drop-in and recurring opportunities in-person, both during and after school, at a variety of locations in San Francisco, as well as on Sundays at their Mission Center location.",
  gettingStarted: (
    <>
      All volunteers must attend an orientation before signing up for shifts on
      their{" "}
      <Link href="#" className={linkClass}>
        Volunteer Calendar.
      </Link>{" "}
      Apply and{" "}
      <Link href="#" className={linkClass}>
        sign up here
      </Link>
      .
    </>
  ),
  websiteUrl: "https://www.826valencia.org/",
  characterSrc: "/survey-page/character-valencia.svg",
  characterWidth: 253,
  characterHeight: 324,
};

export const MISSION_BIT: MatchResult = {
  orgName: "Mission Bit",
  roleTitle: "AI/ Computer Science Mentor",
  tags: ["Remote-Friendly", "Weekdays", "Middle & High School"],
  description:
    "Mission Bit is a nonprofit that equips youth and young adults, ages 14-26, with hands-on computer science and AI education that builds confidence, technical skills, and pathways to meaningful careers in technology. They rely on the support of passionate individuals like you who want to help bring computer science education to under-resourced high schools.",
  whatVolunteersDo: (
    <>
      <p className="mb-3">
        Whether you have experience in computer science or are just looking to
        make a difference in the lives of students, there is a volunteer role
        for you on their team. Roles include
      </p>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          Classroom Volunteers: Support Mission Bit Instructors and engage with
          students in the classroom or virtually
        </li>
        <li>
          One-Time Events Volunteer: Support the Mission Bit staff with
          events/activities throughout the year
        </li>
        <li>
          Project volunteer: Support Mission Bit staff, instructors or students
          on one-off projects throughout the year (i.e. writing workshops,
          leading a group of students, creating curriculum, etc)
        </li>
        <li>
          Volunteers with these skills are particularly in-demand: Coding (HTML,
          CSS, and C#), Game Design (Unity and VR), Web Design, and Graphic
          Design.
        </li>
      </ul>
    </>
  ),
  schedule:
    "Most volunteer opportunities occur after school, in-person, or remotely, at a variety of locations around San Francisco.",
  gettingStarted: (
    <>
      All volunteers attend a 30-minute virtual orientation. Apply and{" "}
      <Link href="#" className={linkClass}>
        sign up here
      </Link>
      .
    </>
  ),
  websiteUrl: "https://missionbit.org/",
  characterSrc: "/survey-page/character-mission.svg",
  characterWidth: 307,
  characterHeight: 405,
};

export const GOOD_NEIGHBOR_LAB: MatchResult = {
  orgName: "Good Neighbor Lab",
  roleTitle: "Community Liaison",
  tags: ["Remote-Friendly", "Weekdays", "Middle & High School"],
  description:
    "Good Neighbor Lab is a nonprofit that helps San Franciscans become more connected to our neighbors, more informed about our communities, and more engaged in shaping our city.",
  whatVolunteersDo: (
    <p>
      Volunteers connect directly, over email and in person, with front office
      and school administration teams, as well as PTAs across San Francisco, to
      learn what the volunteer needs are at San Francisco public schools, and
      shares this information with neighborhood associations.
    </p>
  ),
  schedule: "Flexible",
  gettingStarted: (
    <>
      Sign up for one of the{" "}
      <Link href="#" className={linkClass}>
        Friday 10am orientation meetings
      </Link>
      .
    </>
  ),
  websiteUrl: "https://www.goodneighborlab.org/",
  characterSrc: "/survey-page/character-gnl.svg",
  characterWidth: 286,
  characterHeight: 279,
};

export const MATCH_RESULTS = {
  sfEducationFund: SF_EDUCATION_FUND,
  "826_VALENCIA": VALENCIA_826,
  missionBit: MISSION_BIT,
  goodNeighborLab: GOOD_NEIGHBOR_LAB,
};
