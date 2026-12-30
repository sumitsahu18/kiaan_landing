"use client";

import React, { useState } from "react";
import { TrendingUp, Users, Clock, Globe, BarChart3 } from "lucide-react";

const VIEWS = [
  {
    id: "trends",
    label: "Productivity Trends",
    icon: TrendingUp,
    caption:
      "Track productive, neutral, and unproductive hours across reference and comparison periods with utilization scoring.",
  },
  {
    id: "monitoring",
    label: "Employee Monitoring",
    icon: Users,
    caption:
      "See real-time workforce presence, active applications, department assignments, and daily tracked hours in one centralized view.",
  },
  {
    id: "timeline",
    label: "Activities Timeline",
    icon: Clock,
    caption:
      "Inspect hour-by-hour active, idle, break, and offline strips alongside a 7-day rolling focus heatmap.",
  },
  {
    id: "apps",
    label: "Apps & Websites Usage",
    icon: Globe,
    caption:
      "Categorize software tools and browser domains into productive, neutral, or unproductive time across teams.",
  },
  {
    id: "teams",
    label: "Team Performance",
    icon: BarChart3,
    caption:
      "Compare department output, utilization rates, and workload balance against assigned shift targets.",
  },
] as const;

type ViewId = (typeof VIEWS)[number]["id"];

const TREND_DATA = [
  { day: "Mon", productive: 6.4, neutral: 1.1, unproductive: 0.4 },
  { day: "Tue", productive: 6.9, neutral: 0.9, unproductive: 0.3 },
  { day: "Wed", productive: 7.2, neutral: 0.8, unproductive: 0.2 },
  { day: "Thu", productive: 6.7, neutral: 1.0, unproductive: 0.4 },
  { day: "Fri", productive: 6.5, neutral: 1.1, unproductive: 0.5 },
  { day: "Sat", productive: 3.2, neutral: 0.5, unproductive: 0.1 },
];

const APP_DATA = [
  { name: "VS Code", hours: 142, category: "Productive" },
  { name: "Figma", hours: 98, category: "Productive" },
  { name: "Linear", hours: 64, category: "Productive" },
  { name: "Slack", hours: 52, category: "Neutral" },
  { name: "Chrome Docs", hours: 48, category: "Productive" },
  { name: "Social / Video", hours: 14, category: "Unproductive" },
];

const TEAM_DATA = [
  { team: "Engineering", productive: 88, neutral: 9, unproductive: 3 },
  { team: "Product Design", productive: 84, neutral: 11, unproductive: 5 },
  { team: "Operations", productive: 79, neutral: 15, unproductive: 6 },
  { team: "Customer Success", productive: 82, neutral: 13, unproductive: 5 },
];

const HEATMAP_DAYS = [
  "13 Sun",
  "14 Mon",
  "15 Tue",
  "16 Wed",
  "17 Thu",
  "18 Fri",
  "19 Sat",
];
const HEATMAP_HOURS = [
  "08",
  "09",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
];
const HEATMAP_LEVELS = [
  [0, 1, 1, 2, 1, 0, 1, 1, 0, 0, 0, 0],
  [2, 3, 4, 4, 3, 2, 3, 4, 4, 3, 2, 1],
  [2, 4, 4, 4, 3, 2, 4, 4, 3, 3, 2, 0],
  [3, 4, 4, 3, 3, 2, 4, 4, 4, 3, 1, 0],
  [2, 3, 4, 4, 2, 2, 3, 4, 3, 2, 1, 0],
  [2, 3, 3, 4, 3, 1, 3, 3, 2, 2, 1, 0],
  [0, 1, 2, 2, 1, 1, 1, 0, 0, 0, 0, 0],
];

const HEATMAP_COLORS = [
  "bg-[#EAE6D7]",
  "bg-[#D4C39B]/55",
  "bg-[#B99A5D]/70",
  "bg-[#4A7C59]/75",
  "bg-[#293729]",
];

