"use client";

import * as React from "react";
import { motion } from "framer-motion";


import { experience } from "../data/portfolioData";
import { Card } from "../components/ui/Card";
import { SectionTitle } from "../components/ui/SectionTitle";
import { Reveal } from "../components/sections/Reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle eyebrow="Experience" title="Timeline of premium work" />

        <div className="mt-10 relative">
          <div className="absolute left-3 sm:left-1/2 top-0 bottom-0 w-[1px] bg-white/10" />

          <div className="grid gap-6 md:grid-cols-1">
            {experience.map((e, idx) => (
              <Reveal key={e.company} delay={0.05 * idx}>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="relative"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative z-10 mt-1 flex h-8 w-8 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
                      <div className="h-2 w-2 rounded-full bg-cyan-300/90 shadow-[0_0_18px_rgba(34,211,238,0.8)]" />
                    </div>

                    <Card className="flex-1 p-5 sm:p-6 rounded-3xl">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <div className="text-white/95 font-semibold">{e.company}</div>
                        <div className="mt-1 text-sm text-white/70">{e.role}</div>
                        </div>
                        <div className="text-xs text-white/50 sm:text-right">{e.duration}</div>
                      
                      <p className="mt-4 text-sm leading-relaxed text-white/65">{e.description}</p>
                    </div>
                  </Card>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

