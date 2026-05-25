"use client";

import * as React from "react";
import { Reveal } from "../components/sections/Reveal";
import { Button } from "../components/ui/Button";
import { Cpu, Sparkles, Wand2 } from "lucide-react";
import { AIAvatarSystem, AIAvatarProvider, useAIController } from "../components/ai/AIAvatarSystem";

const SUGGESTIONS = [
  "Tell me about your projects",
  "What technologies do you use?",
  "What was your role in Bhoj website?",
  "Tell me about your backend experience",
] as const;

function PromptAndHoverWiring() {
  const ai = useAIController();

  React.useEffect(() => {
    // No render; this component exists only to ensure the controller is mounted within the provider.
    // Intentionally do nothing.
    void ai;
  }, [ai]);

  return null;
}

export function HeroSection() {
  return (
    <section id="top" className="relative min-h-[92vh] overflow-hidden pt-10 sm:pt-14">
      <AIAvatarProvider>
        {/* Minimal cinematic background (kept; no layout-affecting overlays) */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(to_right,rgba(34,211,238,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,211,238,0.18)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:radial-gradient(60%_50%_at_50%_40%,black,transparent)]" />
          <div className="absolute -top-24 left-1/2 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_30%,rgba(34,211,238,0.18),transparent_60%)] blur-2xl" />
          <div className="absolute -bottom-28 left-1/2 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_30%,rgba(217,70,239,0.12),transparent_62%)] blur-2xl" />
          <div className="absolute inset-0 opacity-[0.75] [background:linear-gradient(110deg,transparent_0%,rgba(34,211,238,0.12)_35%,transparent_65%)] [filter:blur(1px)]" />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {/* LEFT */}
            <LeftSide />
            {/* RIGHT */}
            <Reveal className="relative">
              <AIAvatarSystem />
            </Reveal>
          </div>
        </div>

        {/* Required no-op render to keep this file provider-scoped */}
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
    <div className="relative">
      <Reveal>
        <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur">
          <span className="relative h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.75)]">
            <span className="absolute inset-0 rounded-full bg-cyan-200/80 animate-[pulse_1.8s_ease-in-out_infinite]" />
          </span>
          <span className="text-xs font-medium text-white/75">AI OS Online • calm presence</span>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
          Hi, I'm{" "}
          <span className="text-white">
            <span className="relative inline-block">
              <span className="absolute -inset-1 -z-10 rounded-full bg-cyan-200/10 blur" />
              <span className="font-bold">Yash Sen</span>
            </span>
          </span>
        </h1>
      </Reveal>

      <Reveal delay={0.14}>
        <div className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
          <Cpu className="h-4 w-4 text-cyan-200/80" />
          <span className="text-sm font-medium text-white/80">Full Stack Developer</span>
        </div>
      </Reveal>

      <Reveal delay={0.22}>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
          I build scalable backend systems, REST APIs, and modern full stack applications with clean
          architecture, secure authentication, optimized databases, and thoughtful AI-enhanced interfaces.
        </p>
      </Reveal>

      <Reveal delay={0.28}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            href="#projects"
            variant="primary"
            className="group relative overflow-hidden"
            onMouseEnter={() => triggerPrompt("Tell me about your projects")}
          >
            <span className="relative z-10">View Projects</span>
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,211,238,0.25),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Button>

          <Button
            href="/resume.pdf"
            variant="secondary"
            className="hidden sm:inline-flex"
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
            <span className="absolute -inset-2 -z-10 rounded-full opacity-0 blur transition-opacity duration-300 group-hover:opacity-30 bg-cyan-200/20" />
          </Button>
        </div>
      </Reveal>

      <Reveal delay={0.36}>
        <div className="mt-10">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-cyan-200/80" />
            <p className="text-sm font-semibold text-white/85">Suggested prompts</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGESTIONS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => triggerPrompt(p)}
                className="group rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/75 hover:border-cyan-300/30 hover:bg-white/10 backdrop-blur transition-all duration-300"
                aria-label={p}
                onMouseEnter={() => triggerPrompt(p)}
              >
                <span className="inline-flex items-center gap-2">
                  <Wand2 className="h-3.5 w-3.5 text-white/50 transition-colors group-hover:text-cyan-200" />
                  {p}
                </span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
