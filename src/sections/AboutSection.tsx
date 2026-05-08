"use client";

import * as React from "react";
import { motion } from "framer-motion";

import { aboutCards } from "../data/portfolioData";
import { Card } from "../components/ui/Card";
import { SectionTitle } from "../components/ui/SectionTitle";
import { Reveal } from "../components/sections/Reveal";

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <SectionTitle eyebrow="About" title="Crafted for premium feel" />
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              I build modern, high-performance interfaces with a design-system mindset.
              The goal is simple: make your product feel fast, premium, and trustworthy—
              across every device.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                { label: "Experience", value: "UI Engineering" },
                { label: "Focus", value: "Responsiveness + Motion" },
                { label: "Style", value: "Glassmorphism UI" },
                { label: "Quality", value: "Reusable Architecture" },
              ].map((x) => (
                <Reveal key={x.label} delay={0.06}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
                  >
                    <div className="text-xs uppercase tracking-[0.25em] text-white/50">
                      {x.label}
                    </div>
                    <div className="mt-2 text-sm font-semibold text-white/90">
                      {x.value}
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="flex-1">
            <div className="grid gap-4 sm:grid-cols-2">
              {aboutCards.map((c, idx) => (
                <Reveal key={c.title} delay={0.05 * idx}>
                  <Card className="h-full p-5 sm:p-6">
                    <div className="text-white/90 font-semibold">{c.title}</div>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {c.description}
                    </p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

