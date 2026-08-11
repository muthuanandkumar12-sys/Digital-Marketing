import type { CSSProperties } from "react";
import type { CareerPath } from "./career-path-data";

type CareerPathCardProps = {
  careerPath: CareerPath;
  isVisible: boolean;
  index: number;
};

export function CareerPathCard({ careerPath, isVisible, index }: CareerPathCardProps) {
  return (
    <article
      className={`career-card career-card--${careerPath.id} career-card--${careerPath.accent} ${isVisible ? "is-visible" : ""}`}
      style={{ "--career-card-index": index, "--career-card-delay": `${careerPath.delayMs}ms` } as CSSProperties}
    >
      <h3 className="career-card__title">{careerPath.title}</h3>
      <div className="career-card__body">
        <p className="career-card__salary">{careerPath.salary}</p>
        <p className="career-card__description">{careerPath.description}</p>
        <span
          aria-hidden="true"
          className="career-card__glow"
          style={{ "--career-glow-source": `url(${careerPath.glowAsset})` } as CSSProperties}
        />
      </div>
    </article>
  );
}
