"use client";

import * as React from "react";

import { experience } from "../data/experience";


import { SectionTitle } from "../components/ui/SectionTitle";
import { Reveal } from "../components/sections/Reveal";
import { ExperienceCard } from "../components/cards/ExperienceCard";



export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle eyebrow="Experience" title="My Experience" />

        <div className="mt-10 relative">
          <div className="absolute left-3 sm:left-1/2 top-0 bottom-0 w-[1px] bg-white/10" />

          <div className="grid gap-6 md:grid-cols-1">
            {experience.map((e, idx) => (
              <Reveal key={e.company} delay={0.05 * idx}>
                <ExperienceCard experience={e} />
              </Reveal>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}