function TrendAreaChartSvg() {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const w = 620;
  const h = 230;
  const padL = 38;
  const padR = 16;
  const padT = 16;
  const padB = 30;
  const cw = w - padL - padR;
  const ch = h - padT - padB;
  const yMax = 8;
  const ticks = [0, 2, 4, 6, 8];

  const getX = (i: number) => padL + (i / (TREND_DATA.length - 1)) * cw;
  const getY = (v: number) => padT + ch - (v / yMax) * ch;

  const smoothLine = (vals: number[]) => {
    const pts = vals.map((v, i) => ({ x: getX(i), y: getY(v) }));
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const cx = (pts[i].x + pts[i + 1].x) / 2;
      d += ` C ${cx} ${pts[i].y}, ${cx} ${pts[i + 1].y}, ${pts[i + 1].x} ${pts[i + 1].y}`;
    }
    return d;
  };

  const toArea = (line: string) =>
    `${line} L ${getX(TREND_DATA.length - 1)} ${padT + ch} L ${getX(0)} ${padT + ch} Z`;

  const prodLine = smoothLine(TREND_DATA.map((d) => d.productive));
  const neutLine = smoothLine(TREND_DATA.map((d) => d.neutral));
  const unprodLine = smoothLine(TREND_DATA.map((d) => d.unproductive));
  const active = hoverIdx !== null ? TREND_DATA[hoverIdx] : null;

  return (
    <div
      className="relative w-full"
      onMouseLeave={() => setHoverIdx(null)}
    >
      <div className="h-64 w-full">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="h-full w-full overflow-visible"
          preserveAspectRatio="none"
          role="img"
          aria-label="Weekly productivity area chart"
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
                  {t}h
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
              stroke="#B99A5D"
              strokeDasharray="3 3"
            />
          )}

          <path d={toArea(prodLine)} fill="#4A7C59" fillOpacity={0.28} />
          <path d={prodLine} fill="none" stroke="#293729" strokeWidth={2} />

          <path d={toArea(neutLine)} fill="#D4C39B" fillOpacity={0.35} />
          <path d={neutLine} fill="none" stroke="#B99A5D" strokeWidth={2} />

          <path d={toArea(unprodLine)} fill="#A84A44" fillOpacity={0.18} />
          <path d={unprodLine} fill="none" stroke="#A84A44" strokeWidth={2} />

          {TREND_DATA.map((d, i) => {
            const x = getX(i);
            return (
              <g key={d.day}>
                <text
                  x={x}
                  y={h - 8}
                  textAnchor="middle"
                  fontSize={11}
                  fill="#77776B"
                >
                  {d.day}
                </text>
                {hoverIdx === i && (
                  <>
                    <circle cx={x} cy={getY(d.productive)} r={4} fill="#293729" />
                    <circle cx={x} cy={getY(d.neutral)} r={4} fill="#B99A5D" />
                    <circle cx={x} cy={getY(d.unproductive)} r={4} fill="#A84A44" />
                  </>
                )}
                <rect
                  x={x - cw / (TREND_DATA.length * 2)}
                  y={padT}
                  width={cw / TREND_DATA.length}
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
          className="pointer-events-none absolute top-2 z-10 -translate-x-1/2 rounded-[10px] border border-[#DAD7C9] bg-[#F8F6ED] px-3 py-2 text-xs text-[#292D27] shadow-md whitespace-nowrap"
          style={{
            left: `${Math.min(Math.max((getX(hoverIdx) / w) * 100, 14), 86)}%`,
          }}
        >
          <div className="mb-1 font-semibold">{active.day}</div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#293729]" />
            Productive: <strong>{active.productive}h</strong>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#B99A5D]" />
            Neutral: <strong>{active.neutral}h</strong>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#A84A44]" />
            Unproductive: <strong>{active.unproductive}h</strong>
          </div>
        </div>
      )}

      <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#77776B]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#293729]" />
          Productive
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#B99A5D]" />
          Neutral
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#A84A44]" />
          Unproductive
        </span>
      </div>
    </div>
  );
}

