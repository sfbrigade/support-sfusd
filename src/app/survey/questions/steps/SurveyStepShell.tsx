"use client";

import Image from "next/image";
import type { ReactNode } from "react";

type SurveyStepShellProps = {
  step: number;
  totalSteps?: number;
  onBack: () => void;
  onContinue: () => void;
  onClose: () => void;
  continueDisabled: boolean;
  continueLabel?: string;
  children: ReactNode;
};

export default function SurveyStepShell({
  step,
  totalSteps = 8,
  onBack,
  onContinue,
  onClose,
  continueDisabled,
  continueLabel = "Continue",
  children,
}: SurveyStepShellProps) {
  const progressPercent = (step / totalSteps) * 100;

  const progressBar = (
    <div className="mb-8">
      <p className="mb-2 text-center font-lato text-xs font-semibold text-brand-raisin">
        Step {step} of {totalSteps}
      </p>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-brand-azure transition-all"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );

  const continueButton = (
    <button
      type="button"
      onClick={onContinue}
      disabled={continueDisabled}
      className={`rounded-lg px-6 py-3 font-lato text-base font-semibold text-white transition-opacity ${
        continueDisabled
          ? "cursor-not-allowed bg-gray-400"
          : "bg-brand-azure hover:opacity-90"
      }`}
    >
      {continueLabel}
    </button>
  );

  return (
    <>
      {/* Replaced by the bespoke header below, on mobile only. */}
      <style>{`@media (max-width: 767px) { nav { display: none; } }`}</style>

      <section className="relative z-0 flex w-full flex-col items-center overflow-hidden bg-[#E9FAFC] min-h-dvh-with-fallback md:min-h-full md:justify-center md:px-4 md:pb-0 md:pt-16">
        {/* paddingTop keeps this clear of the fixed BETA banner. */}
        <div
          className="relative z-10 flex w-full items-center justify-between bg-white px-4 py-3 md:hidden"
          style={{
            paddingTop: "calc(var(--navbar-top-offset, 0px) + 0.75rem)",
          }}
        >
          <div className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
            />
            <p className="font-fredoka text-lg font-semibold text-brand-raisin">
              Support SFUSD
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close survey"
            className="font-lato text-2xl leading-none text-brand-raisin"
          >
            ×
          </button>
        </div>

        {/* Clouds (desktop) */}
        <Image
          src="/survey-page/loading-clouds-desktop.svg"
          alt=""
          aria-hidden="true"
          width={1203}
          height={262}
          className="pointer-events-none absolute inset-x-0 top-12 z-0 hidden h-auto w-full md:block"
        />

        {/* Mobile content — directly on the page background; each option carries its own white background. */}
        <div className="relative z-10 w-full flex-1 px-4 pb-8 pt-6 md:hidden">
          {progressBar}
          {children}

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-1 font-lato text-base font-semibold text-brand-raisin"
            >
              <span aria-hidden="true">‹</span> Back
            </button>
            {continueButton}
          </div>
        </div>

        {/* Desktop card */}
        <div className="relative z-10 hidden w-full max-w-2xl rounded-3xl bg-white px-8 py-10 shadow-[0_20px_50px_rgba(0,0,0,0.12)] md:block">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close survey"
            className="absolute right-6 top-6 font-lato text-2xl leading-none text-brand-raisin transition-opacity hover:opacity-70"
          >
            ×
          </button>

          {progressBar}
          {children}

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              className="rounded-lg border border-gray-300 px-6 py-3 font-lato text-base font-semibold text-brand-raisin transition-opacity hover:opacity-80"
            >
              Back
            </button>
            {continueButton}
          </div>
        </div>

        {/* Grass (mobile) */}
        <div className="pointer-events-none relative z-0 mt-auto w-full md:hidden">
          <Image
            src="/survey-page/grass-mobile.svg"
            alt=""
            aria-hidden="true"
            width={393}
            height={95}
            className="h-auto w-full"
          />
        </div>

        {/* Grass (desktop) — self-stretch + -mx-4 reaches screen edges; -mt trims the SVG's empty space above its flat ground line. */}
        <div className="pointer-events-none relative -z-10 -mx-4 mt-10 hidden self-stretch md:block">
          <Image
            src="/survey-page/grass-bottom.svg"
            alt=""
            aria-hidden="true"
            width={1440}
            height={234}
            className="-mt-[9.6805vw] h-auto w-full"
          />
        </div>
      </section>
    </>
  );
}
