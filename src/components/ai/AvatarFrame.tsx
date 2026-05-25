"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bot, Mic, Zap } from "lucide-react";
import type { AiState } from "../../features/conversation/useConversation";
import { glow } from "../../styles/tokens/cinematic";

type Props = {
  aiState: AiState;
};

export function AvatarFrame({ aiState }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative w-full flex justify-center">
      <motion.div
        className="relative h-[420px] w-full max-w-[440px]"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Frame */}
        <div className="absolute inset-0 rounded-[42px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_25px_90px_-40px_rgba(0,0,0,0.8)]" />

        {/* Avatar core (minimal; tuned to existing look) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-[300px] w-[300px]">
            <div
              className="absolute inset-0 rounded-full blur-2xl"
              style={{
                background:
                  aiState === "Thinking"
                    ? `radial-gradient(circle_at_50%_40%, ${glow.purple.soft}, transparent 60%)`
                    : aiState === "Speaking"
                      ? `radial-gradient(circle_at_50%_40%, rgba(34,211,238,0.28), transparent 62%)`
                      : aiState === "Listening"
                        ? `radial-gradient(circle_at_50%_40%, rgba(34,211,238,0.26), transparent 62%)`
                        : aiState === "Processing"
                          ? `radial-gradient(circle_at_50%_40%, rgba(217,70,239,0.14), transparent 62%)`
                          : `radial-gradient(circle_at_50%_40%, rgba(34,211,238,0.16), transparent 60%)`,
              }}
            />
            <div className="absolute inset-0 rounded-full border border-white/10 bg-black/20 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_90px_-55px_rgba(34,211,238,0.35)]" />

            {/* Eyes */}
            <div className="absolute left-1/2 top-[46%] w-[64%] -translate-x-1/2">
              <div className="absolute left-[4%] top-[2%] h-[34px] w-[86px] rounded-[80px] bg-black/40 border border-white/10" />
              <div className="absolute right-[4%] top-[2%] h-[34px] w-[86px] rounded-[80px] bg-black/40 border border-white/10" />

              {/* Glow bars */}
              <motion.div
                className="absolute left-[10%] top-[8%] h-[10px] w-[46px] rounded-full"
                style={{
                  background:
                    aiState === "Thinking" || aiState === "Processing"
                      ? glow.purple.bar
                      : glow.cyan.bar,
                  boxShadow:
                    aiState === "Speaking"
                      ? `0 0 34px ${glow.cyan.shadowStrong}`
                      : aiState === "Listening"
                        ? "0 0 26px rgba(34,211,238,0.75)"
                        : aiState === "Thinking" || aiState === "Processing"
                          ? "0 0 28px rgba(217,70,239,0.65)"
                          : "0 0 18px rgba(34,211,238,0.55)",
                }}
                animate={
                  reduceMotion
                    ? undefined
                    : aiState === "Speaking"
                      ? { scale: [1, 1.08, 1] }
                      : aiState === "Listening"
                        ? { scale: [1, 1.05, 1] }
                        : aiState === "Thinking"
                          ? { scale: [1, 1.03, 1] }
                          : { scale: [1, 1.02, 1] }
                }
                transition={reduceMotion ? undefined : { duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute right-[10%] top-[8%] h-[10px] w-[46px] rounded-full"
                style={{
                  background:
                    aiState === "Thinking" || aiState === "Processing"
                      ? glow.purple.bar
                      : glow.cyan.bar,
                  boxShadow:
                    aiState === "Speaking"
                      ? `0 0 34px ${glow.cyan.shadowStrong}`
                      : aiState === "Listening"
                        ? "0 0 26px rgba(34,211,238,0.75)"
                        : aiState === "Thinking" || aiState === "Processing"
                          ? "0 0 28px rgba(217,70,239,0.65)"
                          : "0 0 18px rgba(34,211,238,0.55)",
                }}
                animate={
                  reduceMotion
                    ? undefined
                    : aiState === "Speaking"
                      ? { scale: [1, 1.08, 1] }
                      : aiState === "Listening"
                        ? { scale: [1, 1.05, 1] }
                        : aiState === "Thinking"
                          ? { scale: [1, 1.03, 1] }
                          : { scale: [1, 1.02, 1] }
                }
                transition={reduceMotion ? undefined : { duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            {/* Mouth */}
            <div className="absolute left-1/2 top-[60%] h-[10px] w-[38px] -translate-x-1/2 rounded-full border border-white/10 bg-white/5 opacity-80" />

            {/* Bottom status row (inside frame) */}
            <div className="absolute -bottom-8 left-1/2 w-[88%] -translate-x-1/2">
              <div className="rounded-2xl border border-white/10 bg-white/5/70 backdrop-blur-xl px-4 py-3">
                <div className="grid grid-cols-3 items-center gap-3">
                  <div className="flex items-center gap-2 justify-center">
                    <Bot className="h-4 w-4 text-cyan-200/80" />
                    <div className="text-center">
                      <div className="text-[11px] font-semibold text-white/85">Systems</div>
                      <div className="text-[11px] text-white/55">Online</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 justify-center">
                    <Zap className="h-4 w-4 text-purple-200/70" />
                    <div className="text-center">
                      <div className="text-[11px] font-semibold text-white/85">Response</div>
                      <div className="text-[11px] text-white/55">{aiState === "Speaking" ? "120ms" : "Ready"}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 justify-center">
                    <Mic className="h-4 w-4 text-cyan-200/80" />
                    <div className="text-center">
                      <div className="text-[11px] font-semibold text-white/85">Behavior</div>
                      <div className="text-[11px] text-white/55">{aiState}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal border lines */}
        <div className="absolute left-6 right-6 top-6 h-px bg-gradient-to-r from-transparent via-cyan-200/30 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 h-px bg-gradient-to-r from-transparent via-fuchsia-200/15 to-transparent" />
      </motion.div>
    </div>
  );
}
