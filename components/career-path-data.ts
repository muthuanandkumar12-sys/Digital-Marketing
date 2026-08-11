export type CareerPathId = "junior" | "mid-level" | "senior";
export type CareerAccent = "cyan" | "yellow" | "green";

export type CareerPath = {
  id: CareerPathId;
  title: string;
  salary: string;
  description: string;
  accent: CareerAccent;
  glowAsset: string;
  delayMs: number;
};

export const careerPaths: readonly CareerPath[] = [
  {
    id: "junior",
    title: "Junior Digital Marketing Executive",
    salary: "₹3 – 15 LPA",
    description: "Starts building practical experience by supporting campaigns, learning Search Engine Optimization, and using essential AI Tools.",
    accent: "cyan",
    glowAsset: "/assets/career-glow-junior-ref.svg",
    delayMs: 0,
  },
  {
    id: "mid-level",
    title: "Mid-Level Digital Marketing Analyst",
    salary: "₹4 – 18 LPA",
    description: "Improves campaign performance through Marketing Analytics and turns insights into measurable growth.",
    accent: "yellow",
    glowAsset: "/assets/career-glow-mid-ref.svg",
    delayMs: 140,
  },
  {
    id: "senior",
    title: "Senior Digital marketing manager",
    salary: "₹6 – 25 LPA",
    description: "Leads business growth by developing scalable Digital Marketing Strategy and guiding high-impact marketing decisions.",
    accent: "green",
    glowAsset: "/assets/career-glow-senior-ref.svg",
    delayMs: 280,
  },
];
