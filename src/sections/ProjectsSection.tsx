"use client";

import * as React from "react";

import { projects } from "../data/projects";


import { SectionTitle } from "../components/ui/SectionTitle";
import { Reveal } from "../components/sections/Reveal";
import { ProjectCard } from "../components/cards/ProjectCard";


export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle eyebrow="Projects" title="My Projects" />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((p, idx) => (
            <Reveal key={p.title} delay={0.05 * idx}>
              <ProjectCard project={p} index={idx} />
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

