// client/src/styles/tokens/typography.ts

export const TYPOGRAPHY = {
  fonts: {
    sans: ["system-ui", "ui-sans-serif", "Inter", "sans-serif"],
  },
  heading: {
    hero: {
      base: "text-4xl",
      md: "md:text-5xl",
      lg: "lg:text-6xl",
      xl: "xl:text-7xl",
    },
    section: {
      base: "text-2xl",
      md: "md:text-3xl",
      lg: "lg:text-4xl",
    },
  },
  body: {
    base: "text-base",
    md: "md:text-lg",
  },
} as const;

export type TypographyToken = typeof TYPOGRAPHY;

