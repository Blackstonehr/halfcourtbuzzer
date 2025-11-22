// client/src/styles/tokens/gradients.ts

export const GRADIENTS = {
  hero:
    "linear-gradient(135deg, rgba(15,23,42,1) 0%, rgba(15,23,42,0.92) 40%, rgba(15,23,42,0.75) 100%)",
  heroSoft:
    "radial-gradient(circle at top left, rgba(56,189,248,0.25), transparent 55%), radial-gradient(circle at bottom right, rgba(250,204,21,0.35), transparent 60%)",
  card:
    "linear-gradient(145deg, rgba(15,23,42,1), rgba(15,23,42,0.94), rgba(15,23,42,0.98))",
  pill:
    "linear-gradient(90deg, rgba(59,130,246,0.25), rgba(59,130,246,0.05))",
  goldSheen:
    "linear-gradient(120deg, #E8C547 0%, #FACC15 40%, #E8C547 100%)",
} as const;

export type GradientToken = typeof GRADIENTS;

