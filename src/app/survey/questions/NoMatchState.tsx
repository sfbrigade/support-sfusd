"use client";

import Image from "next/image";
import Link from "next/link";

export default function NoMatchState() {
  return (
    <>
      {/* Navbar is global (RootLayout); scoped override removed on unmount. */}
      <style>{`nav { display: none; }`}</style>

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

        {/* order-* reorders heading/character for mobile vs desktop; the
            mobile/desktop paragraph pairs below merge vs. split the text,
            since one string can't be both. */}
        <div className="relative z-10 flex w-full max-w-5xl flex-col items-center rounded-3xl bg-white px-6 py-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.12)] md:px-14 md:py-12">
          <Image
            src="/survey-page/no-matches-character.svg"
            alt=""
            aria-hidden="true"
            width={215}
            height={154}
            className="order-2 mt-6 h-auto w-[180px] md:order-1 md:mt-0"
          />

          <h1 className="order-1 font-fredoka text-[20px] font-medium tracking-[0.02em] text-brand-azure md:order-2 md:mb-3 md:mt-6 md:text-[40px]">
            No Current Match Yet
          </h1>

          <p className="order-3 mt-4 max-w-lg font-lato text-sm font-normal text-brand-raisin md:hidden">
            We don&apos;t currently have a volunteer opportunity that matches
            your preferences. You can still explore other ways to support SF
            public schools.
          </p>

          <p className="order-3 hidden max-w-lg font-fredoka text-[20px] font-medium text-brand-raisin md:block">
            We don&apos;t currently have a volunteer opportunity that matches
            your preferences.
          </p>

          <p className="order-3 mt-4 hidden max-w-lg font-fredoka text-[20px] font-normal text-brand-raisin md:block">
            You can still explore other ways to support SF public schools.
          </p>

          <div className="order-4 mt-8 flex justify-center">
            <Link
              href="/map"
              className="inline-flex items-center justify-center rounded-lg bg-brand-azure px-6 py-3 font-lato text-base font-semibold text-white transition-opacity hover:opacity-90"
            >
              Explore Schools
            </Link>
          </div>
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
    </>
  );
}
