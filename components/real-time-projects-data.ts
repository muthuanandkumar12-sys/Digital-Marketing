export type ProjectVisualId = "left" | "overview" | "social" | "right";
export type PlacementCardId = "resume" | "linkedin" | "interviews" | "network";
export type PlacementTone = "green" | "brown" | "red" | "yellow";

export interface ProjectVisual {
  id: ProjectVisualId;
  label: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  imagePath: string;
  alt: string;
}

export interface PlacementCard {
  id: PlacementCardId;
  title: string;
  description: string;
  icon: string;
  iconLabel: string;
  tone: PlacementTone;
}

export const projectVisuals: readonly ProjectVisual[] = [
  { id: "left", label: "Laptop store landing page project" },
  { id: "overview", label: "Marketing analytics dashboard project" },
  { id: "social", label: "Social media growth dashboard project" },
  { id: "right", label: "E-commerce campaign landing page project" },
];

export const testimonials: readonly Testimonial[] = [
  {
    id: "vijay",
    name: "Vijay",
    role: "Digital Marketing Executive",
    quote: "The live projects helped me turn every lesson into work I could confidently show in interviews.",
    imagePath: "/assets/testimonial-vijay.png",
    alt: "Vijay smiling while holding a tablet",
  },
  {
    id: "suriya",
    name: "Suriya",
    role: "Performance Marketing Associate",
    quote: "I finally understood how the channels connect. The mentors made the entire learning path feel practical.",
    imagePath: "/assets/testimonial-suriya.png",
    alt: "Suriya smiling while holding a notebook",
  },
  {
    id: "shalini",
    name: "Shalini",
    role: "Content Marketing Specialist",
    quote: "The portfolio feedback gave me the clarity and confidence to apply for roles I once thought were out of reach.",
    imagePath: "/assets/testimonial-shalini.png",
    alt: "Shalini smiling while holding a portfolio",
  },
  {
    id: "ananya",
    name: "Ananya",
    role: "SEO Analyst",
    quote: "From SEO audits to campaign reporting, I built real skills and a portfolio that made my career switch easier.",
    imagePath: "/assets/testimonial-fourth.png",
    alt: "Ananya smiling while holding books",
  },
];

export const placementCards: readonly PlacementCard[] = [
  {
    id: "resume",
    title: "Resume & Portfolio Review",
    description: "Placement support starts with personalized resume and case study portfolio feedback.",
    icon: "📄",
    iconLabel: "Document",
    tone: "green",
  },
  {
    id: "linkedin",
    title: "LinkedIn Profile Optimization",
    description: "Build a recruiter-ready LinkedIn profile that powers your career in digital marketing.",
    icon: "💼",
    iconLabel: "Briefcase",
    tone: "brown",
  },
  {
    id: "interviews",
    title: "Mock Interviews & Mentorship",
    description: "One-on-one mock interviews with mentors sharing real-world tools and techniques.",
    icon: "🎯",
    iconLabel: "Target",
    tone: "red",
  },
  {
    id: "network",
    title: "Hiring Partner Network",
    description: "Direct introductions to marketing teams hiring our online digital marketing courses graduates.",
    icon: "🤝",
    iconLabel: "Handshake",
    tone: "yellow",
  },
];