function HorizontalAppBars() {
  const [hovered, setHovered] = useState<string | null>(null);
  const maxHours = 160;
  const ticks = [0, 40, 80, 120, 160];

  return (
    <div className="w-full space-y-3 pt-1">
      {APP_DATA.map((item) => {
        const pct = (item.hours / maxHours) * 100;
        const isHovered = hovered === item.name;
        return (
          <div
            key={item.name}
            className="grid grid-cols-12 items-center gap-3 text-xs"
            onMouseEnter={() => setHovered(item.name)}
            onMouseLeave={() => setHovered(null)}
          >
            <span className="col-span-4 truncate font-medium text-[#292D27] sm:col-span-3">
              {item.name}
            </span>
            <div className="relative col-span-6 h-6 overflow-hidden rounded-r-md bg-[#EAE6D7]/55 sm:col-span-7">
              <div
                className="h-full rounded-r-md bg-[#293729] transition-all duration-300"
                style={{
                  width: `${pct}%`,
                  opacity: hovered && !isHovered ? 0.6 : 1,
                }}
              />
            </div>
            <span className="col-span-2 text-right font-mono font-semibold text-[#292D27]">
              {item.hours}h
            </span>
          </div>
        );
      })}
      <div className="grid grid-cols-12 items-center gap-3 pt-1">
        <div className="col-span-4 sm:col-span-3" />
        <div className="col-span-6 flex justify-between border-t border-[#DAD7C9] pt-1.5 font-mono text-[10px] text-[#77776B] sm:col-span-7">
          {ticks.map((t) => (
            <span key={t}>{t}h</span>
          ))}
        </div>
        <div className="col-span-2" />
      </div>
    </div>
  );
}

