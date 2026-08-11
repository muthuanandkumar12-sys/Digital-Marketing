"use client";

import { careerPaths, type CareerPath } from "./career-path-data";
import { CareerGlobe } from "./career-globe";
import { CareerPathCard } from "./career-path-card";
import { useInViewOnce } from "./use-in-view-once";

type CareerPathsSectionProps = {
  paths?: readonly CareerPath[];
};

export function CareerPathsSection({ paths = careerPaths }: CareerPathsSectionProps) {
  const { elementRef: cardsRef, isInView: cardsVisible } = useInViewOnce<HTMLDivElement>(0.2);

  return (
    <section className="career-section relative mx-auto mt-8 min-h-[760px] w-full overflow-hidden rounded-[43px] border-[11px] border-white sm:mt-12 xl:mt-16" aria-labelledby="career-paths-heading">
      <svg viewBox="0 0 1424 760" preserveAspectRatio="none" aria-hidden="true" className="career-section__background absolute inset-0 h-full w-full">
        <use href="/assets/career-bg-ref.svg#Mask%20group" />
      </svg>

      <div className="career-section__content relative z-[1] h-full min-h-[738px]">
        <h2 id="career-paths-heading" className="mx-auto max-w-[1047px] px-5 pt-[33px] text-center font-display text-[clamp(2rem,2.62vw,37.34px)] font-bold leading-[43.65px] text-white">
          Top Career Paths Through Our Online <span className="text-(--color-career-cyan)">Digital Marketing Courses</span>
        </h2>

        <div className="career-section__visual" aria-hidden="true">
          <CareerGlobe />
        </div>

        <div ref={cardsRef} className={`career-cards ${cardsVisible ? "is-visible" : ""}`} aria-label="Career paths">
          {paths.map((careerPath, index) => (
            <CareerPathCard key={careerPath.id} careerPath={careerPath} isVisible={cardsVisible} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
