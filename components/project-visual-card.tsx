import type { ProjectVisual } from "./real-time-projects-data";

interface ProjectVisualCardProps {
  project: ProjectVisual;
  isSelected: boolean;
  onSelect: (projectId: ProjectVisual["id"]) => void;
}

export function ProjectVisualCard({ project, isSelected, onSelect }: ProjectVisualCardProps) {
  return (
    <button
      type="button"
      className={`project-visual-card project-visual-card--${project.id}`}
      aria-label={project.label}
      aria-pressed={isSelected}
      data-project-id={project.id}
      onClick={() => onSelect(project.id)}
    >
      <span className="sr-only">Select {project.label}</span>
    </button>
  );
}
