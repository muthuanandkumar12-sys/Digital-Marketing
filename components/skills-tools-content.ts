export type SkillGlow = "lime" | "red" | "blue" | "green" | "magenta" | "amber" | "purple";
export type SkillRow = "top" | "middle" | "bottom";

export type SkillPillData = {
  id: string;
  label: string;
  glow: SkillGlow;
  color: string;
  glowAsset: string;
  row: SkillRow;
};

const glowAssets: Record<SkillGlow, string> = {
  lime: "/assets/glow-lime.svg",
  red: "/assets/glow-red.svg",
  blue: "/assets/glow-blue.svg",
  green: "/assets/glow-green.svg",
  magenta: "/assets/glow-magenta.svg",
  amber: "/assets/glow-amber.svg",
  purple: "/assets/glow-purple.svg",
};

const skill = (
  id: string,
  label: string,
  glow: SkillGlow,
  color: string,
  row: SkillRow,
): SkillPillData => ({ id, label, glow, color, row, glowAsset: glowAssets[glow] });

export const skills = [
  skill("seo", "SEO (Search Engine Optimization)", "lime", "#78ff00", "top"),
  skill("google-ads", "Google Ads and paid campaigns", "red", "#ff0000", "top"),
  skill("meta-ads", "Meta Ads (Facebook & Instagram)", "green", "#55ff00", "top"),
  skill("social-growth", "Social media growth and content", "amber", "#ffa100", "top"),
  skill("copywriting", "Copywriting and content marketing", "blue", "#005dff", "middle"),
  skill("email-marketing", "Email marketing and automation", "magenta", "#ff0099", "middle"),
  skill("wordpress", "WordPress website building", "purple", "#57309c", "middle"),
  skill("analytics", "Google Analytics and CRO", "amber", "#ffae00", "bottom"),
  skill("ai-workflows", "AI-powered marketing workflows", "green", "#00ff88", "bottom"),
] as const;

export const skillRows = {
  top: skills.filter((item) => item.row === "top"),
  middle: skills.filter((item) => item.row === "middle"),
  bottom: skills.filter((item) => item.row === "bottom"),
} as const;