function StackedTeamBars() {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const ticks = [100, 75, 50, 25, 0];

  return (
    <div className="w-full" onMouseLeave={() => setHoverIdx(null)}>
      <div className="relative flex h-60 items-end gap-2 pl-9 sm:gap-6">
        {/* Y-axis ticks & dashed lines */}
        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex flex-col justify-between pb-6">
          {ticks.map((t) => (
            <div key={t} className="flex items-center gap-2">
              <span className="w-7 text-right font-mono text-[10px] text-[#77776B]">
                {t}%
              </span>
              <span className="h-px flex-1 border-t border-dashed border-[#DAD7C9]" />
            </div>
          ))}
        </div>

        {/* Stacked Columns */}
        <div className="relative z-10 flex h-full w-full items-end justify-around pb-6 pt-2">
          {TEAM_DATA.map((item, idx) => (
            <div
              key={item.team}
              className="relative flex h-full w-14 flex-col items-center justify-end sm:w-20"
              onMouseEnter={() => setHoverIdx(idx)}
            >
              {hoverIdx === idx && (
                <div className="pointer-events-none absolute -top-2 z-20 -translate-y-full rounded-lg border border-[#DAD7C9] bg-[#F8F6ED] px-2.5 py-1.5 text-[11px] text-[#292D27] shadow-md whitespace-nowrap">
                  <div className="font-semibold">{item.team}</div>
                  <div>Productive: {item.productive}%</div>
                  <div>Neutral: {item.neutral}%</div>
                  <div>Unproductive: {item.unproductive}%</div>
                </div>
              )}
              <div className="flex h-full w-full flex-col-reverse overflow-hidden rounded-t-md cursor-pointer">
                <div
                  className="w-full bg-[#293729] transition-opacity"
                  style={{ height: `${item.productive}%` }}
                />
                <div
                  className="w-full bg-[#B99A5D] transition-opacity"
                  style={{ height: `${item.neutral}%` }}
                />
                <div
                  className="w-full bg-[#A84A44] transition-opacity"
                  style={{ height: `${item.unproductive}%` }}
                />
              </div>
              <span className="absolute -bottom-6 truncate text-[10px] font-medium text-[#77776B] sm:text-xs whitespace-nowrap">
                {item.team}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#77776B]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#293729]" />
          Productive %
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#B99A5D]" />
          Neutral %
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#A84A44]" />
          Unproductive %
        </span>
      </div>
    </div>
  );
}

export function ProductShowcase() {
  const [activeView, setActiveView] = useState<ViewId>("trends");
  const currentMeta = VIEWS.find((v) => v.id === activeView) ?? VIEWS[0];

  return (
    <section id="product" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#DAD7C9] bg-[#F8F6ED] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#354332]">
            Platform Showcase
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#292D27] sm:text-4xl">
            Your Entire Workforce. One Powerful Dashboard.
          </h2>
          <p className="mt-3 text-base text-[#77776B] sm:text-lg">
            Switch between specialized monitoring views without leaving the
            unified Monitoring Center.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {VIEWS.map((view) => {
            const Icon = view.icon;
            const isActive = activeView === view.id;
            return (
              <button
                key={view.id}
                type="button"
                onClick={() => setActiveView(view.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm cursor-pointer ${
                  isActive
                    ? "bg-[#293729] text-[#F2F0E5] shadow-sm"
                    : "border border-[#DAD7C9] bg-[#F8F6ED] text-[#292D27] hover:bg-[#EAE6D7]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {view.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#DAD7C9] bg-[#F8F6ED] shadow-[0_20px_50px_-15px_rgba(41,55,41,0.12)]">
          <div className="bg-[#F2F0E5] p-5 sm:p-7">
            {activeView === "trends" && (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                <div className="rounded-xl border border-[#DAD7C9] bg-[#F8F6ED] p-5 lg:col-span-2">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-[#292D27]">
                        Weekly Productivity &amp; Activity Trend
                      </h3>
                      <p className="text-xs text-[#77776B]">
                        Average daily hours per employee across productive,
                        neutral &amp; unproductive categories
                      </p>
                    </div>
                  </div>
                  <TrendAreaChartSvg />
                </div>

                <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#DAD7C9] bg-[#F8F6ED] p-5">
                  <div>
                    <h3 className="text-sm font-semibold text-[#292D27]">
                      Period Highlights
                    </h3>
                    <p className="mt-1 text-xs text-[#77776B]">
                      Reference vs compared period summary
                    </p>
                  </div>
                  {[
                    {
                      label: "Productive Ratio",
                      value: "82.4%",
                      delta: "+4.1%",
                    },
                    {
                      label: "Average Active Shift",
                      value: "6h 54m",
                      delta: "+22m",
                    },
                    {
                      label: "Idle Time Ratio",
                      value: "10.3%",
                      delta: "-1.8%",
                    },
                    {
                      label: "On-Schedule Attendance",
                      value: "96.0%",
                      delta: "+2.0%",
                    },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center justify-between rounded-lg border border-[#DAD7C9] bg-[#F2F0E5] px-3.5 py-2.5"
                    >
                      <span className="text-xs font-medium text-[#77776B]">
                        {stat.label}
                      </span>
                      <div className="text-right">
                        <div className="text-sm font-bold tabular-nums text-[#292D27]">
                          {stat.value}
                        </div>
                        <div className="text-[10px] font-semibold text-[#4A7C59]">
                          {stat.delta}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeView === "monitoring" && (
              <div className="rounded-xl border border-[#DAD7C9] bg-[#F8F6ED] p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[#292D27]">
                      Live Employee Status &amp; Active Session Monitor
                    </h3>
                    <p className="text-xs text-[#77776B]">
                      Real-time workforce presence, current application,
                      department &amp; tracked duration
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    <span className="rounded-full bg-[#293729] px-3 py-1 font-medium text-[#F2F0E5]">
                      All (20)
                    </span>
                    <span className="rounded-full border border-[#DAD7C9] bg-[#F2F0E5] px-3 py-1 text-[#2E5B3C]">
                      Working (14)
                    </span>
                    <span className="rounded-full border border-[#DAD7C9] bg-[#F2F0E5] px-3 py-1 text-[#7A612E]">
                      Idle (4)
                    </span>
                    <span className="rounded-full border border-[#DAD7C9] bg-[#F2F0E5] px-3 py-1 text-[#8C3732]">
                      Offline (2)
                    </span>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#DAD7C9] text-[10px] font-semibold uppercase tracking-wider text-[#77776B]">
                        <th className="py-2.5 pr-4">Employee</th>
                        <th className="py-2.5 pr-4">Status</th>
                        <th className="py-2.5 pr-4">Current App / Activity</th>
                        <th className="py-2.5 pr-4">Department</th>
                        <th className="py-2.5 pr-4">Tracked Time</th>
                        <th className="py-2.5 text-right">Productivity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DAD7C9]/70">
                      {[
                        {
                          name: "Team Member 01",
                          email: "Engineering",
                          status: "WORKING",
                          badge: "bg-[#4A7C59]/15 text-[#2E5B3C]",
                          app: "Code Editor — Core Service",
                          dept: "Engineering",
                          time: "6.82 hrs",
                          prod: "91%",
                        },
                        {
                          name: "Team Member 02",
                          email: "Product Design",
                          status: "WORKING",
                          badge: "bg-[#4A7C59]/15 text-[#2E5B3C]",
                          app: "Design System Workspace",
                          dept: "Product Design",
                          time: "6.25 hrs",
                          prod: "88%",
                        },
                        {
                          name: "Team Member 03",
                          email: "Operations",
                          status: "IDLE",
                          badge: "bg-[#B99A5D]/20 text-[#7A612E]",
                          app: "Team Messaging",
                          dept: "Operations",
                          time: "5.10 hrs",
                          prod: "74%",
                        },
                        {
                          name: "Team Member 04",
                          email: "Product Management",
                          status: "WORKING",
                          badge: "bg-[#4A7C59]/15 text-[#2E5B3C]",
                          app: "Sprint Planning",
                          dept: "Product Management",
                          time: "7.05 hrs",
                          prod: "89%",
                        },
                        {
                          name: "Team Member 05",
                          email: "Customer Support",
                          status: "OFFLINE",
                          badge: "bg-[#A84A44]/12 text-[#8C3732]",
                          app: "Offline",
                          dept: "Customer Support",
                          time: "4.00 hrs",
                          prod: "82%",
                        },
                      ].map((row) => (
                        <tr key={row.email} className="hover:bg-[#EAE6D7]/40">
                          <td className="py-3 pr-4">
                            <div className="font-semibold text-[#292D27]">
                              {row.name}
                            </div>
                            <div className="text-[11px] text-[#77776B]">
                              {row.email}
                            </div>
                          </td>
                          <td className="py-3 pr-4">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${row.badge}`}
                            >
                              {row.status}
                            </span>
                          </td>
                          <td className="py-3 pr-4 text-[#292D27]">
                            {row.app}
                          </td>
                          <td className="py-3 pr-4 text-[#77776B]">
                            {row.dept}
                          </td>
                          <td className="py-3 pr-4 font-mono tabular-nums text-[#292D27]">
                            {row.time}
                          </td>
                          <td className="py-3 text-right font-semibold tabular-nums text-[#293729]">
                            {row.prod}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeView === "timeline" && (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div className="rounded-xl border border-[#DAD7C9] bg-[#F8F6ED] p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-[#292D27]">
                        Hourly Focus &amp; Productivity Heatmap
                      </h3>
                      <p className="text-xs text-[#77776B]">
                        Peak focus hours vs idle dips across 7-day rolling
                        window
                      </p>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <div className="min-w-[400px]">
                      <div className="mb-1.5 grid grid-cols-[repeat(13,minmax(0,1fr))] gap-1 text-[10px] text-[#77776B]">
                        <span className="col-span-2">Day</span>
                        {HEATMAP_HOURS.slice(0, 11).map((hr) => (
                          <span key={hr} className="text-center font-mono">
                            {hr}
                          </span>
                        ))}
                      </div>
                      <div className="space-y-1.5">
                        {HEATMAP_DAYS.map((day, dIdx) => (
                          <div
                            key={day}
                            className="grid grid-cols-[repeat(13,minmax(0,1fr))] items-center gap-1"
                          >
                            <span className="col-span-2 text-[10px] font-medium text-[#292D27]">
                              {day}
                            </span>
                            {HEATMAP_LEVELS[dIdx]
                              .slice(0, 11)
                              .map((lvl, hIdx) => (
                                <div
                                  key={`${day}-${hIdx}`}
                                  className={`h-5 rounded ${HEATMAP_COLORS[lvl]}`}
                                  title={`${day} ${HEATMAP_HOURS[hIdx]}:00`}
                                />
                              ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#DAD7C9] bg-[#F8F6ED] p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-[#292D27]">
                        Daily Shift &amp; Activity Timeline Strip
                      </h3>
                      <p className="text-xs text-[#77776B]">
                        Hour-by-hour active, idle, break &amp; offline execution
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[
                      {
                        name: "Team Member 01",
                        dept: "Engineering",
                        total: "7.8h",
                        pattern: [1, 1, 1, 1, 2, 1, 1, 1, 1, 0],
                      },
                      {
                        name: "Team Member 02",
                        dept: "Product Design",
                        total: "7.2h",
                        pattern: [1, 1, 2, 1, 1, 1, 1, 2, 1, 0],
                      },
                      {
                        name: "Team Member 03",
                        dept: "Operations",
                        total: "6.4h",
                        pattern: [1, 2, 1, 1, 3, 1, 1, 2, 0, 0],
                      },
                      {
                        name: "Team Member 04",
                        dept: "Product Mgmt",
                        total: "7.5h",
                        pattern: [1, 1, 1, 1, 2, 1, 1, 1, 1, 0],
                      },
                    ].map((emp) => (
                      <div
                        key={emp.name}
                        className="rounded-lg border border-[#DAD7C9] bg-[#F2F0E5] p-3"
                      >
                        <div className="mb-2 flex items-center justify-between text-xs">
                          <div>
                            <span className="font-semibold text-[#292D27]">
                              {emp.name}
                            </span>
                            <span className="ml-2 text-[11px] text-[#77776B]">
                              {emp.dept}
                            </span>
                          </div>
                          <span className="font-mono font-semibold text-[#293729]">
                            {emp.total}
                          </span>
                        </div>
                        <div className="grid grid-cols-10 gap-1">
                          {emp.pattern.map((cell, idx) => {
                            const cls =
                              cell === 1
                                ? "bg-[#4A7C59]"
                                : cell === 2
                                  ? "bg-[#B99A5D]"
                                  : cell === 3
                                    ? "bg-[#D4C39B]"
                                    : "bg-[#DAD7C9]/60";
                            return (
                              <div key={idx} className={`h-3 rounded-sm ${cls}`} />
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeView === "apps" && (
              <div className="rounded-xl border border-[#DAD7C9] bg-[#F8F6ED] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#292D27]">
                      Application &amp; Website Productivity Breakdown
                    </h3>
                    <p className="text-xs text-[#77776B]">
                      Total tracked hours by application across Engineering,
                      Design &amp; Operations
                    </p>
                  </div>
                </div>
                <HorizontalAppBars />
              </div>
            )}

            {activeView === "teams" && (
              <div className="rounded-xl border border-[#DAD7C9] bg-[#F8F6ED] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#292D27]">
                      Department &amp; Team Productivity Comparison
                    </h3>
                    <p className="text-xs text-[#77776B]">
                      Percentage split of productive, neutral &amp; unproductive
                      time per team
                    </p>
                  </div>
                </div>
                <StackedTeamBars />
              </div>
            )}
          </div>
        </div>

        <p className="mt-4 text-center text-sm text-[#77776B]">
          <span className="font-semibold text-[#293729]">
            {currentMeta.label}:
          </span>{" "}
          {currentMeta.caption}
        </p>
      </div>
    </section>
  );
}
