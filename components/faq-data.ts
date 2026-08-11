export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: readonly FaqItem[] = [
  {
    question: "Who is this digital marketing course for?",
    answer:
      "The course is designed for beginners, career switchers, freelancers, and working professionals who want practical digital marketing skills with AI-powered workflows.",
  },
  {
    question: "Will I receive a certificate after completing the course?",
    answer:
      "Yes. Learners who complete the course receive a professional certificate that can be added to their resume, LinkedIn profile, and freelance portfolio.",
  },
  {
    question: "Are live sessions recorded?",
    answer:
      "Yes. Session recordings are included, so you can revisit lessons and catch up whenever you need to.",
  },
  {
    question: "Do you provide placement and career support?",
    answer:
      "The course includes portfolio guidance, resume review, mock interviews, and placement support to help you move toward your next opportunity.",
  },
  {
    question: "Can I learn at my own pace?",
    answer:
      "Yes. The self-paced option includes the recorded course, lifetime access, course materials, and a certificate of completion.",
  },
] as const;
