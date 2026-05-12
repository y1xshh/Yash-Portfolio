"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { portfolioProfile } from "../data/portfolioData";
import { Button } from "../components/ui/Button";
import { Reveal } from "../components/sections/Reveal";

export function HeroSection() {
  return (
    <section id="top" className="relative pt-10 sm:pt-14">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-20%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.35),transparent_55%),radial-gradient(circle_at_70%_60%,rgba(217,70,239,0.28),transparent_55%)] blur-2xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div className="relative">
            <Reveal>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur"
              >
                <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.7)]" />

                <span className="text-xs font-medium text-white/70">
                  Available for Freelance & Full-Time Roles
                </span>
              </motion.div>
            </Reveal>

            {/* HEADING */}
            <Reveal delay={0.08}>
              <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-transparent">
                  Yash Sen
                </span>
              </h1>
            </Reveal>

            {/* SUBHEADING */}
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                Backend-Focused Full Stack Developer passionate about
                scalable systems, clean APIs, and modern web applications.
              </p>
            </Reveal>

            {/* CTA BUTTONS */}
            <Reveal delay={0.22}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/resume.pdf" variant="primary">
                  Download Resume
                </Button>

                <Button href="#projects" variant="secondary">
                  View Projects
                </Button>

                <Button href="#contact" variant="ghost">
                  Contact Me
                </Button>
              </div>
            </Reveal>

            {/* SKILL BADGES */}
            <Reveal delay={0.28}>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  "REST APIs",
                  "System Design",
                  "Database Architecture",
                  "Full Stack Development",
                ].map((skill) => (
                  <div
                    key={skill}
                    className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-all duration-300 hover:border-cyan-300/30 hover:bg-white/10"
                  >
                    <div className="text-sm font-semibold text-white">
                      {skill}
                    </div>

                    <div className="mt-2 text-xs leading-relaxed text-white/60">
                      Building scalable, maintainable, and production-ready
                      applications with modern technologies.
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* RIGHT IMAGE */}
          <Reveal className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="relative mx-auto h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] lg:h-[420px] lg:w-[420px]"
            >
              <div className="absolute inset-0 rounded-[42px] border border-white/10 bg-white/5 backdrop-blur-xl" />

              <div className="absolute inset-0 rounded-[42px] bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.35),transparent_55%),radial-gradient(circle_at_70%_60%,rgba(217,70,239,0.28),transparent_55%)]" />

              <div className="absolute inset-[18px] rounded-[34px] border border-white/10 bg-black/25" />

              {/* PROFILE IMAGE */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-[220px] w-[220px] overflow-hidden rounded-full border border-white/10 bg-black/30 shadow-2xl">
                  <Image
                    src="/profile.png"
                    alt="Yash Sen"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              <div className="absolute -bottom-6 left-1/2 w-[420px] -translate-x-1/2">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-200/30 to-transparent" />
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}