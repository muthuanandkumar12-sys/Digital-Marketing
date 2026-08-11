"use client";

import Image from "next/image";
import { KeyboardEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CurriculumModule, CurriculumModuleId } from "./curriculum-data";

type CurriculumTabsProps = {
  modules: readonly CurriculumModule[];
  activeModuleId: CurriculumModuleId;
  onModuleChange: (moduleId: CurriculumModuleId) => void;
};

export function CurriculumTabs({ modules, activeModuleId, onModuleChange }: CurriculumTabsProps) {
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [arrowOffset, setArrowOffset] = useState(0);
  const activeIndex = Math.max(0, modules.findIndex((module) => module.id === activeModuleId));

  const measureArrow = useCallback(() => {
    const tablist = tablistRef.current;
    const activeTab = tabRefs.current[activeIndex];

    if (!tablist || !activeTab) {
      return;
    }

    const tablistRect = tablist.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
    setArrowOffset(tabRect.left - tablistRect.left + tabRect.width / 2);
  }, [activeIndex]);

  useLayoutEffect(() => {
    measureArrow();
  }, [measureArrow, modules.length]);

  useEffect(() => {
    const tablist = tablistRef.current;
    if (!tablist) {
      return;
    }

    const resizeObserver = new ResizeObserver(measureArrow);
    resizeObserver.observe(tablist);
    window.addEventListener("resize", measureArrow);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measureArrow);
    };
  }, [measureArrow]);

  function selectTab(index: number) {
    const nextModule = modules[index];
    if (!nextModule) {
      return;
    }

    onModuleChange(nextModule.id);
    window.requestAnimationFrame(() => tabRefs.current[index]?.focus());
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % modules.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + modules.length) % modules.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = modules.length - 1;
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectTab(index);
      return;
    } else {
      return;
    }

    event.preventDefault();
    selectTab(nextIndex);
  }

  return (
    <div className="curriculum-tabs__viewport mx-auto max-w-full overflow-x-auto">
      <div ref={tablistRef} className="curriculum-tabs relative mx-auto flex w-max min-w-full items-center justify-center rounded-(--radius-curriculum-tab) bg-(--color-curriculum-black) px-2 py-1.5 sm:min-w-0" role="tablist" aria-label="Curriculum modules">
        {modules.map((module, index) => {
          const isActive = module.id === activeModuleId;

          return (
            <button
              key={module.id}
              ref={(element) => { tabRefs.current[index] = element; }}
              id={`curriculum-tab-${module.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="curriculum-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectTab(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className="curriculum-tab relative whitespace-nowrap border-r border-white/[0.58] px-2.5 text-[15.05px] font-medium tracking-[-0.45px] text-white last:border-r-0 focus-visible:z-[1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-curriculum-cyan) sm:px-3"
            >
              {module.label}
            </button>
          );
        })}
        <Image
          src="/assets/curriculum-tab-arrow-ref.svg"
          alt=""
          width={32}
          height={32}
          aria-hidden="true"
          className="curriculum-tab-arrow pointer-events-none absolute top-[28px] z-[2] h-8 w-8 -translate-x-1/2"
          style={{ left: arrowOffset }}
        />
      </div>
    </div>
  );
}
