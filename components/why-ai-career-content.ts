export type WhyAiFeatureId =
  | "fastest-growing"
  | "business-growth"
  | "hiring-boom"
  | "ai-experience"
  | "strategy-shift";

export type WhyAiIconId = "x" | "linkedin" | "pinterest" | "instagram" | "youtube";

export type WhyAiFeature = {
  id: WhyAiFeatureId;
  text: string;
  iconId: WhyAiIconId;
  x: number;
  y: number;
  width: number;
  height: number;
  textWidth: number;
};

export const whyAiFeatures: readonly WhyAiFeature[] = [
  {
    id: "fastest-growing",
    text: "One of the fastest-growing career fields today",
    iconId: "x",
    x: 106,
    y: 251,
    width: 255,
    height: 89,
    textWidth: 216,
  },
  {
    id: "business-growth",
    text: "Every business needs digital marketers to grow online",
    iconId: "linkedin",
    x: 432,
    y: 251,
    width: 255,
    height: 89,
    textWidth: 204,
  },
  {
    id: "hiring-boom",
    text: "Hiring booming across SEO, ads, social, and email",
    iconId: "pinterest",
    x: 759,
    y: 251,
    width: 255,
    height: 89,
    textWidth: 196,
  },
  {
    id: "ai-experience",
    text: "Companies prefer marketers with AI tools experience",
    iconId: "instagram",
    x: 106,
    y: 386,
    width: 255,
    height: 88,
    textWidth: 212,
  },
  {
    id: "strategy-shift",
    text: "AI is rewriting how marketing strategies are built",
    iconId: "youtube",
    x: 432,
    y: 386,
    width: 255,
    height: 88,
    textWidth: 210,
  },
] as const;

export type WhyAiIconMask = {
  id: WhyAiIconId;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  glow: string;
};

export const whyAiIconMasks: readonly WhyAiIconMask[] = [
  { id: "x", x: 736, y: 456, width: 81, height: 81, rotation: 0, glow: "#11b0ff" },
  { id: "linkedin", x: 813, y: 408, width: 142, height: 130, rotation: 27.0883, glow: "#1275b1" },
  { id: "pinterest", x: 953, y: 387, width: 152, height: 152, rotation: 0, glow: "#fc0d1b" },
  { id: "instagram", x: 1098, y: 311, width: 123, height: 126, rotation: 21.6972, glow: "#e2425c" },
  { id: "youtube", x: 1217, y: 348, width: 190, height: 190, rotation: 0, glow: "#fc0d1b" },
] as const;
