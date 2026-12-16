"use client";

import Image from "next/image";

type LeaveSurveyModalProps = {
  onContinue: () => void;
  onLeave: () => void;
};

/**
 * Confirmation shown when a user hits the X on a question mid-survey.
 * Desktop: a small dialog over a dimmed backdrop (like ContactUs).
 * Mobile: a full-screen takeover matching the other end-of-survey screens.
 */
export default function LeaveSurveyModal(props: LeaveSurveyModalProps) {
  return (
    <>
      {/* Neither mockup shows a navbar; this is a scoped override, removed on unmount. */}
      <style>{`nav { display: none; }`}</style>
      <MobileLeaveSurvey {...props} />
      <DesktopLeaveSurvey {...props} />
    </>
  );
}

function DesktopLeaveSurvey({ onContinue, onLeave }: LeaveSurveyModalProps) {
  return (
    <div className="fixed inset-0 z-50 hidden items-center justify-center bg-black/10 md:flex">
      <div className="w-full max-w-xs rounded-3xl bg-white px-6 py-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
        <Image
          src="/survey-page/leave-survey-desktop.svg"
          alt=""
          aria-hidden="true"
          width={212}
          height={152}
          className="mx-auto h-auto w-36"
        />

        <h2 className="mt-4 font-fredoka text-lg font-bold text-brand-raisin">
          Leave survey?
        </h2>

        <p className="mt-2 font-lato text-sm text-brand-raisin">
          Your responses won&apos;t be submitted if you leave now.
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="mt-4 w-full rounded-lg bg-brand-azure px-6 py-2.5 font-lato text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Continue Survey
        </button>

        <button
          type="button"
          onClick={onLeave}
          className="mt-2 w-full rounded-lg border border-brand-azure px-6 py-2.5 font-lato text-sm font-semibold text-brand-azure transition-opacity hover:opacity-90"
        >
          Leave Survey
        </button>
      </div>
    </div>
  );
}

function MobileLeaveSurvey({ onContinue, onLeave }: LeaveSurveyModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex w-full flex-col items-center justify-end overflow-hidden bg-black/10 px-4 pb-0 pt-16 min-h-dvh-with-fallback md:hidden">
      <div className="relative z-10 w-full max-w-5xl rounded-3xl bg-white px-6 py-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
        <Image
          src="/survey-page/leave-survey-mob.svg"
          alt=""
          aria-hidden="true"
          width={153}
          height={110}
          className="mx-auto h-auto w-[130px]"
        />

        <h2 className="mt-4 font-fredoka text-xl font-medium text-brand-azure">
          Leave survey?
        </h2>

        <p className="mt-2 font-lato text-base text-brand-raisin">
          Your responses won&apos;t be submitted if you leave now.
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="mt-6 w-full rounded-lg bg-brand-azure px-6 py-3 font-lato text-base font-semibold text-white transition-opacity hover:opacity-90"
        >
          Continue Survey
        </button>

        <button
          type="button"
          onClick={onLeave}
          className="mt-3 w-full rounded-lg border border-brand-azure px-6 py-3 font-lato text-base font-semibold text-brand-azure transition-opacity hover:opacity-90"
        >
          Leave Survey
        </button>
      </div>

      {/* Grass — same full-bleed technique as NoMatchState/ErrorState. */}
      <div className="pointer-events-none relative -mx-4 mt-10 self-stretch">
        <Image
          src="/survey-page/grass-mobile.svg"
          alt=""
          aria-hidden="true"
          width={393}
          height={95}
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
