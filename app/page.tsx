import { CourseHero } from "@/components/course-hero";
import { SkillsToolsSection } from "@/components/skills-tools-section";
import { CourseStats } from "@/components/course-stats";
import { CurriculumSection } from "@/components/curriculum-section";
import { CareerPathsSection } from "@/components/career-paths-section";
import { TransformCareerSection } from "@/components/transform-career-section";
import { WhyAiCareerSection } from "@/components/why-ai-career-section";
import { RealTimeProjectsSection } from "@/components/real-time-projects-section";
import { CoursePartnersSection } from "@/components/course-partners-section";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <main>
      <CourseHero />
      <CourseStats />
      <WhyAiCareerSection />
      <SkillsToolsSection />
      <CurriculumSection />
      <CareerPathsSection />
      <TransformCareerSection />
      <RealTimeProjectsSection />
      <CoursePartnersSection />
      <SiteFooter />
    </main>
  );
}
