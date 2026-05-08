"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ExternalLink, GitBranch } from "lucide-react";

import { projects } from "../data/portfolioData";
import { Card } from "../components/ui/Card";
import { SectionTitle } from "../components/ui/SectionTitle";
import { Button } from "../components/ui/Button";
import { Reveal } from "../components/sections/Reveal";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle eyebrow="Projects" title="Premium builds & polished UI" />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((p, idx) => (
            <Reveal key={p.title} delay={0.05 * idx}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
              >
                <Card className="overflow-hidden">
                  <div className="p-5 sm:p-6">
                    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 h-44">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.35),transparent_55%),radial-gradient(circle_at_70%_80%,rgba(217,70,239,0.25),transparent_55%)]" />
                      <div className="absolute inset-0 opacity-80">
                        <div className="absolute left-4 top-4 h-3 w-20 rounded-full bg-white/20" />
                        <div className="absolute left-4 top-12 h-3 w-40 rounded-full bg-white/10" />
                        <div className="absolute left-4 top-20 h-3 w-28 rounded-full bg-white/10" />
                        <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                          {[0, 1, 2].map((i) => (
                            <div
                              key={i}
                              className="h-2 flex-1 rounded-full bg-white/10"
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="text-white/95 font-semibold text-lg">{p.title}</div>
                      <p className="mt-2 text-sm leading-relaxed text-white/65">{p.description}</p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-2xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex gap-3">
                        <Button href={p.githubHref} variant="secondary" className="flex-1">
                          <GitBranch className="h-4 w-4" />
                          GitHub
                        </Button>
                        <Button href={p.liveHref} variant="ghost" className="flex-1">
                          <ExternalLink className="h-4 w-4" />
                          Live
                        </Button>
                      </div>

                      <div className="hidden sm:block text-xs text-white/45">
                        {idx === 0 ? "Featured build" : "Curated UI demo"}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

