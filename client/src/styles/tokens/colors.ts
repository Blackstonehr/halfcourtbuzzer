// client/src/styles/tokens/colors.ts

export const COLORS = {
  brand: {
    DEFAULT: "#0F172A", // main deep navy
    soft: "#1E293B",
    strong: "#020617",
  },
  accent: {
    blue: "#3B82F6",
    gold: "#FACC15",
    teal: "#2DD4BF",
  },
  surface: {
    DEFAULT: "#0B1220",
    subtle: "#020617",
    raised: "#111827",
  },
  neutral: {
    50: "#F8FAFC",
    100: "#F1F5F9",
    200: "#E2E8F0",
    300: "#CBD5E1",
    400: "#94A3B8",
    500: "#64748B",
    600: "#475569",
    700: "#334155",
    800: "#1E293B",
    900: "#0F172A",
  },
  state: {
    success: "#22C55E",
    warning: "#EAB308",
    danger: "#EF4444",
    info: "#0EA5E9",
  },
} as const;

export type ColorToken = typeof COLORS;

