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
    <section className="flex w-full flex-col items-center bg-[#FDF8F1] px-5 py-[60px] min-[810px]:justify-center min-[810px]:px-10 min-[810px]:py-20 min-[810px]:min-h-dvh-with-fallback min-[1200px]:py-[120px] min-[1440px]:px-[72px]">
      <h2 className="text-center font-fredoka text-[32px] font-medium leading-[normal] tracking-[0.02em] text-brand-azure min-[810px]:text-[56px] min-[1200px]:text-[64px]">
        Our Process
      </h2>

      <ol className="mt-16 grid w-full max-w-[350px] grid-cols-1 gap-[72px] min-[810px]:mt-20 min-[810px]:max-w-[1296px] min-[810px]:grid-cols-3 min-[810px]:gap-12 min-[1200px]:mt-[87px]">
        {PROCESS_STEPS.map((step) => (
          <li
            key={step.number}
            className="relative flex flex-col items-center rounded-xl bg-white p-8 text-center min-[810px]:p-6 min-[1200px]:rounded-2xl min-[1200px]:px-8 min-[1200px]:pb-8 min-[1200px]:pt-8"
          >
            <span
              aria-hidden
              className="absolute -top-8 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-brand-azure font-fredoka text-[20px] font-semibold tracking-[0.4px] text-[#FFFFFC] min-[810px]:-top-10 min-[810px]:h-14 min-[810px]:w-14"
            >
              {step.number}
            </span>

            <img
              src={step.imageSrc}
              alt={step.imageAlt}
              width={step.imageWidth}
              height={step.imageHeight}
              loading="lazy"
              className="h-[140px] w-auto min-[810px]:h-[124px] min-[1200px]:h-[155px]"
            />

            <h3 className="mt-6 font-fredoka text-[20px] font-medium leading-[28px] text-brand-azure min-[810px]:mt-5 min-[1200px]:mt-6 min-[1200px]:text-[24px] min-[1200px]:leading-[normal]">
              <span className="sr-only">Step {step.number}: </span>
              {step.title}
            </h3>

            <p className="mt-2 text-[14px] leading-[normal] text-black min-[1200px]:text-[20px] min-[1200px]:leading-[24px]">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <Link
        href="/volunteer-your-way"
        className="mt-8 inline-flex h-[60px] items-center justify-center rounded-lg bg-brand-azure px-6 py-3 font-fredoka text-[22px] font-medium leading-[36px] tracking-[0.44px] text-white transition-opacity hover:opacity-90 min-[810px]:mt-10 min-[1200px]:mt-12"
      >
        Volunteer Your Way
      </Link>
    </section>
  );
}
