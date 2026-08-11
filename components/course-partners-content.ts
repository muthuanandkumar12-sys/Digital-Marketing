export type PartnerId = "tech-mahindra" | "accenture" | "infosys" | "wipro" | "tcs";

export type PartnerLogo = {
  id: PartnerId;
  name: string;
  sourceX: number;
};

export type BatchCard = {
  id: "weekday" | "weekend";
  title: string;
  schedule: string;
  duration: readonly string[];
  recordings: string;
  ctaLabel: string;
};

export const partnerLogos: readonly PartnerLogo[] = [
  { id: "tech-mahindra", name: "Tech Mahindra", sourceX: 97.4629 },
  { id: "accenture", name: "Accenture", sourceX: 364.878 },
  { id: "infosys", name: "Infosys", sourceX: 632.292 },
  { id: "wipro", name: "Wipro", sourceX: 899.707 },
  { id: "tcs", name: "Tata Consultancy Services", sourceX: 1167.12 },
];

export const certificateHighlights = [
  {
    title: "Validate Your Achievement",
    description:
      "Earn an industry-recognized professional certificate that proves your hands-on skills in SEO, ads, social, content, and AI marketing, trusted across our online digital marketing courses.",
  },
  {
    title: "Build a Professional Skill Portfolio",
    description:
      "Pair your certificate with real-world case studies and AI-powered workflows, a portfolio that wins interviews and freelance projects.",
  },
  {
    title: "Share Your Success",
    description:
      "Add your certificate to LinkedIn, resume, and freelance profiles, and boost your career in digital marketing instantly.",
  },
] as const;

export const batchCards: readonly BatchCard[] = [
  {
    id: "weekday",
    title: "Weekday Batch",
    schedule: "Monday - Friday",
    duration: ["3 Month / 120 Hours", "(include Doubt Clearing)"],
    recordings: "Session Recordings Included",
    ctaLabel: "Enroll In Weekday Batch",
  },
  {
    id: "weekend",
    title: "Weekend Batch",
    schedule: "Saturday – Sunday",
    duration: ["4 Months / 120 Hours", "(include Doubt Clearing)"],
    recordings: "Session Recordings Included",
    ctaLabel: "Enroll In Weekday Batch",
  },
];

export const selfPacedBenefits = [
  "All recordings + materials",
  "Lifetime access",
  "Certificate of completion",
  "Learn at your own pace",
] as const;

export const feeFeatures = {
  left: [
    "One-Time Payment – No hidden charges",
    "Lifetime Course Access",
    "Live Interactive Classes",
  ],
  right: [
    "Real-Time Hands-On Projects",
    "Portfolio Building & Resume Review",
    "Mock Interviews + Placement Support",
  ],
} as const;

export const enrollmentContent = {
  title: "Enroll Now and Become an AI-Powered Digital Marketer",
  description:
    "Take the next step in your career in digital marketing. Learn live, build real campaigns with AI, and walk away ready to get hired or freelance from day one.",
  enrollLabel: "Enroll Now",
  counselorLabel: "Talk to Counsellors",
} as const;
