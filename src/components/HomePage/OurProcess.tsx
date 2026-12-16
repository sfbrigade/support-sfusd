/* eslint-disable @next/next/no-img-element -- static SVG art; next/image adds nothing for unoptimized SVGs */
import type { ReactNode } from "react";
import Link from "next/link";

type ProcessStep = {
  number: number;
  title: string;
  description: ReactNode;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
};

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: "Share Your Preferences",
    description: (
      <>
        Answer a few short questions so we understand the types of volunteer
        opportunities that interest you. <br />(<em>Takes 2 min.</em>)
      </>
    ),
    imageSrc: "/home-page/our-process-left.svg",
    imageWidth: 180,
    imageHeight: 141,
    imageAlt: "Volunteer filling out a survey",
  },
  {
    number: 2,
    title: "Get Recommendations",
    description:
      "We recommend organizations dedicated to supporting San Francisco public schools and students, who offer volunteer opportunities matching your specific interests and schedule.",
    imageSrc: "/home-page/our-process-middle.svg",
    imageWidth: 223,
    imageHeight: 140,
    imageAlt: "Volunteer searching for opportunities near a schoolhouse",
  },
  {
    number: 3,
    title: "Connect and Make an Impact",
    description: (
      <>
        We&apos;ll connect you with the partner organization you choose, and
        they&apos;ll provide more detail about their specific opportunities and
        get you started making a meaningful impact.{" "}
        <br className="min-[1200px]:hidden" />
        We will follow up with you to see if you have any questions, and we
        would love to hear how it&apos;s going.
      </>
    ),
    imageSrc: "/home-page/our-process-right.svg",
    imageWidth: 215,
    imageHeight: 159,
    imageAlt: "Volunteer waving next to a “You Make An Impact” chalkboard",
  },
];

// Figma: Home › "Our Process" (desktop 18332:3817, tablet 18332:5701, mobile 18332:7584).
// Breakpoints follow the rest of the home page: mobile ≤809, tablet 810–1199, desktop ≥1200.
export default function OurProcess() {
  return (
    <section className="flex w-full flex-col items-center bg-[#FDF8F1] px-5 pb-16 pt-[68px] min-[810px]:justify-center min-[810px]:px-10 min-[810px]:py-24 min-[810px]:min-h-dvh-with-fallback min-[1440px]:px-[72px]">
      <h2 className="text-center font-fredoka text-[32px] font-medium leading-[normal] text-brand-azure min-[810px]:text-[56px] min-[1200px]:text-[64px]">
        Our Process
      </h2>

      <ol className="mt-[67px] grid w-full max-w-[350px] grid-cols-1 gap-[73px] min-[810px]:mt-[78px] min-[810px]:max-w-[1296px] min-[810px]:grid-cols-3 min-[810px]:gap-12 min-[1200px]:mt-[87px]">
        {PROCESS_STEPS.map((step) => (
          <li
            key={step.number}
            className="relative flex flex-col items-center rounded-2xl bg-white px-8 pb-8 pt-7 text-center min-[810px]:px-4 min-[810px]:pb-4 min-[810px]:pt-6 min-[1200px]:px-8 min-[1200px]:pb-8 min-[1200px]:pt-[30px]"
          >
            <span
              aria-hidden
              className="absolute -top-8 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-brand-azure font-fredoka text-[20px] font-semibold text-white min-[810px]:-top-10 min-[810px]:h-14 min-[810px]:w-14 min-[810px]:text-[22px]"
            >
              {step.number}
            </span>

            <img
              src={step.imageSrc}
              alt={step.imageAlt}
              width={step.imageWidth}
              height={step.imageHeight}
              loading="lazy"
              className="h-[140px] w-auto min-[810px]:h-[130px] min-[1200px]:h-[156px]"
            />

            <h3 className="mt-[30px] font-fredoka text-[20px] font-medium leading-[normal] text-brand-azure min-[810px]:mt-[22px] min-[1200px]:mt-6 min-[1200px]:text-[24px]">
              <span className="sr-only">Step {step.number}: </span>
              {step.title}
            </h3>

            <p className="mt-1.5 text-[14px] leading-[17px] text-brand-raisin min-[810px]:leading-[18px] min-[1200px]:text-[20px] min-[1200px]:leading-[24px]">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <Link
        href="/volunteer-your-way"
        className="mt-8 inline-flex h-[60px] w-[254px] items-center justify-center rounded-lg bg-brand-azure font-fredoka text-[20px] font-medium text-white transition-opacity hover:opacity-90 min-[810px]:mt-10 min-[1200px]:mt-12 min-[1200px]:w-[252px]"
      >
        Volunteer Your Way
      </Link>
    </section>
  );
}
