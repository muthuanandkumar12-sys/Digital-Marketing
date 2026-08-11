export type NavItem = {
  label: string;
  href: string;
  hasMenu?: boolean;
};

export type LeadFormValues = {
  name: string;
  phone: string;
  email: string;
};

export type LeadFormStatus = "idle" | "submitting" | "sent" | "error";

export const navigationItems: readonly NavItem[] = [
  { label: "Recorded Courses", href: "#recorded-courses" },
  { label: "Live Courses", href: "#live-courses" },
  { label: "Practice", href: "#practice", hasMenu: true },
  { label: "Resources", href: "#resources", hasMenu: true },
];

export const courseContent = {
  title: [
    { text: "Live ", accent: false },
    { text: "Digital Marketing", accent: true },
    { text: " Online Course with AI Integration", accent: false },
  ],
  description:
    "Learn Digital Marketing through live online sessions with AI-powered tools, real projects, and mentor guidance. The course covers SEO, Social Media Marketing, Google Ads, Content Marketing, and Analytics.",
  breadcrumbs: ["Home", "Recorded courses", "Digital Marketing"],
  batchNotice: "Next Batch starts 15 June 2026 only 5 seats Remaining",
  form: {
    title: "Join the next batch",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "phone", label: "Phone Number", type: "tel" },
      { name: "email", label: "Email", type: "email" },
    ],
  },
} as const;
