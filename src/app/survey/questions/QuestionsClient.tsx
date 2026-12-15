"use client";

// import ErrorState from "./ErrorState";
// export default function QuestionsClient() {
//   // TODO: question steps + loading state will be added here as a step state machine.
//   return <ErrorState />;
// }

// UNCOMMENT TO SEE RESULT SCREEN

// import ResultState from "./ResultState";
// import { SF_EDUCATION_FUND } from "./matchResults";
// export default function QuestionsClient() {
//   return <ResultState result={SF_EDUCATION_FUND} />;
// }

// UNCOMMENT TO SEE NO MATCH SCREEN

// import NoMatchState from "./NoMatchState";
// export default function QuestionsClient() {
//   return <NoMatchState />;
// }

// UNCOMMENT TO SEE LEAVE SURVEY SCREEN

import LeaveSurveyModal from "./LeaveSurveyModal";
export default function QuestionsClient() {
  return (
    <LeaveSurveyModal
      onContinue={() => console.log("continue")}
      onLeave={() => console.log("leave")}
    />
  );
}
