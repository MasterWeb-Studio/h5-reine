// Bu dosya scaffolder tarafından üretilir — elle düzenleme.
export const designTokens = {
  "colors": {
    "primary": "#C87A6F",
    "secondary": "#2B2420",
    "accent": "#E8A598",
    "background": "#FAF6F3",
    "foreground": "#2B2420",
    "muted": "#8A7F79",
    "border": "#E8DDD6"
  },
  "typography": {
    "headingFont": "Fraunces",
    "bodyFont": "Inter",
    "headingWeight": 400,
    "bodyWeight": 400,
    "scale": "spacious"
  },
  "layout": {
    "style": "editorial",
    "radius": "sm",
    "density": "airy",
    "containerWidth": "normal"
  },
  "mood": [
    "feminine",
    "refined",
    "calm",
    "boutique",
    "timeless"
  ]
} as const;

export type DesignTokensShape = typeof designTokens;
