"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Code2, Sparkles, Cpu } from "lucide-react";

import { skills } from "../data/skills";
import { skillTechIcons } from "../data/skillTechIcons";


import { Card } from "../components/ui/Card";


import { SectionTitle } from "../components/ui/SectionTitle";
import { Reveal } from "../components/sections/Reveal";

const iconForKey = (key: string) => {
  switch (key) {
    case "react":
      return <Sparkles className="h-5 w-5" />;
    case "next":
      return <Cpu className="h-5 w-5" />;
    case "tailwind":
      return <Code2 className="h-5 w-5" />;
    default:
      return <Sparkles className="h-5 w-5" />;
  }
};


export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-10">
          <SectionTitle eyebrow="Skills" title="My Skills" />


          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>

              <div className="grid gap-4">
                {skills.map((skillGroup, idx) => (
                  <Reveal key={skillGroup.category} delay={0.04 * idx}>

                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    >
                      <Card className="p-5 sm:p-6">
                        <div className="text-white/90 font-semibold">
                          {skillGroup.category}
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {skillGroup.items.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-2xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </Card>
                    </motion.div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <Reveal>
                <Card className="p-5 sm:p-6">
                  <div className="text-white/90 font-semibold">Tech icons</div>
                  <p className="mt-2 text-sm text-white/65 leading-relaxed">
                    Lightweight visual system—fast loading, clean, and consistent.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {skillTechIcons.map((t) => (
                      <motion.div
                        key={t.key}
                        whileHover={{ scale: 1.03, y: -2 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="rounded-3xl border border-white/10 bg-white/5 px-3 py-3 backdrop-blur-xl"
                      >
                        <div className="flex items-center gap-2 text-white/80">
                          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-black/20">
                            {iconForKey(t.key)}
                          </div>
                          <div className="text-sm font-semibold">{t.name}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

