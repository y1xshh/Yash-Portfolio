export const glow = {
  cyan: {
    rgba: "rgba(34,211,238,1)",
    soft: "rgba(34,211,238,0.22)",
    bar: "rgba(34,211,238,0.95)",
    shadowStrong: "rgba(34,211,238,0.85)",
  },
  purple: {
    rgba: "rgba(217,70,239,1)",
    soft: "rgba(217,70,239,0.22)",
    bar: "rgba(217,70,239,0.92)",
    shadowStrong: "rgba(217,70,239,0.65)",
  },
} as const;

export const timing = {
  typingThinkingMs: 650,
  typingToSpeakingMs: 1250,
  typingReturnToIdleMs: 5600,
} as const;

export const blurLevels = {
  backdrop: "blur(20px)",
} as const;

export const spacing = {
  avatarCaptionGap: 24, // px
} as const;
