export type FooterLink = {
  label: string;
  href: string;
};

export type FooterLinkGroup = {
  title: string;
  links: readonly FooterLink[];
};

export const footerPrimaryGroups: readonly FooterLinkGroup[] = [
  {
    title: "Live Classes",
    links: [
      { label: "Full Stack Development", href: "#full-stack-development" },
      { label: "Data Science", href: "#data-science" },
      { label: "UI/UX Design Course", href: "#ui-ux-design" },
      { label: "Digital Marketing", href: "#digital-marketing" },
    ],
  },
  {
    title: "Trending Courses",
    links: [
      { label: "Python For Data Science", href: "#python-data-science" },
      { label: "C Programming", href: "#c-programming" },
      { label: "Ethical Hacking", href: "#ethical-hacking" },
      { label: "AWS", href: "#aws" },
      { label: "All Courses", href: "#all-courses" },
    ],
  },
  {
    title: "Self Paced Courses",
    links: [
      { label: "Paid Courses", href: "#paid-courses" },
      { label: "Free Courses", href: "#free-courses" },
    ],
  },
];

export const footerSecondaryGroups: readonly FooterLinkGroup[] = [
  {
    title: "Resources",
    links: [
      { label: "Webinars", href: "#webinars" },
      { label: "Blogs", href: "#blogs" },
      { label: "Rewards & Referrals", href: "#rewards-referrals" },
      { label: "Become An Affiliate", href: "#affiliate" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Refund Policy", href: "#refund-policy" },
      { label: "FAQs", href: "#course-faq-heading" },
      { label: "About Us", href: "#about-us" },
      { label: "Contact Us", href: "#contact-us" },
    ],
  },
];

export const footerSocialLinks = [
  { label: "Facebook", href: "https://www.facebook.com", assetPath: "/assets/footer-facebook.png" },
  { label: "X", href: "https://x.com", assetPath: "/assets/footer-x.png" },
  { label: "Instagram", href: "https://www.instagram.com", assetPath: "/assets/footer-instagram.png" },
  { label: "LinkedIn", href: "https://www.linkedin.com", assetPath: "/assets/footer-linkedin.png" },
  { label: "YouTube", href: "https://www.youtube.com", assetPath: "/assets/footer-youtube.svg" },
  { label: "Telegram", href: "https://t.me", assetPath: "/assets/footer-telegram.png" },
] as const;

export const footerDescription =
  "Velearn, a trusted online education platform, specializes in delivering industry-aligned courses designed by experienced trainers. Since its inception, Velearn has focused on practical learning job-oriented skills, and accessible training for all aspiring tech professionals. With a growing learner community, Velearn continues to support career transformation through quality learning.";
