"use client";

import { useId, useState } from "react";

/**
 * D2's tab row: small mono labels on a hairline, the open one darker and
 * underlined. Each tab swaps the panel below it; every panel is rendered
 * on the server and only shown or hidden here.
 */
export function Tabs({
  tabs,
  label,
  className = "",
}: {
  tabs: { label: string; icon?: React.ReactNode; panel: React.ReactNode }[];
  /** What the tabs choose between, for screen readers. */
  label: string;
  className?: string;
}) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className="-mx-(--spacing-inset) flex gap-x-[2.4rem] overflow-x-auto border-b border-ink/20 px-inset [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0"
      >
        {tabs.map((tab, index) => {
          const selected = index === open;
          return (
            <button
              key={tab.label}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${id}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setOpen(index)}
              onKeyDown={(event) => {
                const step =
                  event.key === "ArrowRight"
                    ? 1
                    : event.key === "ArrowLeft"
                      ? -1
                      : 0;
                if (!step) return;
                event.preventDefault();
                const next = (index + step + tabs.length) % tabs.length;
                setOpen(next);
                document.getElementById(`${id}-tab-${next}`)?.focus();
              }}
              className={`relative flex shrink-0 cursor-pointer items-center gap-[0.55rem] py-[1rem] font-mono text-label tracking-mono whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:transition-colors ${
                selected
                  ? "font-medium text-ink-strong after:bg-ink-strong"
                  : "text-ink/60 after:bg-transparent hover:text-ink-strong"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={index !== open}
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
