"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { SF_EDUCATION_FUND, type MatchResult } from "./matchResults";

export default function ResultState({
  result = SF_EDUCATION_FUND,
}: {
  result?: MatchResult;
}) {
  return (
    <section className="relative z-0 flex w-full flex-col items-center overflow-hidden bg-white px-4 py-16 md:min-h-full md:items-center md:justify-center md:bg-[#E9FAFC] md:pb-0">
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
      <div className="relative z-10 w-full max-w-5xl rounded-3xl bg-white px-6 py-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.12)] md:px-14 md:py-12">
        {/* left-0 + -translate-x-1/2 centers the character on the card's
            left edge regardless of its own width; it bleeds down far enough
            to bridge the gap to the grass below. Desktop only. */}
        <div className="pointer-events-none absolute -bottom-16 left-0 z-20 hidden h-[212px] w-auto -translate-x-1/2 md:block">
          <Image
            src={result.characterSrc}
            alt=""
            aria-hidden="true"
            width={result.characterWidth}
            height={result.characterHeight}
            className="h-[212px] w-auto"
          />
        </div>

        <h1 className="mb-3 font-fredoka text-[32px] font-semibold text-brand-azure">
          You&apos;re Matched!
        </h1>

        <p className="mx-auto max-w-lg font-lato text-base text-brand-raisin">
          Based on your answers, we found an opportunity that fits your
          interests and availability.
        </p>

        <div className="mt-6 border-t border-gray-200 pt-6 text-left">
          <h2 className="font-fredoka text-xl font-semibold text-brand-azure">
            {result.orgName}
          </h2>
          <p className="mt-1 font-fredoka text-base font-bold text-brand-raisin">
            {result.roleTitle}
          </p>
          <p className="mt-0.5 font-lato text-xs text-gray-500">
            {result.tags.join(" • ")}
          </p>
          <p className="mt-3 font-lato text-base leading-relaxed text-brand-raisin">
            {result.description}
          </p>
        </div>

        <InfoSection heading="What Classroom Volunteers Do">
          {result.whatVolunteersDo}
        </InfoSection>

        <InfoSection heading="Schedule">{result.schedule}</InfoSection>

        <InfoSection heading="Getting Started">
          {result.gettingStarted}
        </InfoSection>

        <div className="mt-8 flex justify-center">
          <Link
            href={result.websiteUrl}
            className="inline-flex items-center justify-center rounded-lg bg-brand-azure px-6 py-3 font-lato text-base font-semibold text-white transition-opacity hover:opacity-90"
          >
            Visit {result.orgName} Website
          </Link>
        </div>
      </div>

      {/* Grass (desktop) — in normal flow right after the card, so it tracks
          the card's bottom edge at any size. self-stretch + -mx-4 reaches
          true screen edges (left-1/2 + -translate-x-1/2 doesn't work here:
          relative-position percentages offset from the element's own static
          position, not the viewport). The -mt shift closes most, but not
          all, of the transparent space above the SVG's flat ground line,
          leaving a gap while letting its bush shapes rise above the seam. */}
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
  );
}

function InfoSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-6 border-t border-gray-200 pt-6 text-left">
      {/* Indented on desktop to leave room for the character on the left. */}
      <div className="md:pl-20">
        <h3 className="mb-2 font-fredoka text-base font-bold text-brand-raisin">
          {heading}
        </h3>
        <div className="font-lato text-base leading-relaxed text-brand-raisin">
          {children}
        </div>
      </div>
    </div>
  );
}
