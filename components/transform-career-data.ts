export type TransformCareerIllustrationId =
  | "trainer"
  | "resume"
  | "projects"
  | "rocket"
  | "free-career"
  | "placement";

type IllustrationAssetSource = "figma" | "approved-reuse";

type TransformCareerIllustration = {
  id: TransformCareerIllustrationId;
  assetPath: string;
  assetSource: IllustrationAssetSource;
  alt: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

export const transformCareerIllustrations: readonly TransformCareerIllustration[] = [
  {
    id: "trainer",
    assetPath: "/assets/career-discussion.png",
    assetSource: "approved-reuse",
    alt: "Career discussion with a digital marketing mentor",
    x: 224,
    y: 385,
    width: 190,
    height: 88,
  },
  {
    id: "resume",
    assetPath: "/assets/transform-career-resume.png",
    assetSource: "figma",
    alt: "Resume and portfolio building illustration",
    x: 687,
    y: 295,
    width: 192,
    height: 159,
  },
  {
    id: "projects",
    assetPath: "/assets/transform-career-projects.png",
    assetSource: "figma",
    alt: "Hands-on digital marketing projects and practice illustration",
    x: 588,
    y: 542,
    width: 197,
    height: 206,
  },
  {
    id: "rocket",
    assetPath: "/assets/transform-career-rocket.png",
    assetSource: "figma",
    alt: "Rocket representing digital marketing career growth",
    x: 1007,
    y: 154,
    width: 325,
    height: 278,
  },
  {
    id: "free-career",
    assetPath: "/assets/transform-career-free-career.png",
    assetSource: "figma",
    alt: "Free career discussion illustration",
    x: 139,
    y: 617,
    width: 203,
    height: 196,
  },
  {
    id: "placement",
    assetPath: "/assets/transform-career-placement.png",
    assetSource: "figma",
    alt: "End-to-end placement support illustration",
    x: 949,
    y: 455,
    width: 199,
    height: 214,
  },
] as const;

export type { TransformCareerIllustration };
