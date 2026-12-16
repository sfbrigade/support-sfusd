/* eslint-disable @next/next/no-img-element -- static SVG art; next/image adds nothing for unoptimized SVGs */

// Figma: Home › "Our Mission" (desktop 18332:3817, tablet 18332:5701, mobile 18332:7584).
// Breakpoints follow the rest of the home page: mobile ≤809, tablet 810–1199, desktop ≥1200.
// The section stays non-positioned so the hero's cloud layer above it keeps painting on top.
export default function OurMission() {
  return (
    <section className="flex w-full flex-col items-center bg-[#E9FAFC] px-5 pt-[165px] min-[810px]:justify-between min-[810px]:gap-16 min-[810px]:px-[7.3vw] min-[810px]:pt-[clamp(160px,29.7vh,304px)] min-[810px]:min-h-dvh-with-fallback min-[1200px]:px-[clamp(72px,8.9vw,128px)]">
      <div className="relative w-full max-w-[320px] min-[810px]:max-w-[1184px]">
        {/* Corner brackets peeking out from behind the card */}
        <div
          aria-hidden
          className="absolute -right-[15px] -top-[25px] h-[70px] w-[70px] rounded-tr-[32px] bg-[#8BF2FF] min-[810px]:-right-[47px] min-[810px]:-top-[49px] min-[810px]:h-[211px] min-[810px]:w-[211px] min-[810px]:rounded-tr-[55px] min-[1200px]:-right-[55px] min-[1200px]:h-[247px] min-[1200px]:w-[247px] min-[1200px]:rounded-tr-[64px]"
        />
        <div
          aria-hidden
          className="absolute -bottom-[30px] -left-[15px] h-[70px] w-[70px] rounded-bl-[32px] bg-[#8BF2FF] min-[810px]:-bottom-[53px] min-[810px]:-left-[48px] min-[810px]:h-[211px] min-[810px]:w-[211px] min-[810px]:rounded-bl-[55px] min-[1200px]:-bottom-[54px] min-[1200px]:-left-[56px] min-[1200px]:h-[247px] min-[1200px]:w-[247px] min-[1200px]:rounded-bl-[64px]"
        />

        <div className="relative flex flex-col overflow-hidden rounded-3xl bg-white p-8 min-[810px]:min-h-[411px] min-[810px]:flex-row min-[810px]:p-0">
          <div className="text-center min-[810px]:flex min-[810px]:basis-[53.2%] min-[810px]:flex-col min-[810px]:justify-center min-[810px]:p-8 min-[810px]:text-left">
            <h2 className="font-fredoka text-[32px] font-medium leading-[normal] text-brand-azure min-[810px]:text-[56px] min-[1200px]:text-[64px]">
              Our Mission
            </h2>
            <div className="mt-6 text-[14px] leading-[16px] text-brand-raisin min-[810px]:mt-10 min-[810px]:max-w-[440px] min-[810px]:text-[16px] min-[810px]:leading-[24px] min-[1200px]:mt-12 min-[1200px]:max-w-none min-[1200px]:text-[20px] min-[1200px]:leading-[26px]">
              <p className="mb-4 min-[810px]:mb-6">
                We believe public schools are at the heart of every
                neighborhood. When more people give their time and talents,
                students thrive, schools flourish, and neighborhoods become
                stronger.
              </p>
              <p>
                Our goal is to connect community members with meaningful
                volunteer opportunities that support public schools and create
                lasting impact.
              </p>
            </div>
          </div>

          <div className="relative mt-8 h-[192px] bg-[#C3F8FF] min-[810px]:mt-0 min-[810px]:h-auto min-[810px]:flex-1">
            <img
              src="/home-page/our-mission.svg"
              alt="Illustration of a schoolhouse with community members waving"
              width={576}
              height={291}
              loading="lazy"
              className="absolute bottom-0 left-0 h-auto w-full max-w-none min-[810px]:w-[107.2%]"
            />
          </div>
        </div>
      </div>

      <img
        src="/home-page/mission-bridge-banner.svg"
        alt=""
        aria-hidden
        width={634}
        height={140}
        loading="lazy"
        className="relative -mb-[25px] mt-[125px] h-auto w-[317px] max-w-full min-[810px]:-mb-[19px] min-[810px]:mt-0 min-[810px]:w-[634px] min-[1200px]:-mb-[37px] min-[1200px]:w-[792px]"
      />
    </section>
  );
}
