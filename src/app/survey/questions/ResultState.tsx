"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuUsers, LuCalendar, LuFlag, LuChevronDown } from "react-icons/lu";
import { SF_EDUCATION_FUND, type MatchResult } from "./matchResults";

export default function ResultState({
  result = SF_EDUCATION_FUND,
}: {
  result?: MatchResult;
}) {
  // Mobile-only: the card is long, so the 3 info sections collapse behind a
  // "Read more" toggle, leaving just the description and the CTA visible.
  const [expanded, setExpanded] = useState(false);

  // Mission Bit's character is centered on mobile instead of offset left, per design.
  const isMissionBit = result.characterSrc.includes("character-mission");
  // Both characters' own art has a sliver of empty space below their feet,
  // leaving a visible gap above the grass line — nudge them down to close it.
  const isGoodNeighborLab = result.characterSrc.includes("character-gnl");
  // SF Education Fund's character sits further right, per design.
  const isSFEducationFund = result.characterSrc.includes("character-sfedfund");

  return (
    <section className="relative z-0 flex w-full flex-col items-center overflow-hidden bg-[#E9FAFC] px-4 pb-0 pt-16 md:min-h-full md:items-center md:justify-center">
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
          <h2 className="font-fredoka text-[22px] font-semibold text-brand-azure">
            {result.orgName}
          </h2>
          <p className="mt-1 font-lato text-[15px] font-bold text-brand-raisin">
            {result.roleTitle}
          </p>
          <p className="mt-0.5 font-lato text-xs text-gray-500">
            {result.tags.join(" • ")}
          </p>
          <p className="mt-3 font-lato text-base leading-relaxed text-brand-raisin">
            {result.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mx-auto mt-6 flex items-center gap-1 font-lato text-base font-semibold text-brand-azure md:hidden"
        >
          {expanded ? "Read Less" : "Read More"}
          <LuChevronDown
            className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>

        <div className={`${expanded ? "block" : "hidden"} md:block`}>
          <InfoSection
            heading="What Classroom Volunteers Do"
            icon={<LuUsers className="h-5 w-5" />}
          >
            {result.whatVolunteersDo}
          </InfoSection>

          <InfoSection
            heading="Schedule"
            icon={<LuCalendar className="h-5 w-5" />}
          >
            {result.schedule}
          </InfoSection>

          <InfoSection
            heading="Getting Started"
            icon={<LuFlag className="h-5 w-5" />}
          >
            {result.gettingStarted}
          </InfoSection>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href={result.websiteUrl}
            className="inline-flex items-center justify-center rounded-lg bg-brand-azure px-6 py-3 font-lato text-base font-semibold text-white transition-opacity hover:opacity-90"
          >
            Visit {result.orgName} Website
          </Link>
        </div>
      </div>

      {/* Grass + character (mobile) — bottom-[22.1%] lines the character's
          feet up with the SVG's flat ground line. z-20 beats the card's
          explicit z-10, which would otherwise win over z-index:auto. */}
      <div className="relative z-20 -mx-4 mt-16 self-stretch md:hidden">
        <Image
          src="/survey-page/grass-mobile.svg"
          alt=""
          aria-hidden="true"
          width={393}
          height={95}
          className="h-auto w-full"
        />
        <div
          className={`pointer-events-none absolute bottom-[22.1%] h-40 w-auto ${
            isMissionBit
              ? "left-1/2 -translate-x-1/2 translate-y-[3px]"
              : isGoodNeighborLab
                ? "left-10 translate-y-2"
                : isSFEducationFund
                  ? "left-[calc(2.5rem+10%)]"
                  : "left-10"
          }`}
        >
          <Image
            src={result.characterSrc}
            alt=""
            aria-hidden="true"
            width={result.characterWidth}
            height={result.characterHeight}
            className="h-40 w-auto"
          />
        </div>
      </div>

      {/* Grass (desktop) — self-stretch + -mx-4 reaches true screen edges
          (left-1/2 + -translate-x-1/2 doesn't work on a flex item). The -mt
          shift closes most of the transparent space above the SVG's flat
          ground line, leaving a gap while its bush shapes rise above it. */}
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
  icon,
  children,
}: {
  heading: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mt-6 border-t border-gray-200 pt-6 text-left">
      {/* Indented on desktop to leave room for the character on the left. */}
      <div className="md:pl-20">
        <h3 className="mb-2 flex items-center gap-2 font-lato text-base font-bold text-brand-raisin">
          <span className="text-brand-azure">{icon}</span>
          {heading}
        </h3>
        <div className="font-lato text-base leading-relaxed text-brand-raisin">
          {children}
        </div>
      </div>
    </div>
  );
}
