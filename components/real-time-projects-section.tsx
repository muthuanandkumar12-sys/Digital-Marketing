"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PlacementSupportStack } from "./placement-support-stack";
import { ProjectVisualCard } from "./project-visual-card";
import {
  placementCards,
  projectVisuals,
  testimonials,
  type ProjectVisualId,
} from "./real-time-projects-data";
import { TestimonialMarquee } from "./testimonial-marquee";

export function RealTimeProjectsSection() {
  const [selectedProjectId, setSelectedProjectId] = useState<ProjectVisualId | null>(null);
  const artboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && !artboardRef.current?.contains(target)) {
        setSelectedProjectId(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProjectId(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <section className="real-time-projects-section" aria-labelledby="real-time-projects-heading">
      <svg
        viewBox="0 0 1401 1223.4206"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="real-time-projects__background"
      >
        <use href="/assets/real-time-projects-bg.svg#Ve" />
      </svg>

      <div className="real-time-projects__content">
        <h2 id="real-time-projects-heading" className="real-time-projects__heading">
          Real-Time Projects You&apos;ll Build in This Course
        </h2>

        <div
          ref={artboardRef}
          className={`real-time-projects__artboard ${selectedProjectId ? "is-selected" : ""}`}
          data-selected={selectedProjectId ?? undefined}
          aria-label="Interactive real-time project examples"
        >
          <Image
            src="/assets/real-time-projects-art.svg"
            alt="Four digital marketing project screens: a landing page, analytics overview, social growth dashboard, and ecommerce campaign page"
            width={769}
            height={452}
            priority
            className="real-time-projects__art"
          />
          <div className="real-time-projects__visuals" role="group" aria-label="Choose a project screen to highlight">
            {projectVisuals.map((project) => (
              <ProjectVisualCard
                key={project.id}
                project={project}
                isSelected={selectedProjectId === project.id}
                onSelect={setSelectedProjectId}
              />
            ))}
          </div>
        </div>

        <h2 className="real-time-projects__rating-heading">
          Rated Among the Best Online Digital Marketing Courses
        </h2>
        <TestimonialMarquee testimonials={testimonials} />

        <div className="real-time-projects__placement">
          <h2 className="real-time-projects__placement-heading">
            Get Hired With Our Digital Marketing <span>Course Online</span>
            <br />
            <span>With Placement</span>
          </h2>
          <PlacementSupportStack cards={placementCards} />
        </div>
      </div>
    </section>
  );
}
