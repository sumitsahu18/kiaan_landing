"use client";

import React, { useState } from "react";
import { FadeInUp } from "./MotionPrimitives";

const PRODUCTIVITY_COMPARISON = [
  { day: "Mon", productive: 148, unproductive: 14, neutral: 26 },
  { day: "Tue", productive: 162, unproductive: 11, neutral: 22 },
  { day: "Wed", productive: 171, unproductive: 9, neutral: 21 },
  { day: "Thu", productive: 158, unproductive: 13, neutral: 24 },
  { day: "Fri", productive: 152, unproductive: 16, neutral: 28 },
];

const WORKLOAD_TREND = [
  { hour: "09:00", activity: 78, focus: 74 },
  { hour: "11:00", activity: 92, focus: 89 },
  { hour: "13:00", activity: 64, focus: 58 },
  { hour: "15:00", activity: 88, focus: 85 },
  { hour: "17:00", activity: 71, focus: 67 },
];

function GroupedBarChart() {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const maxVal = 180;
  const ticks = [180, 135, 90, 45, 0];
  const active = hoverIdx !== null ? PRODUCTIVITY_COMPARISON[hoverIdx] : null;

  return (
    <div onMouseLeave={() => setHoverIdx(null)}>
      <div className="relative flex h-64 items-end pl-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex flex-col justify-between pb-6">
          {ticks.map((t) => (
            <div key={t} className="flex items-center gap-2">
              <span className="w-8 text-right font-mono text-[11px] text-[#77776B]">
                {t}h
              </span>
              <span className="h-px flex-1 border-t border-dashed border-[#DAD7C9]" />
            </div>
          ))}
        </div>

        <div className="relative z-10 flex h-full w-full items-end justify-around pb-6 pt-2">
          {PRODUCTIVITY_COMPARISON.map((item, idx) => (
            <div
              key={item.day}
              className="relative flex h-full items-end gap-1 cursor-pointer sm:gap-1.5"
              onMouseEnter={() => setHoverIdx(idx)}
            >
              <div
                className="w-3 rounded-t-[4px] bg-[#293729] transition-all sm:w-4"
                style={{
                  height: `${(item.productive / maxVal) * 100}%`,
                  opacity: hoverIdx !== null && hoverIdx !== idx ? 0.55 : 1,
                }}
              />
              <div
                className="w-3 rounded-t-[4px] bg-[#B99A5D] transition-all sm:w-4"
                style={{
                  height: `${(item.neutral / maxVal) * 100}%`,
                  opacity: hoverIdx !== null && hoverIdx !== idx ? 0.55 : 1,
                }}
              />
              <div
                className="w-3 rounded-t-[4px] bg-[#A84A44] transition-all sm:w-4"
                style={{
                  height: `${(item.unproductive / maxVal) * 100}%`,
                  opacity: hoverIdx !== null && hoverIdx !== idx ? 0.55 : 1,
                }}
              />
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[11px] text-[#77776B]">
                {item.day}
              </span>
            </div>
          ))}
        </div>

        {active && hoverIdx !== null && (
          <div
            className="pointer-events-none absolute top-1 z-20 -translate-x-1/2 rounded-[10px] border border-[#DAD7C9] bg-[#F8F6ED] px-3 py-2 text-xs text-[#292D27] shadow-md whitespace-nowrap"
            style={{
              left: `${Math.min(Math.max(18 + hoverIdx * 17, 20), 82)}%`,
            }}
          >
            <div className="mb-1 font-semibold">{active.day}</div>
            <div>Productive Time: {active.productive}h</div>
            <div>Neutral Time: {active.neutral}h</div>
            <div>Unproductive Time: {active.unproductive}h</div>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-[#77776B]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs bg-[#293729]" />
          Productive Time
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs bg-[#B99A5D]" />
          Neutral Time
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs bg-[#A84A44]" />
          Unproductive Time
        </span>
      </div>
    </div>
  );
}

function DualLineChartSvg() {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const w = 520;
  const h = 240;
  const padL = 42;
  const padR = 20;
  const padT = 16;
  const padB = 30;
  const cw = w - padL - padR;
  const ch = h - padT - padB;
  const yMin = 40;
  const yMax = 100;
  const ticks = [40, 55, 70, 85, 100];

  const getX = (i: number) => padL + (i / (WORKLOAD_TREND.length - 1)) * cw;
  const getY = (v: number) => padT + ch - ((v - yMin) / (yMax - yMin)) * ch;

  const smoothPath = (vals: number[]) => {
    const pts = vals.map((v, i) => ({ x: getX(i), y: getY(v) }));
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const cx = (pts[i].x + pts[i + 1].x) / 2;
      d += ` C ${cx} ${pts[i].y}, ${cx} ${pts[i + 1].y}, ${pts[i + 1].x} ${pts[i + 1].y}`;
    }
    return d;
  };

  const actPath = smoothPath(WORKLOAD_TREND.map((d) => d.activity));
  const focPath = smoothPath(WORKLOAD_TREND.map((d) => d.focus));
  const active = hoverIdx !== null ? WORKLOAD_TREND[hoverIdx] : null;

  return (
    <div className="relative" onMouseLeave={() => setHoverIdx(null)}>
      <div className="h-64 w-full">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="h-full w-full overflow-visible"
          preserveAspectRatio="none"
          role="img"
          aria-label="Employee activity and focus intensity line chart"
        >
          {ticks.map((t) => {
            const y = getY(t);
            return (
              <g key={t}>
                <line
                  x1={padL}
                  x2={w - padR}
                  y1={y}
                  y2={y}
                  stroke="#DAD7C9"
                  strokeDasharray="3 3"
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize={11}
                  fill="#77776B"
                >
                  {t}%
                </text>
              </g>
            );
          })}

          {hoverIdx !== null && (
            <line
              x1={getX(hoverIdx)}
              x2={getX(hoverIdx)}
              y1={padT}
              y2={padT + ch}
              stroke="#DAD7C9"
              strokeDasharray="3 3"
            />
          )}

          <path d={actPath} fill="none" stroke="#293729" strokeWidth={2.5} />
          <path d={focPath} fill="none" stroke="#B99A5D" strokeWidth={2.5} />

          {WORKLOAD_TREND.map((d, i) => {
            const x = getX(i);
            return (
              <g key={d.hour}>
                <circle
                  cx={x}
                  cy={getY(d.activity)}
                  r={hoverIdx === i ? 5.5 : 4}
                  fill="#293729"
                />
                <circle
                  cx={x}
                  cy={getY(d.focus)}
                  r={hoverIdx === i ? 5.5 : 4}
                  fill="#B99A5D"
                />
                <text
                  x={x}
                  y={h - 8}
                  textAnchor="middle"
                  fontSize={11}
                  fill="#77776B"
                >
                  {d.hour}
                </text>
                <rect
                  x={x - cw / (WORKLOAD_TREND.length * 2)}
                  y={padT}
                  width={cw / WORKLOAD_TREND.length}
                  height={ch + 20}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverIdx(i)}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {active && hoverIdx !== null && (
        <div
          className="pointer-events-none absolute top-1 z-20 -translate-x-1/2 rounded-[10px] border border-[#DAD7C9] bg-[#F8F6ED] px-3 py-2 text-xs text-[#292D27] shadow-md whitespace-nowrap"
          style={{
            left: `${Math.min(Math.max((getX(hoverIdx) / w) * 100, 16), 84)}%`,
          }}
        >
          <div className="mb-1 font-semibold">{active.hour}</div>
          <div>Activity Rate: {active.activity}%</div>
          <div>Focus Score: {active.focus}%</div>
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-[#77776B]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#293729]" />
          Activity Rate %
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#B99A5D]" />
          Focus Score %
        </span>
      </div>
    </div>
  );
}

export function AnalyticsSection() {
  return (
    <section className="border-y border-[#DAD7C9] bg-[#F8F6ED] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#DAD7C9] bg-[#F2F0E5] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#354332]">
            Analytics &amp; Intelligence
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#292D27] sm:text-4xl">
            Turn Workforce Activity Into Actionable Insights.
          </h2>
          <p className="mt-3 text-base text-[#77776B] sm:text-lg">
            Transform raw activity logs into clear productivity distributions,
            team comparisons, and sustainable workload signals.
          </p>
        </FadeInUp>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <FadeInUp className="rounded-2xl border border-[#DAD7C9] bg-[#F2F0E5] p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-[#292D27]">
                  Productive vs Unproductive Working Hours
                </h3>
                <p className="text-xs text-[#77776B]">
                  Illustrative weekly distribution across active teams (hours)
                </p>
              </div>
              <span className="rounded-full bg-[#EAE6D7] px-2.5 py-1 text-[11px] font-semibold text-[#293729]">
                Weekly View
              </span>
            </div>
            <GroupedBarChart />
          </FadeInUp>

          <FadeInUp
            delay={0.1}
            className="rounded-2xl border border-[#DAD7C9] bg-[#F2F0E5] p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-[#292D27]">
                  Employee Activity &amp; Focus Intensity
                </h3>
                <p className="text-xs text-[#77776B]">
                  Intraday activity rate vs deep focus score (%)
                </p>
              </div>
              <span className="rounded-full bg-[#EAE6D7] px-2.5 py-1 text-[11px] font-semibold text-[#293729]">
                Intraday Pulse
              </span>
            </div>
            <DualLineChartSvg />
          </FadeInUp>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              title: "Productivity Distribution",
              detail:
                "Automatic categorization into Productive, Neutral, and Unproductive blocks.",
              badge: "Real-Time Classification",
            },
            {
              title: "Team Performance Comparison",
              detail:
                "Benchmark utilization and shift adherence across departments and locations.",
              badge: "Cross-Team Clarity",
            },
            {
              title: "Workload Distribution",
              detail:
                "Spot overworked contributors early and rebalance capacity before burnout.",
              badge: "Burnout Prevention",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#DAD7C9] bg-[#F2F0E5] p-5"
            >
              <span className="inline-block rounded-full bg-[#EAE6D7] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#354332]">
                {item.badge}
              </span>
              <h4 className="mt-2.5 text-sm font-semibold text-[#292D27]">
                {item.title}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#77776B]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
