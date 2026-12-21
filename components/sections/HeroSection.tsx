"use client";

import Image from "next/image";
import { Star } from "phosphor-react";
import SubHeadingContainer from "../ui/SubHeadingContainer";
import aboutData from "@/config/user-data/about";
import { forwardRef, Ref } from "react";
import { highlightText } from "@/helpers/text-helper";
import { Reveal } from "../motion/Reveal";

const HeroSection = forwardRef<HTMLElement, { portfolioForJob: boolean }>(
  ({ portfolioForJob }, ref: Ref<HTMLElement>) => {
    const { showCurtain, topText, highlightsFromTopText, hero, name } =
      aboutData;

    return (
      <section
        className="relative pt-20 md:pt-16 min-h-dvh flex flex-col justify-center"
        id="home"
        ref={ref}
      >
        {showCurtain && (
          <>
            {/* Left Curtain */}
            <div className="absolute left-0 md:-top-65 lg:-top-50 -top-80 w-1/3 h-dvh opacity-30 md:opacity-50">
              <Image
                src="/left-curtain.svg"
                alt="Left decorative curtain"
                fill
                className="object-fill"
              />
            </div>
            {/* Right Curtain */}
            <div className="absolute right-0 md:-top-65 lg:-top-50 -top-80 w-1/3 h-dvh opacity-30 md:opacity-50">
              <Image
                src="/right-curtain.svg"
                alt="Right decorative curtain"
                fill
                className="object-fill"
              />
            </div>
          </>
        )}

        <div className="page-container relative z-10 my-4 md:my-8">
          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-16">
            {/* Text */}
            <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-6 md:space-y-8">
              {/* Trust Badge */}
              {topText && (
                <Reveal delay={0.05}>
                  <SubHeadingContainer>
                    {portfolioForJob ? (
                      <div className="flex items-center justify-center gap-2">
                        <span className="p-1 bg-green-500 rounded-full"></span>
                        <p className="tracking-wider">
                          {highlightText(
                            topText,
                            "text-green-500",
                            highlightsFromTopText,
                          )}
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2 relative justify-center">
                        <span className="hidden md:inline-block py-1 px-2 rounded-full bg-white">
                          <Star
                            weight="fill"
                            className="w-4 h-4 text-yellow-500"
                          />
                        </span>

                        <Star
                          weight="fill"
                          className="text-yellow-500 w-5 h-5"
                        />

                        <div className="md:hidden absolute -top-5 flex text-yellow-500 text-lg">
                          <Star weight="fill" />
                          <Star weight="fill" />
                        </div>

                        {highlightText(
                          topText,
                          "text-green-500",
                          highlightsFromTopText,
                        )}
                      </div>
                    )}
                  </SubHeadingContainer>
                </Reveal>
              )}

              {/* Name */}
              <Reveal delay={0.16}>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
                  {name}
                </h1>
                <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-primary md:mx-0" />
              </Reveal>

              {/* Tagline */}
              <Reveal delay={0.26}>
                <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-serif text-xl text-black-light md:justify-start md:text-2xl">
                  {hero.heroPara.split("|").map((item, index) => (
                    <span key={index} className="flex items-center gap-3">
                      {index > 0 && (
                        <span
                          aria-hidden
                          className="h-1.5 w-1.5 rounded-full bg-primary"
                        />
                      )}
                      {item.trim()}
                    </span>
                  ))}
                </p>
              </Reveal>
            </div>

            {/* Circular Photo */}
            <Reveal delay={0.1} className="flex-shrink-0">
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-primary/15 ring-4 ring-primary/30 overflow-hidden shadow-xl">
                <Image
                  src="/photo-gallery/my-picture.png"
                  alt={`Photo of ${name}`}
                  fill
                  sizes="(max-width: 768px) 15rem, 24rem"
                  className="object-cover object-[center_20%]"
                  priority
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    );
  },
);

HeroSection.displayName = "HeroSection";
export default HeroSection;
