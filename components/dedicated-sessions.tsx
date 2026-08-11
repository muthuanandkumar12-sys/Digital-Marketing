"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import type { SessionCard } from "./curriculum-data";

type DedicatedSessionsProps = {
  cards: readonly SessionCard[];
};

export function DedicatedSessions({ cards }: DedicatedSessionsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="dedicated-sessions-heading" className="dedicated-sessions">
      <h2 id="dedicated-sessions-heading" className="dedicated-sessions__heading mx-auto max-w-[1047px] text-center font-body text-[clamp(1.25rem,2.62vw,37.34px)] font-semibold leading-[1.17] text-black">
        Dedicated Sessions in Our Digital Marketing With AI Course
      </h2>
      <div
        ref={trackRef}
        className={`dedicated-sessions__track mt-7 overflow-x-auto pb-2 px-5 sm:mt-8 ${isVisible ? "is-visible" : ""}`}
        tabIndex={0}
        aria-label="Dedicated digital marketing sessions"
      >
        <div className="dedicated-sessions__cards">
          {cards.map((card, index) => (
            <div key={card.id} className={`dedicated-session-column dedicated-session-column--${card.offset}`}>
              <article
                className={`dedicated-session-card dedicated-session-card--${card.height}`}
                style={{ "--session-index": index } as CSSProperties}
              >
                <h3 className="dedicated-session-card__title">{card.title}</h3>
                <p className="dedicated-session-card__description">{card.description}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="curriculum-scrollbar mx-auto mt-8 h-3 w-[min(716px,calc(100%-48px))] rounded-(--radius-curriculum-scroll) bg-(--color-curriculum-scroll-track)">
        <div className="mx-auto h-3 w-[27.5%] rounded-(--radius-curriculum-scroll) bg-(--color-curriculum-scroll-thumb)" />
      </div>
    </section>
  );
}
