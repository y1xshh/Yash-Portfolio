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
          <div className="relative">
            <Reveal>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2"
              >
                <span className="h-2 w-2 rounded-full bg-cyan-300/90 shadow-[0_0_18px_rgba(34,211,238,0.7)]" />
                <span className="text-xs font-medium text-white/70">
                  Available for premium UI projects
                </span>
              </motion.div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-fuchsia-200 to-indigo-200">premium</span> 
                experiences with modern UI engineering.
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                {portfolioProfile.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="#projects" variant="primary">
                  View Projects
                </Button>
                <Button href="#contact" variant="ghost">
                  Contact
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {["Glass UI", "Motion", "Responsive"].map((t) => (
                  <div
                    key={t}
                    className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur"
                  >
                    <div className="text-sm font-semibold text-white">{t}</div>
                    <div className="mt-1 text-xs text-white/60">
                      Crafted for a premium feel
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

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

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-[170px] w-[170px] sm:h-[200px] sm:w-[200px]">
                  <div className="absolute inset-0 rounded-full border border-white/15 bg-gradient-to-br from-cyan-300/20 via-fuchsia-300/15 to-indigo-300/20" />
                  <div className="absolute inset-[10px] rounded-full bg-black/30" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Image
                      src="/file.svg"
                      alt="Profile placeholder"
                      width={96}
                      height={96}
                      className="opacity-90"
                      priority
                    />
                  </div>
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

