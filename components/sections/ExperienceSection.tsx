"use client";

import { forwardRef, Ref } from "react";
import Heading from "../ui/Heading";
import aboutData from "@/config/user-data/about";
import { formatText } from "@/helpers/text-helper";
import { Reveal, Stagger, StaggerItem } from "../motion/Reveal";

const ExperienceSection = forwardRef<HTMLElement, object>(
  (props, ref: Ref<HTMLElement>) => {
    const { experience } = aboutData;

    if (experience.length === 0) return null;

    return (
      <section id="work" ref={ref}>
        <div className="max-w-5xl mx-auto px-6 py-8 md:py-14">
          <div className="text-center mb-8 md:mb-12">
            <Reveal delay={0.12}>
              <Heading
                as="h2"
                normalText="My"
                highlightText="Work Experience"
              />
            </Reveal>
          </div>

          <div className="rounded-xl border border-black-light/10 bg-glass p-6 md:p-8 shadow-sm transition-colors duration-300 hover:border-primary/40">
            <Stagger className="flex flex-col divide-y divide-black-light/10">
              {experience.map((exp, idx) => (
                <StaggerItem
                  key={idx}
                  className="py-6 first:pt-0 last:pb-0 md:py-8 md:first:pt-0 md:last:pb-0"
                >
                  <div>
                    <div className="flex flex-col gap-1 md:flex-row md:items-start md:justify-between md:gap-6">
                      <div>
                        <h3 className="text-xl md:text-2xl font-semibold leading-snug text-foreground">
                          {exp.role}
                        </h3>
                        {exp.company && (
                          <p className="mt-1 text-base font-medium text-primary">
                            {exp.company}
                          </p>
                        )}
                      </div>
                      {exp.period && (
                        <p className="shrink-0 text-sm font-medium text-black-light md:pt-1.5">
                          {exp.period}
                        </p>
                      )}
                    </div>

                    {exp.description && (
                      <p className="mt-4 text-sm md:text-base leading-relaxed text-black-light">
                        {formatText(exp.description)}
                      </p>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>
    );
  },
);

ExperienceSection.displayName = "ExperienceSection";

export default ExperienceSection;
