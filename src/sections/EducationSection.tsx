"use client";

import * as React from "react";

import { education } from "../data/education";
import { SectionTitle } from "../components/ui/SectionTitle";
import { Reveal } from "../components/sections/Reveal";
import { Card } from "../components/ui/Card";

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle eyebrow="Education" title="Academic background" />

        <div className="mt-10 grid gap-6 md:grid-cols-1">
          {education.map((item, idx) => (
            <Reveal key={item.institution} delay={0.05 * idx}>
              <Card className="p-5 sm:p-6 rounded-3xl">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="text-white/95 font-semibold text-lg">{item.degree}</div>
                    <div className="mt-1 text-sm text-white/70">{item.institution}</div>
                    <div className="mt-1 text-sm text-white/60">{item.location}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-white/50">{item.duration}</div>
                    <div className="mt-1 text-sm text-white/70">CGPA: {item.cgpa}</div>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-white/65">{item.details}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
