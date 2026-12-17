"use client";

import Image from "next/image";
import Link from "next/link";
import { usePostHog } from "posthog-js/react";
import OurProcess from "@/components/HomePage/OurProcess";
import OurMission from "@/components/HomePage/OurMission";
import Opportunities from "@/components/HomePage/Opportunities";
import Navbar from "@/components/NavBar";

export default function HomeClient() {
  const posthog = usePostHog();

  const trackHeroVolunteerClick = () => {
    posthog?.capture?.("hero_volunteer_click");
  };

  if (posthog) {
    posthog.capture("pageview", { page: "home" });
  }

  return (
    <>
      <div className="hero-scale relative">
        <div
          className="fixed inset-x-0 z-50"
          style={{ top: "var(--navbar-top-offset, 0px)" }}
        >
          <Navbar />
        </div>

        {/* Background. The illustration for each breakpoint is exported from
            Figma; its bottom clouds hang below the hero into Our Mission
            (tablet 127/902px, desktop and mobile 175/1087px). No
            negative z-index: as a positioned layer it paints above Our
            Mission's (non-positioned) background, and below <main>. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-x-clip bg-gradient-to-b from-[#7CE0ED] to-[#E3FCFF] min-[810px]:bg-[linear-gradient(to_bottom,#7CE0ED_44.5%,#E3FCFF)]"
        >
          <picture>
            <source
              media="(min-width: 1200px)"
              srcSet="/home-page/hero-graphics.svg"
              width={1440}
              height={1087}
            />
            <source
              media="(min-width: 810px)"
              srcSet="/home-page/hero-graphics-tablet.svg"
              width={1199}
              height={902}
            />
            {/* Mobile: the full scene at Figma's mobile size (824 design px
                wide, scaled by --hero-u), shifted so the bridge and school
                are in view; on wider phones its right edge stays off-screen. */}
            <img
              src="/home-page/hero-graphics.svg"
              alt=""
              width={1440}
              height={1087}
              fetchPriority="high"
              className="absolute bottom-0 left-[max(calc(50%-498*var(--hero-u)),calc(100%-824*var(--hero-u)))] h-auto w-[calc(824*var(--hero-u))] max-w-none translate-y-[16.1%] min-[810px]:left-0 min-[810px]:w-full min-[810px]:translate-y-[14.08%] min-[1200px]:translate-y-[16.1%]"
            />
          </picture>
        </div>

        <main className="relative flex flex-row justify-center p-4 max-[809px]:mx-auto max-[809px]:max-w-[350px] max-[809px]:px-0 max-[809px]:min-h-dvh-with-fallback min-[810px]:h-dvh-with-fallback min-[1440px]:px-[72px] min-[1920px]:px-[88px] min-[2560px]:px-[96px]">
          <section className="flex flex-1 flex-col items-center justify-start gap-[calc(44*var(--hero-u))] pb-[calc(321*var(--hero-u))] pt-[calc(var(--navbar-top-offset,0px)+66px+48*var(--hero-u))] min-[810px]:gap-0 min-[810px]:pb-0 min-[810px]:pt-[calc(var(--navbar-top-offset,0px)+80px+28*var(--hero-u))] min-[1200px]:pt-[calc(var(--navbar-top-offset,0px)+8px+72px*var(--ls)+68*var(--hero-u))]">
            <header className="text-center min-[810px]:mb-[calc(56*var(--hero-u))] min-[1920px]:mb-[calc(63*var(--hero-u))] min-[2560px]:mb-[calc(70*var(--hero-u))]">
              <h1 className="text-[length:calc(36*var(--hero-u))] font-medium leading-[normal] tracking-[calc(0.72*var(--hero-u))] text-[#081C29] min-[810px]:text-[length:calc(64*var(--hero-u))] min-[810px]:tracking-[calc(1.28*var(--hero-u))] min-[1200px]:text-[length:calc(72*var(--hero-u))] min-[1200px]:tracking-[calc(1.44*var(--hero-u))] min-[1920px]:text-[length:calc(80*var(--hero-u))] min-[1920px]:tracking-[calc(1.6*var(--hero-u))] min-[2560px]:text-[length:calc(88*var(--hero-u))] min-[2560px]:tracking-[calc(1.76*var(--hero-u))]">
                Get <span className="text-[#F15437]">Involved</span> with <br />
                <span className="text-[#F15437]">
                  San Francisco <br className="min-[810px]:hidden" />
                  Public Schools
                </span>
              </h1>
            </header>

            <div className="max-w-[311px] text-center text-[length:max(14px,calc(16*var(--hero-u)))] leading-[max(20px,calc(24*var(--hero-u)))] tracking-[calc(0.32*var(--hero-u))] text-[#081C29] min-[810px]:mb-[calc(80*var(--hero-u))] min-[810px]:max-w-[max(560px,calc(647*var(--hero-u)))] min-[810px]:text-[length:max(16px,calc(20*var(--hero-u)))] min-[810px]:leading-[max(26px,calc(36*var(--hero-u)))] min-[810px]:tracking-[calc(0.4*var(--hero-u))] min-[1920px]:mb-[calc(90*var(--hero-u))] min-[1920px]:max-w-[calc(712*var(--hero-u))] min-[1920px]:text-[length:calc(22*var(--hero-u))] min-[1920px]:leading-[calc(40*var(--hero-u))] min-[1920px]:tracking-[calc(0.44*var(--hero-u))] min-[2560px]:mb-[calc(100*var(--hero-u))] min-[2560px]:max-w-[calc(776*var(--hero-u))] min-[2560px]:text-[length:calc(24*var(--hero-u))] min-[2560px]:leading-[calc(43*var(--hero-u))] min-[2560px]:tracking-[calc(0.48*var(--hero-u))]">
              <p className="mb-3 min-[810px]:mb-[max(12px,calc(36*var(--hero-u)))]">
                Our public schools need support.
              </p>
              <p>
                Whether or not you have experience in education, we connect you
                with meaningful ways to make an impact for San Francisco youth.
              </p>
            </div>

            <Link
              href="/volunteer-your-way"
              onClick={trackHeroVolunteerClick}
              className="flex h-[max(44px,calc(54*var(--hero-u)))] items-center justify-center gap-4 rounded-full bg-[#FFC627] px-6 min-[810px]:h-[72px] min-[1200px]:h-[calc(72px*var(--ls))] min-[1200px]:gap-[calc(16px*var(--ls))] min-[1200px]:px-[calc(24px*var(--ls))]"
            >
              <span className="font-fredoka text-[16px] font-medium leading-5 tracking-[0.32px] text-[#081C29] min-[810px]:text-[20px] min-[810px]:leading-[36px] min-[810px]:tracking-[0.4px] min-[1200px]:text-[24px] min-[1200px]:tracking-[0.48px] min-[1920px]:text-[28px] min-[1920px]:leading-[40px] min-[1920px]:tracking-[0.56px] min-[2560px]:text-[32px] min-[2560px]:leading-[44px] min-[2560px]:tracking-[0.64px]">
                Volunteer Your Way
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFE59D] min-[810px]:h-[52px] min-[810px]:w-[52px] min-[1200px]:h-[calc(52px*var(--ls))] min-[1200px]:w-[calc(52px*var(--ls))]">
                <Image
                  src="/home-page/arrow-right.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="h-4 w-4 min-[810px]:h-6 min-[810px]:w-6 min-[1200px]:h-[calc(24px*var(--ls))] min-[1200px]:w-[calc(24px*var(--ls))]"
                />
              </span>
            </Link>
          </section>
        </main>
      </div>
      <OurMission />
      <OurProcess />
      <Opportunities />
    </>
  );
}
