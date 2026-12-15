"use client";

import { useState } from "react";
import Image from "next/image";
import ContactUs from "@/components/ContactUs";

export default function ErrorState() {
  const [showContactForm, setShowContactForm] = useState(false);
  const handleOpen = () => setShowContactForm(true);
  const handleClose = () => setShowContactForm(false);

  return (
    <>
      {/* Unlike NoMatchState, navbar stays visible on desktop; hidden on mobile only. */}
      <style>{`@media (max-width: 767px) { nav { display: none; } }`}</style>

      <section className="relative z-0 flex w-full flex-col items-center justify-end overflow-hidden bg-black/10 px-4 pb-0 pt-16 min-h-dvh-with-fallback md:min-h-full md:bg-[#E9FAFC]">
        {/* Clouds (desktop) */}
        <Image
          src="/survey-page/loading-clouds-desktop.svg"
          alt=""
          aria-hidden="true"
          width={1203}
          height={262}
          className="pointer-events-none absolute inset-x-0 top-12 z-0 hidden h-auto w-full md:block"
        />

        {/* Card */}
        <div className="relative z-10 flex w-full max-w-5xl flex-col items-center rounded-3xl bg-white px-6 py-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.12)] md:px-14 md:py-12">
          <Image
            src="/survey-page/something-went-wrong.svg"
            alt=""
            aria-hidden="true"
            width={154}
            height={154}
            className="h-24 w-24 md:h-36 md:w-36"
          />

          <h1 className="mb-3 mt-6 font-fredoka text-[20px] font-medium tracking-[0.02em] text-brand-azure md:text-[40px]">
            Something Went Wrong
          </h1>

          <p className="mt-4 max-w-lg font-lato text-base font-normal text-brand-raisin md:hidden">
            We couldn&apos;t submit your responses right now. Your answers are
            not saved. Please try again.
          </p>

          <p className="hidden max-w-lg font-fredoka text-[20px] font-medium text-brand-raisin md:block">
            We couldn&apos;t submit your responses right now.
          </p>

          <p className="mt-4 hidden max-w-lg font-fredoka text-[20px] font-normal text-brand-raisin md:block">
            Your answers are not saved. Please try again.
          </p>

          {/* Desktop only — matches the mobile mockup's extra sad mascot. */}
          <Image
            src="/survey-page/something-went-wrong-mob.svg"
            alt=""
            aria-hidden="true"
            width={149}
            height={130}
            className="mt-6 h-[110px] w-auto md:hidden"
          />

          {/* No submit/retry flow exists yet; wired up with the step machine. */}
          <button
            type="button"
            className="mt-8 w-full max-w-xs rounded-lg bg-brand-azure px-6 py-3 font-lato text-base font-semibold text-white transition-opacity hover:opacity-90"
          >
            Try Again
          </button>

          <button
            type="button"
            onClick={handleOpen}
            className="mt-3 w-full max-w-xs rounded-lg border border-brand-azure px-6 py-3 text-center font-lato text-base font-semibold text-brand-azure transition-opacity hover:opacity-90 md:mt-6 md:w-auto md:max-w-none md:border-0 md:p-0 md:text-gray-500 md:underline md:underline-offset-2"
          >
            Contact Us
          </button>
        </div>

        {/* Grass (mobile) */}
        <div className="pointer-events-none relative -mx-4 mt-10 self-stretch md:hidden">
          <Image
            src="/survey-page/grass-mobile.svg"
            alt=""
            aria-hidden="true"
            width={393}
            height={95}
            className="h-auto w-full"
          />
        </div>

        {/* Grass (desktop) — see ResultState for the full-bleed + flat-line notes. */}
        <div className="pointer-events-none relative -z-10 -mx-4 hidden self-stretch md:block">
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

      {/* Outside the card's text-center ancestor — fixed positioning doesn't stop text-align from inheriting. */}
      {showContactForm && <ContactUs handleClose={handleClose} />}
    </>
  );
}
