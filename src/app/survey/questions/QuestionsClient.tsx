"use client";

import ResultState from "./ResultState";
import { VALENCIA_826 } from "./matchResults";
export default function QuestionsClient() {
  // TODO: question steps + loading state will be added here as a step state machine.
  return <ResultState result={VALENCIA_826} />;
}
