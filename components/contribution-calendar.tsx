"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { ContributionPeriod } from "@/lib/contributions";

const CELL = 10;
const STEP = 13;
const LABEL_HEIGHT = 18;
const DAY_MS = 86_400_000;

const levelClass = [
  "fill-surface",
  "fill-glass/30",
  "fill-glass/50",
  "fill-glass/75",
  "fill-glass",
];

export function ContributionCalendar({
  periods,
}: {
  periods: ContributionPeriod[];
}) {
  const [selected, setSelected] = useState(0);
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const period = periods[selected];

  // On narrow screens the calendar scrolls sideways, so start at the latest days.
  useEffect(() => {
    scroller.current?.scrollTo({ left: scroller.current.scrollWidth });
  }, [selected]);

  const start = Date.parse(period.start);
  const dateOf = (day: number) => new Date(start + day * DAY_MS);
  const offset = dateOf(0).getUTCDay();
  const weekCount = Math.ceil((offset + period.counts.length) / 7);
  const weeks = Array.from({ length: weekCount }, (_, week) =>
    Array.from({ length: 7 }, (_, weekday) => week * 7 + weekday - offset).filter(
      (day) => day >= 0 && day < period.counts.length
    )
  );

  const summary = `${plural(period.total)} in ${
    selected === 0 ? "the last 12 months" : period.label
  }`;

  return (
    <div className="calendar mt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4">
        <p className="text-xl" aria-live="polite">
          {activeDay === null
            ? summary
            : `${plural(period.counts[activeDay])} on ${formatDay(dateOf(activeDay))}`}
        </p>
        <div
          role="group"
          aria-label="Choose a period"
          className="-mx-2 flex flex-wrap"
        >
          {periods.map(({ label }, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={i === selected}
              onClick={() => {
                setSelected(i);
                setActiveDay(null);
              }}
              className="px-2 py-2 text-muted underline-offset-[6px] transition-colors hover:text-ink aria-pressed:font-medium aria-pressed:text-glass aria-pressed:underline aria-pressed:decoration-2"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={scroller}
        tabIndex={0}
        role="region"
        aria-label="Contribution calendar"
        className="mt-6 overflow-x-auto pb-3"
      >
        <svg
          role="img"
          aria-label={summary}
          viewBox={`0 0 ${53 * STEP + CELL} ${LABEL_HEIGHT + 7 * STEP}`}
          className="block w-full min-w-[760px]"
          onPointerOver={(event) => {
            const day = (event.target as SVGElement).dataset.day;
            setActiveDay(day === undefined ? null : Number(day));
          }}
          onPointerLeave={() => setActiveDay(null)}
        >
          {weeks.map((days, week) => {
            const monthStart = days.find((day) => dateOf(day).getUTCDate() === 1);
            return (
              <g key={week} style={{ "--i": week } as CSSProperties}>
                {monthStart !== undefined && (
                  <text x={week * STEP} y={10} className="fill-muted text-[9px]">
                    {dateOf(monthStart).toLocaleDateString("en-GB", {
                      month: "short",
                      timeZone: "UTC",
                    })}
                  </text>
                )}
                {days.map((day) => (
                  <rect
                    key={day}
                    data-day={day}
                    x={week * STEP}
                    y={LABEL_HEIGHT + ((day + offset) % 7) * STEP}
                    width={CELL}
                    height={CELL}
                    rx={2}
                    className={`${levelClass[period.levels[day]]} ${
                      day === activeDay ? "stroke-ink" : ""
                    }`}
                  />
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function plural(count: number) {
  return `${count.toLocaleString("en-US")} contribution${count === 1 ? "" : "s"}`;
}

function formatDay(date: Date) {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
