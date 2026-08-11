import type { PlacementCard } from "./real-time-projects-data";

interface PlacementSupportStackProps {
  cards: readonly PlacementCard[];
}

export function PlacementSupportStack({ cards }: PlacementSupportStackProps) {
  return (
    <div className="placement-support" role="list" aria-label="Placement support benefits">
      {cards.map((card) => (
        <article
          key={card.id}
          className={`placement-support__card placement-support__card--${card.tone}`}
          tabIndex={0}
          role="listitem"
          aria-label={`${card.title}. ${card.description}`}
        >
          <span className="placement-support__icon" role="img" aria-label={card.iconLabel}>
            {card.icon}
          </span>
          <div className="placement-support__copy">
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
