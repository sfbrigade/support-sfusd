"use client";

/* eslint-disable @next/next/no-img-element -- static SVG art; next/image adds nothing for unoptimized SVGs */
import Link from "next/link";
import { useEffect, useState } from "react";

type Opportunity = {
  id: string;
  provider: string;
  title: string;
  description: string;
  date: string;
  schoolName: string;
  location: string;
  /** Placeholder color shown where the opportunity's photo will go. */
  accent: string;
};

const OPPORTUNITIES: Opportunity[] = [
  {
    id: "back-to-school-setup-day",
    provider: "SF Ed Fund",
    title: "Back to School Setup Day",
    description: "Help set up teacher’s classrooms!",
    date: "Fri, Aug 14, 2026 · 9AM-4PM",
    schoolName: "School Name",
    location: "City-wide",
    accent: "#D1E1FF",
  },
  {
    id: "coding-project-volunteer",
    provider: "Mission Bit",
    title: "Coding project volunteer",
    description: "Help students with summer coding projects!",
    date: "Jun 23-Jul 30, 2026 · 4-6PM",
    schoolName: "School Name",
    location: "329 Bryant St. SF",
    accent: "#FED38E",
  },
  {
    id: "cantonese-translation-support",
    provider: "Good Neighbor Lab",
    title: "Cantonese translation support",
    description: "Translate elementary school communication into Cantonese",
    date: "Year-round",
    schoolName: "School Name",
    location: "Remote",
    accent: "#BCFFCF",
  },
  {
    id: "reading-buddies-program",
    provider: "Bay Area Book Bank",
    title: "Reading Buddies Program",
    description: "Read one-on-one with 2nd graders during lunch.",
    date: "Tue & Thu, Sept-May · 12-1PM",
    schoolName: "School Name",
    location: "Various Elementary Schools",
    accent: "#D1E1FF",
  },
  {
    id: "career-day-speaker",
    provider: "SF Chamber of Commerce",
    title: "Career Day Speaker",
    description: "Share your career journey with middle schoolers.",
    date: "Fri, Oct 9, 2026 · 10AM-12PM",
    schoolName: "School Name",
    location: "Various Middle Schools",
    accent: "#FED38E",
  },
  {
    id: "garden-club-helper",
    provider: "Green Schoolyards SF",
    title: "Garden Club Helper",
    description: "Help students plant and tend the campus garden.",
    date: "Saturdays, Sept-Jun · 9-11AM",
    schoolName: "School Name",
    location: "City-wide",
    accent: "#BCFFCF",
  },
];

function CalendarIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0 min-[1920px]:h-[calc(20px*var(--ls))] min-[1920px]:w-[calc(20px*var(--ls))]"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0 min-[1920px]:h-[calc(20px*var(--ls))] min-[1920px]:w-[calc(20px*var(--ls))]"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ArrowIcon({
  direction = "right",
  className = "",
}: {
  direction?: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${direction === "left" ? "rotate-180" : ""} ${className}`}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  return (
    <article className="flex h-full min-h-[361px] w-full flex-col overflow-hidden rounded-2xl bg-[#FFFFFC] text-left shadow-[0_1px_2px_rgba(12,12,13,0.05)] min-[810px]:min-h-[420px] min-[810px]:max-[1199px]:rounded-lg min-[810px]:max-[1199px]:shadow-[0_1px_4px_rgba(12,12,13,0.05)] min-[1200px]:shadow-[0_1px_2px_rgba(12,12,13,0.1),0_1px_2px_rgba(12,12,13,0.05)] min-[1920px]:min-h-[calc(420px*var(--ls))]">
      <div
        aria-hidden
        className="h-[140px] w-full shrink-0 min-[1920px]:h-[calc(140px*var(--ls))]"
        style={{ backgroundColor: opportunity.accent }}
      />

      <div className="flex flex-1 flex-col p-3 min-[810px]:p-4 min-[1920px]:p-[calc(16px*var(--ls))]">
        <p className="text-[10px] italic leading-[normal] tracking-[0.02em] text-brand-raisin min-[810px]:text-[12px] min-[1920px]:text-[13px] min-[2560px]:text-[14px]">
          {opportunity.provider}
        </p>

        <h3 className="mt-3 font-fredoka text-[14px] font-medium leading-[normal] tracking-[0.02em] text-black min-[810px]:text-[16px] min-[1200px]:mt-4 min-[1200px]:text-[20px] min-[1920px]:text-[22px] min-[2560px]:text-[24px]">
          {opportunity.title}
        </h3>

        <p className="mt-1 font-fredoka text-[12px] leading-[normal] tracking-[0.02em] text-[#5A5A5A] min-[810px]:text-[14px] min-[1200px]:text-[16px] min-[1920px]:text-[18px] min-[2560px]:text-[20px]">
          {opportunity.description}
        </p>

        <div className="mt-3 flex flex-col gap-2 font-fredoka text-[12px] leading-[normal] tracking-[0.02em] text-[#5A5A5A] min-[810px]:text-[14px] min-[1200px]:text-[16px] min-[1920px]:text-[18px] min-[2560px]:text-[20px] [&_*]:font-fredoka">
          <p className="flex items-center gap-2">
            <CalendarIcon />
            {opportunity.date}
          </p>
          <p className="flex gap-2">
            <PinIcon />
            <span className="flex flex-col gap-1">
              <span>{opportunity.schoolName}</span>
              <span>{opportunity.location}</span>
            </span>
          </p>
        </div>

        <Link
          href="/survey"
          className="mt-auto inline-flex h-[30px] w-fit items-center gap-2 self-start rounded border border-brand-azure px-4 font-fredoka text-[12px] font-medium tracking-[0.02em] text-brand-azure transition-colors hover:bg-[#EAF3FF] min-[810px]:h-9 min-[810px]:text-[14px] min-[1200px]:text-[16px] min-[1920px]:h-[calc(36px*var(--ls))] min-[1920px]:text-[18px] min-[2560px]:text-[20px]"
        >
          Sign up on their website
          <ArrowIcon className="h-[14px] w-[14px] min-[810px]:h-5 min-[810px]:w-5 min-[1920px]:h-[calc(20px*var(--ls))] min-[1920px]:w-[calc(20px*var(--ls))]" />
        </Link>
      </div>
    </article>
  );
}

const ARROW_BUTTON =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-brand-azure shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition-colors hover:bg-[#EAF3FF] min-[810px]:h-16 min-[810px]:w-16 min-[1920px]:h-[calc(64px*var(--ls))] min-[1920px]:w-[calc(64px*var(--ls))]";

// Figma: Home › "Featured Opportunities" (desktop 18332:3817, tablet 18332:5701, mobile 18332:7584).
// Breakpoints follow the rest of the home page: mobile ≤809, tablet 810–1199, desktop ≥1200.
export default function Opportunities() {
  const [itemsPerView, setItemsPerView] = useState(3);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const mqTablet = window.matchMedia("(min-width: 810px)");
    const updateItemsPerView = () => setItemsPerView(mqTablet.matches ? 3 : 1);
    updateItemsPerView();
    mqTablet.addEventListener("change", updateItemsPerView);
    return () => mqTablet.removeEventListener("change", updateItemsPerView);
  }, []);

  const totalPages = Math.max(
    1,
    Math.ceil(OPPORTUNITIES.length / itemsPerView),
  );

  useEffect(() => {
    setPage((current) => Math.min(current, totalPages - 1));
  }, [totalPages]);

  const goToPage = (index: number) =>
    setPage((index + totalPages) % totalPages);

  return (
    <section className="flex w-full flex-col items-center overflow-x-clip bg-[#FDF8F1] px-5 py-[60px] min-[810px]:justify-center min-[810px]:px-10 min-[810px]:py-20 min-[810px]:min-h-dvh-with-fallback min-[1200px]:py-[109px] min-[1440px]:px-[72px] min-[1920px]:px-[88px] min-[2560px]:px-[96px]">
      <h2 className="text-center font-fredoka text-[32px] font-medium leading-[normal] tracking-[0.02em] text-brand-azure min-[810px]:text-[56px] min-[1200px]:text-[64px] min-[1920px]:text-[72px] min-[2560px]:text-[80px]">
        Featured Opportunities
      </h2>

      <p className="mt-6 text-center text-[16px] leading-[normal] tracking-[0.02em] text-brand-raisin min-[1200px]:text-[20px] min-[1200px]:leading-[24px] min-[1920px]:text-[22px] min-[1920px]:leading-[26px] min-[2560px]:text-[24px] min-[2560px]:leading-[29px]">
        Here are some upcoming volunteer opportunities you can sign up for
        today.
      </p>

      <div className="mt-8 flex w-full max-w-[1296px] items-center justify-center gap-[18px] min-[810px]:mt-10 min-[810px]:gap-[28.75px] min-[1200px]:mt-12 min-[1200px]:gap-[50px] min-[1920px]:mt-[calc(48px*var(--ls))] min-[1920px]:max-w-[calc(1296px*var(--ls))] min-[1920px]:gap-[calc(50px*var(--ls))]">
        <button
          type="button"
          onClick={() => goToPage(page - 1)}
          aria-label="Previous opportunities"
          disabled={totalPages <= 1}
          className={`${ARROW_BUTTON} disabled:invisible`}
        >
          <ArrowIcon
            direction="left"
            className="h-6 w-6 min-[810px]:h-8 min-[810px]:w-8 min-[1920px]:h-[calc(32px*var(--ls))] min-[1920px]:w-[calc(32px*var(--ls))]"
          />
        </button>

        <div className="relative w-full max-w-[226px] min-[810px]:max-w-[1066px] min-[1920px]:max-w-[calc(1066px*var(--ls))]">
          {/* Pink mascot peeking out from behind the third card (tablet/desktop only) */}
          <img
            src="/home-page/opportunities-mascot.svg"
            alt=""
            aria-hidden
            width={151}
            height={177}
            loading="lazy"
            className="absolute -right-[59px] -top-[95px] hidden max-w-none min-[810px]:block min-[1200px]:-right-[70px] min-[1200px]:-top-[99px] min-[1920px]:-right-[calc(70px*var(--ls))] min-[1920px]:-top-[calc(99px*var(--ls))] min-[1920px]:w-[calc(151px*var(--ls))]"
          />
          <div className="relative -my-2 w-full overflow-x-hidden py-2">
            <div
              className="relative flex transition-transform duration-300 ease-out"
              style={{ transform: `translateX(-${page * 100}%)` }}
            >
              {Array.from({ length: totalPages }).map((_, pageIndex) => (
                <div
                  key={pageIndex}
                  aria-hidden={pageIndex !== page}
                  inert={pageIndex !== page}
                  className="grid w-full shrink-0 grid-cols-1 gap-7 min-[810px]:grid-cols-3 min-[1200px]:gap-[50px] min-[1920px]:gap-[calc(50px*var(--ls))]"
                >
                  {OPPORTUNITIES.slice(
                    pageIndex * itemsPerView,
                    pageIndex * itemsPerView + itemsPerView,
                  ).map((opportunity) => (
                    <OpportunityCard
                      key={opportunity.id}
                      opportunity={opportunity}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => goToPage(page + 1)}
          aria-label="Next opportunities"
          disabled={totalPages <= 1}
          className={`${ARROW_BUTTON} disabled:invisible`}
        >
          <ArrowIcon className="h-6 w-6 min-[810px]:h-8 min-[810px]:w-8 min-[1920px]:h-[calc(32px*var(--ls))] min-[1920px]:w-[calc(32px*var(--ls))]" />
        </button>
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex items-center gap-4 min-[810px]:mt-8">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goToPage(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === page}
              className={`h-3 rounded-full transition-all min-[810px]:h-4 ${
                index === page
                  ? "w-10 bg-brand-azure"
                  : "w-3 bg-[#D1D1D6] min-[810px]:w-4"
              }`}
            />
          ))}
        </div>
      )}

      <div className="relative mt-8 flex flex-col items-center text-center min-[810px]:mt-10 min-[1200px]:mt-12 min-[1920px]:mt-[calc(48px*var(--ls))]">
        <img
          src="/home-page/opportunities-pencil.svg"
          alt=""
          aria-hidden
          width={160}
          height={156}
          loading="lazy"
          className="absolute -bottom-[18px] right-[calc(50%+217px)] hidden h-[155px] w-auto max-w-none min-[810px]:block min-[1200px]:-bottom-1 min-[1200px]:right-[calc(50%+268px)] min-[1920px]:right-[calc(50%+268px*var(--ls))] min-[1920px]:h-[calc(155px*var(--ls))]"
        />

        <p className="text-[16px] leading-6 tracking-[0.02em] text-brand-raisin min-[1200px]:text-[20px] min-[1200px]:leading-[24px] min-[1920px]:text-[22px] min-[1920px]:leading-[26px] min-[2560px]:text-[24px] min-[2560px]:leading-[29px]">
          Looking to get involved a different way? Start here:
        </p>

        <Link
          href="/volunteer-your-way"
          className="mt-8 inline-flex h-[60px] items-center justify-center rounded-lg bg-brand-azure px-6 py-3 font-fredoka text-[22px] font-medium leading-[36px] tracking-[0.44px] text-white transition-opacity hover:opacity-90 min-[810px]:mt-8 min-[1920px]:mt-[calc(32px*var(--ls))] min-[1920px]:h-[calc(60px*var(--ls))] min-[1920px]:px-[calc(24px*var(--ls))] min-[1920px]:text-[24px] min-[2560px]:text-[26px]"
        >
          Volunteer Your Way
        </Link>
      </div>
    </section>
  );
}
