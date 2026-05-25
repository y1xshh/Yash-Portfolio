"use client";

import * as React from "react";
import { Cpu, Sparkles, Wand2 } from "lucide-react";

import { AIAvatarProvider, AIAvatarSystem, useAIController } from "../components/ai/AIAvatarSystem";
import { Reveal } from "../components/sections/Reveal";
import { Button } from "../components/ui/Button";
import { cn } from "../utils/classNames";

const SUGGESTIONS = [
  "Tell me about your projects",
  "What technologies do you use?",
  "What was your role in Bhoj website?",
  "Tell me about your backend experience",
] as const;

function PromptAndHoverWiring() {
  useAIController();

  return null;
}

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden bg-[#05070d] pt-10 text-white sm:pt-14"
    >
      <AIAvatarProvider>
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#22d3ee22,transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,#a78bfa18,transparent_60%)]" />
          <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(60%_50%_at_50%_35%,black,transparent)]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-16">
          <LeftSide />
          <RightSide />
        </div>

        <PromptAndHoverWiring />
      </AIAvatarProvider>
    </section>
  );
}

function LeftSide() {
  const ai = useAIController();

  const triggerPrompt = React.useCallback(
    (prompt: string) => {
      ai.startConversation({ prompt });
    },
    [ai]
  );

  return (
    <div className="relative z-10 max-w-2xl">
      <Reveal>
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1",
            "mb-6 text-xs text-gray-300 backdrop-blur"
          )}
        >
          <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.7)] animate-pulse" />
          Backend Systems • AI Interfaces • Full Stack
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          Building intelligent{" "}
          <span className="text-cyan-400">digital experiences</span>
        </h1>
      </Reveal>

      <Reveal delay={0.14}>
        <p className="mt-5 max-w-xl text-lg text-gray-300">
          I build backend-heavy AI systems and turn them into interactive, production-grade web experiences.
        </p>
      </Reveal>

      <Reveal delay={0.2}>
        <p className="mt-3 max-w-lg text-sm text-gray-400">
          Focused on scalable APIs, AI-native interfaces, and clean system architecture that actually ships.
        </p>
      </Reveal>

      <Reveal delay={0.26}>
        <div className="mt-6 flex flex-wrap gap-6 text-sm text-gray-400">
          <span>⚡ 10+ Projects</span>
          <span>🧠 AI Systems</span>
          <span>🚀 Backend Architectures</span>
        </div>
      </Reveal>

      <Reveal delay={0.32}>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button
            href="#projects"
            variant="primary"
            className="group relative overflow-hidden"
            onMouseEnter={() => triggerPrompt("Tell me about your projects")}
          >
            <span className="relative z-10">Explore Projects</span>
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,211,238,0.22),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Button>

          <Button
            href="/resume.pdf"
            variant="secondary"
            onMouseEnter={() => triggerPrompt("Tell me about your backend experience")}
          >
            Resume
          </Button>

          <Button
            href="#contact"
            variant="ghost"
            className="group relative"
            onMouseEnter={() => triggerPrompt("Awaiting your command.")}
          >
            <span className="relative z-10">Ask Yash</span>
            <span className="absolute -inset-2 -z-10 rounded-full bg-cyan-200/20 opacity-0 blur transition-opacity duration-300 group-hover:opacity-30" />
          </Button>
        </div>
      </Reveal>

      <Reveal delay={0.38}>
        <div className="mt-10">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-cyan-200/80" />
            <p className="text-sm font-semibold text-white/85">Suggested prompts</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGESTIONS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => triggerPrompt(prompt)}
                onMouseEnter={() => triggerPrompt(prompt)}
                className={cn(
                  "group rounded-full border border-white/10 bg-white/5 px-4 py-2",
                  "text-xs font-medium text-white/75 backdrop-blur transition-all duration-300",
                  "hover:border-cyan-300/30 hover:bg-white/10"
                )}
                aria-label={prompt}
              >
                <span className="inline-flex items-center gap-2">
                  <Wand2 className="h-3.5 w-3.5 text-white/50 transition-colors group-hover:text-cyan-200" />
                  {prompt}
                </span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function RightSide() {
  return (
    <Reveal className="relative z-10 flex justify-center lg:justify-end">
      <div className="relative">
        <div className="absolute inset-0 -z-10 mx-auto h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative h-[420px] w-[380px] rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <div className="flex h-full flex-col items-center justify-center">
            <div className="flex h-40 w-40 items-center justify-center rounded-full border border-white/10 bg-black/40">
              <div className="flex gap-3">
                <div className="h-2 w-6 rounded-full bg-cyan-400 animate-pulse" />
                <div className="h-2 w-6 rounded-full bg-cyan-400 animate-pulse" />
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-300">Yash AI Assistant</p>
              <p className="mt-1 text-xs text-gray-500">Systems online • Ready to respond</p>
            </div>

            <div className="mt-8 w-full max-w-[320px]">
              <AIAvatarSystem />
            </div>
          </div>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-4 text-xs text-gray-400">
            <span>Systems: Online</span>
            <span>Response: Ready</span>
            <span>Mode: Active</span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
