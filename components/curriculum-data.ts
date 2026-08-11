export type CurriculumModuleId = "all" | "foundations" | "channels" | "ai-sessions" | "projects";

export type CurriculumTopic = {
  id: string;
  label: string;
  relatedTopicId: string;
};

export type CurriculumModule = {
  id: CurriculumModuleId;
  label: string;
  leftTopics: readonly CurriculumTopic[];
  rightTopics: readonly CurriculumTopic[];
};

export type SessionCard = {
  id: string;
  title: string;
  description: string;
  offset: "top" | "middle";
  height: "short" | "tall";
};

const allRightTopics: readonly CurriculumTopic[] = [
  { id: "what-is-digital-marketing", label: "What digital marketing is", relatedTopicId: "digital-marketing-foundations" },
  { id: "understanding-customer", label: "Understanding your customer", relatedTopicId: "website-wordpress" },
  { id: "why-brands-go-digital", label: "Why brands go digital", relatedTopicId: "seo-on-page" },
  { id: "choosing-right-channel", label: "Choosing the right channel", relatedTopicId: "seo-off-page" },
  { id: "how-channels-connect", label: "How channels connect", relatedTopicId: "google-ads-search" },
  { id: "marketing-numbers", label: "Marketing numbers that matter", relatedTopicId: "google-ads-advanced" },
  { id: "studying-competitors", label: "Studying your competitors", relatedTopicId: "social-media-marketing" },
  { id: "building-marketing-strategy", label: "Building a marketing strategy", relatedTopicId: "content-copywriting" },
  { id: "google-workspace", label: "Google Workspace + Chrome tools", relatedTopicId: "google-analytics" },
  { id: "ai-lab-basics", label: "AI Lab: ChatGPT, Gemini & Copilot basics", relatedTopicId: "ecommerce-affiliate" },
];

const allLeftTopics: readonly CurriculumTopic[] = [
  { id: "digital-marketing-foundations", label: "Digital Marketing Foundations", relatedTopicId: "what-is-digital-marketing" },
  { id: "website-wordpress", label: "Website & WordPress", relatedTopicId: "understanding-customer" },
  { id: "seo-on-page", label: "SEO On-Page & Keyword Research", relatedTopicId: "why-brands-go-digital" },
  { id: "seo-off-page", label: "SEO Off-Page & Technical SEO", relatedTopicId: "choosing-right-channel" },
  { id: "google-ads-search", label: "Google Ads: Search & Display", relatedTopicId: "how-channels-connect" },
  { id: "google-ads-advanced", label: "Google Ads: Advanced & Automation", relatedTopicId: "marketing-numbers" },
  { id: "social-media-marketing", label: "Social Media Marketing", relatedTopicId: "studying-competitors" },
  { id: "content-copywriting", label: "Content, Copywriting & Email Marketing", relatedTopicId: "building-marketing-strategy" },
  { id: "google-analytics", label: "Google Analytics 4 & Looker Studio", relatedTopicId: "google-workspace" },
  { id: "ecommerce-affiliate", label: "E-Commerce & Affiliate Marketing", relatedTopicId: "ai-lab-basics" },
  { id: "ai-strategy", label: "AI Strategy, CRO & Omnichannel", relatedTopicId: "ai-lab-basics" },
  { id: "freelancing-capstone", label: "Freelancing, Portfolio & Capstone", relatedTopicId: "building-marketing-strategy" },
];

const createModule = (
  id: CurriculumModuleId,
  label: string,
  leftTopics: readonly CurriculumTopic[],
  rightTopics: readonly CurriculumTopic[] = allRightTopics,
): CurriculumModule => ({ id, label, leftTopics, rightTopics });

export const curriculumModules: readonly CurriculumModule[] = [
  createModule("all", "All Modules (12)", allLeftTopics),
  createModule("foundations", "Marketing Foundations (6)", allLeftTopics.slice(0, 6), allRightTopics.slice(0, 6)),
  createModule("channels", "Channels & Career(6)", allLeftTopics.slice(6), allRightTopics.slice(4, 10)),
  createModule("ai-sessions", "AI Sessions (12)", allLeftTopics.slice(0, 6).concat(allLeftTopics.slice(8)), allRightTopics.slice(0, 6).concat(allRightTopics.slice(8))),
  createModule("projects", "Projects (12)", allLeftTopics, allRightTopics),
];

export const sessionCards: readonly SessionCard[] = [
  { id: "ai-foundations", title: "AI Foundations", description: "Get hands-on with ChatGPT, Gemini, and Copilot, the foundational AI tools for digital marketing research, strategy, and campaign analysis.", offset: "top", height: "tall" },
  { id: "ai-websites", title: "AI for Websites", description: "Use AI to write landing page copy, build pages with Divi AI, and understand user behaviour.", offset: "middle", height: "short" },
  { id: "ai-seo-tools", title: "AI SEO Tools", description: "Speed up content and technical SEO with SurferSEO, Frase, NeuronWriter, and ChatGPT.", offset: "top", height: "short" },
  { id: "ai-technical-seo", title: "AI Technical SEO", description: "Generate structure data and improve site architecture using ChatGPT and AI workflows.", offset: "middle", height: "short" },
  { id: "ai-google-ads", title: "AI Google Ads", description: "Build Performance Max creatives, ad smart bidding, and search the right target audience with AI.", offset: "top", height: "tall" },
  { id: "ai-ads-automation", title: "AI Ads Automation", description: "Automate Google Ads scripts and templates for faster data analysis on search terms and bids.", offset: "middle", height: "short" },
];

export const curriculumDescription =
  "Our 90-day curriculum covers every essential channel of modern digital marketing, from our WordPress online course and SEO course online modules to Google Ads, social media, and AI-integrated workflows. Every module is hands-on, project-based, and built on real-world case studies so you build practical skills you can use from day one.";
