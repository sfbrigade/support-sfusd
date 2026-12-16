"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  SURVEY,
  type QuestionId,
  type SurveyAnswers,
} from "@/lib/recommender/survey";
import { Recommender } from "@/lib/recommender/rec_model";
import SurveyStepShell from "./steps/SurveyStepShell";
import CheckboxStep from "./steps/CheckboxStep";
import SpecificStep, { type SchoolOption } from "./steps/SpecificStep";
import ContactStep from "./steps/ContactStep";
import LeaveSurveyModal from "./LeaveSurveyModal";
import LoadingState from "./LoadingState";
import ResultState from "./ResultState";
import NoMatchState from "./NoMatchState";
import ErrorState from "./ErrorState";
import { PARTNER_MATCH_RESULTS } from "./partnerResults";
import type { MatchResult } from "./matchResults";

const QUESTION_ORDER: QuestionId[] = [
  "motivation",
  "interests",
  "grade",
  "student_contact",
  "availability",
  "frequency",
  "specific",
];
const TOTAL_STEPS = QUESTION_ORDER.length + 1;

const EMPTY_ANSWERS: SurveyAnswers = {
  motivation: [],
  interests: [],
  grade: [],
  student_contact: [],
  availability: [],
  frequency: [],
  specific: [],
};

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

type Phase = "questions" | "loading" | "result" | "no-match" | "error";

export default function QuestionsClient({
  schools,
}: {
  schools: SchoolOption[];
}) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<SurveyAnswers>(EMPTY_ANSWERS);
  const [otherText, setOtherText] = useState({ motivation: "", interests: "" });
  const [schoolStub, setSchoolStub] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [phase, setPhase] = useState<Phase>("questions");
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null);

  const updateAnswer = (questionId: QuestionId, next: string[]) => {
    setAnswers((prev) => ({ ...prev, [questionId]: next }));
  };

  const handleSubmit = () => {
    setPhase("loading");
    window.setTimeout(() => {
      try {
        const partner = new Recommender().recommend(answers);
        if (partner) {
          setMatchResult(PARTNER_MATCH_RESULTS[partner]);
          setPhase("result");
        } else {
          setPhase("no-match");
        }
      } catch {
        setPhase("error");
      }
    }, 1200);
  };

  const handleBack = () => {
    if (step === 1) {
      router.push("/survey");
      return;
    }
    setStep((s) => s - 1);
  };

  const handleContinue = () => {
    if (step === TOTAL_STEPS) {
      handleSubmit();
      return;
    }
    setStep((s) => s + 1);
  };

  if (phase === "loading") return <LoadingState />;
  if (phase === "result" && matchResult)
    return <ResultState result={matchResult} />;
  if (phase === "no-match") return <NoMatchState />;
  if (phase === "error") return <ErrorState onRetry={handleSubmit} />;

  const continueDisabled =
    step === TOTAL_STEPS
      ? !contactName.trim() || !isValidEmail(contactEmail)
      : answers[QUESTION_ORDER[step - 1]].length === 0;

  return (
    <>
      <SurveyStepShell
        step={step}
        totalSteps={TOTAL_STEPS}
        onBack={handleBack}
        onContinue={handleContinue}
        onClose={() => setShowLeaveModal(true)}
        continueDisabled={continueDisabled}
        continueLabel={step === TOTAL_STEPS ? "Get my results!" : "Continue"}
      >
        {step === 1 && (
          <CheckboxStep
            title={SURVEY.motivation.question}
            options={SURVEY.motivation.options}
            selected={answers.motivation}
            onChange={(next) => updateAnswer("motivation", next)}
            otherText={otherText.motivation}
            onOtherTextChange={(text) =>
              setOtherText((p) => ({ ...p, motivation: text }))
            }
          />
        )}
        {step === 2 && (
          <CheckboxStep
            title={SURVEY.interests.question}
            options={SURVEY.interests.options}
            selected={answers.interests}
            onChange={(next) => updateAnswer("interests", next)}
            otherText={otherText.interests}
            onOtherTextChange={(text) =>
              setOtherText((p) => ({ ...p, interests: text }))
            }
          />
        )}
        {step === 3 && (
          <CheckboxStep
            title={SURVEY.grade.question}
            options={SURVEY.grade.options}
            selected={answers.grade}
            onChange={(next) => updateAnswer("grade", next)}
          />
        )}
        {step === 4 && (
          <CheckboxStep
            title={SURVEY.student_contact.question}
            options={SURVEY.student_contact.options}
            selected={answers.student_contact}
            onChange={(next) => updateAnswer("student_contact", next)}
            note={
              <p className="mt-2 font-lato text-sm text-brand-raisin">
                <span className="font-bold text-red-600">Note:</span> working
                directly with students may require additional screening
                (fingerprinting and a background check)
              </p>
            }
          />
        )}
        {step === 5 && (
          <CheckboxStep
            title={SURVEY.availability.question}
            options={SURVEY.availability.options}
            selected={answers.availability}
            onChange={(next) => updateAnswer("availability", next)}
          />
        )}
        {step === 6 && (
          <CheckboxStep
            title={SURVEY.frequency.question}
            options={SURVEY.frequency.options}
            selected={answers.frequency}
            onChange={(next) => updateAnswer("frequency", next)}
          />
        )}
        {step === 7 && (
          <SpecificStep
            schools={schools}
            selected={answers.specific}
            onChange={(next) => updateAnswer("specific", next)}
            schoolStub={schoolStub}
            onSchoolStubChange={setSchoolStub}
            neighborhood={neighborhood}
            onNeighborhoodChange={setNeighborhood}
          />
        )}
        {step === 8 && (
          <ContactStep
            name={contactName}
            onNameChange={setContactName}
            email={contactEmail}
            onEmailChange={setContactEmail}
          />
        )}
      </SurveyStepShell>

      {showLeaveModal && (
        <LeaveSurveyModal
          onContinue={() => setShowLeaveModal(false)}
          onLeave={() => router.push("/survey")}
        />
      )}
    </>
  );
}
