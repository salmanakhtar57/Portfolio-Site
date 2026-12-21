"use client";

import { forwardRef, Ref } from "react";
import Heading from "../ui/Heading";
import { SimplePara } from "../ui/SubHeadingContainer";
import Button from "../ui/Button";
import aboutData from "@/config/user-data/about";
import { Reveal, Stagger, StaggerItem } from "../motion/Reveal";

const AboutSection = forwardRef<HTMLElement, object>(
  (props, ref: Ref<HTMLElement>) => {
    const { aboutMe } = aboutData;

    const renderParagraph = (text: string, index: number) => {
      const regex = /(\{[^}]+\})/;
      const parts = text.split(regex);

      return (
        <SimplePara
          key={index}
          className="max-w-none mx-0 text-lg md:text-xl leading-relaxed font-light"
        >
          {parts.map((part, idx) => {
            if (part.startsWith("{") && part.endsWith("}")) {
              return (
                <strong key={idx} className="font-semibold text-foreground">
                  {part.slice(1, -1)}
                </strong>
              );
            }
            return part;
          })}
        </SimplePara>
      );
    };

    return (
      <>
        <section
          className="bg-primary-light py-8 md:py-14 mt-2"
          id="about"
          ref={ref}
        >
          <div className="page-container flex flex-col items-start text-left">
            <Reveal delay={0.12}>
              <Heading
                as="h2"
                center={false}
                className="!text-3xl md:!text-4xl lg:!text-5xl !font-semibold !leading-tight"
                normalText={aboutMe.heading.normalText
                  .split(/(\{[^}]+\})/)
                  .map((part, idx) =>
                    part.startsWith("{") && part.endsWith("}") ? (
                      <span key={idx} className="text-primary">
                        {part.slice(1, -1)}
                      </span>
                    ) : (
                      part
                    ),
                  )}
                highlightText={aboutMe.heading.highlightedText?.replace(
                  /[{}]/g,
                  "",
                )}
              />
            </Reveal>

            <Stagger className="mt-6 md:mt-8 w-full space-y-5 text-left">
              {aboutMe.paragraphs.map((paragraph, index) => (
                <StaggerItem key={index}>
                  {renderParagraph(paragraph, index)}
                </StaggerItem>
              ))}
            </Stagger>

            {aboutMe.aboutSecondaryCTA && (
              <Reveal delay={0.3}>
                <div className="flex flex-wrap gap-2 justify-start">
                  <Button
                    variant={"secondary"}
                    onClick={aboutMe.aboutSecondaryCTA.onClick}
                    className="mt-2"
                  >
                    {aboutMe.aboutSecondaryCTA.text}{" "}
                    <i
                      className={`${aboutMe.aboutSecondaryCTA.icon} text-2xl align-middle`}
                    ></i>
                  </Button>
                </div>
              </Reveal>
            )}
          </div>
        </section>
      </>
    );
  },
);

AboutSection.displayName = "AboutSection";

export default AboutSection;
