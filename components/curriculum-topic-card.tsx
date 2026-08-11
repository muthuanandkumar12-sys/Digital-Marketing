import type { CurriculumTopic } from "./curriculum-data";

type CurriculumTopicCardProps = {
  side: "left" | "right";
  topics: readonly CurriculumTopic[];
  selectedTopicId: string;
  selectedRelatedTopicId: string;
  onTopicSelect?: (topicId: string) => void;
};

export function CurriculumTopicCard({ side, topics, selectedTopicId, selectedRelatedTopicId, onTopicSelect }: CurriculumTopicCardProps) {
  const isLeft = side === "left";

  return (
    <div className={`curriculum-topic-card curriculum-topic-card--${side} w-full rounded-[22px] bg-(--color-curriculum-card) px-7 py-5 backdrop-blur-sm sm:px-9 sm:py-6`}>
      <ul className="grid gap-0.5" aria-label={isLeft ? "Curriculum topics" : "Related module topics"}>
        {topics.map((topic) => {
          const isSelected = isLeft ? topic.id === selectedTopicId : topic.id === selectedRelatedTopicId;

          return (
            <li key={topic.id}>
              {isLeft ? (
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onTopicSelect?.(topic.id)}
                  className={`curriculum-topic-row curriculum-topic-row--button w-full rounded-md px-2 py-1 text-left text-[13.06px] font-normal leading-[24px] text-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--color-curriculum-cyan) ${isSelected ? "bg-white/65 font-medium" : "hover:bg-white/40"}`}
                >
                  <span aria-hidden="true" className="mr-2">•</span>
                  {topic.label}
                </button>
              ) : (
                <span
                  id={`curriculum-topic-${topic.id}`}
                  className={`curriculum-topic-row block rounded-md px-2 py-1 text-[13.06px] font-normal leading-[24px] text-black transition-colors ${isSelected ? "bg-white/70 font-medium ring-1 ring-(--color-curriculum-cyan)/40" : ""}`}
                >
                  <span aria-hidden="true" className="mr-2">•</span>
                  {topic.label}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
