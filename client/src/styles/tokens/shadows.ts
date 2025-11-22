// client/src/styles/tokens/shadows.ts

export const SHADOWS = {
  card: "0 14px 30px rgba(15,23,42,0.25)",
  cardSoft: "0 8px 18px rgba(15,23,42,0.20)",
  cardHover: "0 20px 40px rgba(15,23,42,0.35)",
  nav: "0 10px 25px rgba(15,23,42,0.30)",
  soft: "0 4px 12px rgba(15,23,42,0.22)",
  insetGlow: "inset 0 0 0 1px rgba(148,163,184,0.35)",
} as const;

export type ShadowToken = typeof SHADOWS;

