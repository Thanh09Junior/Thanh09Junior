/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

"use client";

import { useCallback, useRef, useState } from "react";
import { WORKFLOW_STAGES } from "@/lib/site-data";

export function OperatingLoop() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      let nextIndex: number | null = null;
      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % WORKFLOW_STAGES.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex =
          (index - 1 + WORKFLOW_STAGES.length) % WORKFLOW_STAGES.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = WORKFLOW_STAGES.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        setActiveIndex(nextIndex);
        tabRefs.current[nextIndex]?.focus();
      }
    },
    [],
  );

  return (
    <div className="flex flex-col gap-8">
      <div
        role="tablist"
        aria-label="Six-stage AIDD operating loop"
        className="grid grid-cols-2 border-t border-l border-hairline sm:grid-cols-3 lg:grid-cols-6"
      >
        {WORKFLOW_STAGES.map((stage, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={stage.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`stage-tab-${stage.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`stage-panel-${stage.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`group flex min-h-14 flex-col items-start justify-between gap-1 border-r border-b border-hairline px-4 py-3.5 text-left transition-colors duration-180 cursor-pointer ${
                isSelected
                  ? "bg-surface text-ink-primary"
                  : "bg-canvas text-ink-secondary hover:bg-surface/60 hover:text-ink-primary"
              }`}
            >
              <span
                className={`text-xs font-semibold tabular-nums ${
                  isSelected ? "text-accent" : "text-ink-muted"
                }`}
              >
                {stage.index}
              </span>
              <span className="text-sm font-semibold tracking-tight">
                {stage.name}
              </span>
              <span
                aria-hidden="true"
                className={`mt-1 h-0.5 w-full transition-colors duration-180 ${
                  isSelected ? "bg-accent" : "bg-transparent"
                }`}
              />
            </button>
          );
        })}
      </div>

      {WORKFLOW_STAGES.map((stage, index) => {
        const isSelected = index === activeIndex;
        return (
          <div
            key={stage.id}
            id={`stage-panel-${stage.id}`}
            role="tabpanel"
            aria-labelledby={`stage-tab-${stage.id}`}
            hidden={!isSelected}
            tabIndex={0}
            className="grid grid-cols-1 gap-8 border border-hairline bg-surface/50 p-6 transition-colors duration-180 sm:p-8 lg:grid-cols-12"
          >
            <div className="flex flex-col gap-3 lg:col-span-7">
              <div className="flex items-baseline gap-3">
                <span className="text-sm font-semibold tabular-nums text-accent">
                  {stage.index}
                </span>
                <h3 className="text-xl font-semibold tracking-tight text-ink-primary">
                  {stage.name}
                </h3>
              </div>
              <p className="max-w-[62ch] text-base leading-relaxed text-ink-secondary">
                {stage.contract}
              </p>
            </div>

            <dl className="flex flex-col gap-4 border-t border-hairline pt-6 text-sm lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div className="flex flex-col gap-1">
                <dt className="font-semibold text-ink-primary">Owner</dt>
                <dd className="text-ink-secondary">{stage.owner}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-semibold text-ink-primary">
                  Exit criterion
                </dt>
                <dd className="text-ink-secondary">{stage.exitRule}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-semibold text-ink-primary">
                  Safety invariant
                </dt>
                <dd className="text-ink-secondary">{stage.safetyInvariant}</dd>
              </div>
            </dl>
          </div>
        );
      })}
    </div>
  );
}
