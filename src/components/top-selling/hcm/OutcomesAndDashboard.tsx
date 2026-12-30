"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, TrendingDown, Sparkles, type LucideIcon } from "lucide-react";
import { OUTCOMES, DASHBOARD_TABS, type DashboardDataPoint } from "./siteData";

const ICONS: Record<string, LucideIcon> = { Clock, TrendingDown, Sparkles };

function InteractiveAreaSvgChart({ data }: { data: DashboardDataPoint[] }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = 680;
  const height = 260;
  const padLeft = 42;
  const padRight = 22;
  const padTop = 18;
  const padBottom = 34;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const yMin = 50;
  const yMax = 100;
  const yTicks = [50, 60, 70, 80, 90, 100];

  const getX = (i: number) =>
    data.length <= 1 ? padLeft : padLeft + (i / (data.length - 1)) * chartW;
  const getY = (val: number) =>
    padTop + chartH - ((val - yMin) / (yMax - yMin)) * chartH;

  // Smooth cubic bezier path
  const buildSmoothPath = (vals: number[]) => {
    if (vals.length === 0) return "";
    const pts = vals.map((v, i) => ({ x: getX(i), y: getY(v) }));
    if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const valuePath = buildSmoothPath(data.map((d) => d.value));
  const baselinePath = buildSmoothPath(data.map((d) => d.baseline));
  const areaPath = `${valuePath} L ${getX(data.length - 1)} ${
    padTop + chartH
  } L ${getX(0)} ${padTop + chartH} Z`;

  const activePoint = hoverIdx !== null ? data[hoverIdx] : null;
  const tooltipX = hoverIdx !== null ? (getX(hoverIdx) / width) * 100 : 0;

  return (
    <div
      className="relative w-full h-[240px] sm:h-[290px]"
      onMouseLeave={() => setHoverIdx(null)}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full overflow-visible"
        preserveAspectRatio="none"
        role="img"
        aria-label="Workforce metrics area chart"
      >
        <defs>
          <linearGradient id="hcmTealAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#158e83" stopOpacity={0.28} />
            <stop offset="95%" stopColor="#158e83" stopOpacity={0.01} />
          </linearGradient>
        </defs>

        {/* Horizontal dashed gridlines & Y labels */}
        {yTicks.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray="3 3"
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                textAnchor="end"
                fontSize={12}
                fill="#64748b"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Hover guide line */}
        {hoverIdx !== null && (
          <line
            x1={getX(hoverIdx)}
            x2={getX(hoverIdx)}
            y1={padTop}
            y2={padTop + chartH}
            stroke="#cbd5e1"
            strokeDasharray="3 3"
          />
        )}

        {/* Baseline dashed line */}
        <path
          d={baselinePath}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth={2}
          strokeDasharray="4 4"
        />

        {/* Primary area fill */}
        <path d={areaPath} fill="url(#hcmTealAreaGrad)" />

        {/* Primary line */}
        <path
          d={valuePath}
          fill="none"
          stroke="#158e83"
          strokeWidth={3}
          strokeLinecap="round"
        />

        {/* Data dots & X labels */}
        {data.map((d, i) => {
          const cx = getX(i);
          const cy = getY(d.value);
          const isHovered = hoverIdx === i;
          return (
            <g key={d.month}>
              <circle
                cx={cx}
                cy={cy}
                r={isHovered ? 6 : 3.8}
                fill={isHovered ? "#0e1929" : "#158e83"}
                stroke={isHovered ? "#158e83" : "#ffffff"}
                strokeWidth={2}
              />
              <text
                x={cx}
                y={height - 10}
                textAnchor="middle"
                fontSize={12}
                fill="#64748b"
              >
                {d.month}
              </text>
              {/* Invisible wide hit zone */}
              <rect
                x={cx - chartW / (data.length * 2)}
                y={padTop}
                width={chartW / data.length}
                height={chartH + 24}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoverIdx(i)}
              />
            </g>
          );
        })}
      </svg>

      {/* Interactive Tooltip */}
      {activePoint && hoverIdx !== null && (
        <div
          className="pointer-events-none absolute top-3 z-10 -translate-x-1/2 bg-[#0e1929] text-white px-3.5 py-2.5 rounded-xl shadow-xl border border-white/10 text-[12px] whitespace-nowrap"
          style={{
            left: `${Math.min(Math.max(tooltipX, 14), 86)}%`,
          }}
        >
          <p className="font-bold text-slate-200 mb-1">{activePoint.month}</p>
          <p className="text-teal-400 font-semibold">
            KIAAN HCM: {activePoint.value}
          </p>
          <p className="text-slate-400">Baseline: {activePoint.baseline}</p>
        </div>
      )}
    </div>
  );
}

export default function OutcomesAndDashboard() {
  const [activeTabId, setActiveTabId] = useState("overview");
  const activeTab =
    DASHBOARD_TABS.find((t) => t.id === activeTabId) || DASHBOARD_TABS[0];

  return (
    <>
      <section className="bg-[#f8fafc] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-700 mb-3">
              Measurable Impact
            </p>
            <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#0e1929]">
              Real results. Real fast.
            </h2>
            <p className="text-[15px] text-slate-600 mt-3 leading-relaxed">
              Replace fragmented HR spreadsheets with one automated operating
              system built for speed and precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {OUTCOMES.map((item, idx) => {
              const Icon = ICONS[item.iconName] || Sparkles;
              return (
                <motion.div
                  key={item.metric}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-white rounded-2xl border border-slate-200/75 p-7 hcm-card-shadow"
                >
                  <span className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-600/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-teal-600" />
                  </span>
                  <p className="text-[36px] sm:text-[40px] font-extrabold tracking-tight text-[#0e1929] leading-none">
                    {item.metric}
                  </p>
                  <p className="text-[15px] font-bold text-[#0e1929] mt-3">
                    {item.title}
                  </p>
                  <p className="text-[13.5px] text-slate-600 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-[30px] sm:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#0e1929]">
              Designed for{" "}
              <span className="text-teal-600">Visual High Fidelity</span>
            </h2>
            <p className="text-[15px] text-slate-600 mt-3 leading-relaxed">
              Executive clarity across every metric — explore interactive
              previews of our live analytics workspace.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="bg-white rounded-3xl border border-slate-200/90 hcm-card-shadow-lg p-4 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-center gap-2 mb-6 sm:mb-7">
              {DASHBOARD_TABS.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`px-4 sm:px-5 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#0e1929] text-white shadow-[0_6px_16px_-6px_rgba(14,25,41,0.5)]"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-[#0e1929]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="bg-[#f8fafc] rounded-2xl border border-slate-200/70 p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div className="bg-white rounded-xl border border-slate-200/70 p-5">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-slate-500">
                    {activeTab.kpi1Label}
                  </p>
                  <div className="flex items-baseline justify-between gap-3 mt-2 flex-wrap">
                    <p className="text-[28px] sm:text-[32px] font-extrabold text-[#0e1929] leading-none">
                      {activeTab.kpi1Value}
                    </p>
                    <span className="text-[12px] font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
                      {activeTab.kpi1Delta}
                    </span>
                  </div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200/70 p-5">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-slate-500">
                    {activeTab.kpi2Label}
                  </p>
                  <div className="flex items-baseline justify-between gap-3 mt-2 flex-wrap">
                    <p className="text-[28px] sm:text-[32px] font-extrabold text-[#0e1929] leading-none">
                      {activeTab.kpi2Value}
                    </p>
                    <span className="text-[12px] font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
                      {activeTab.kpi2Delta}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200/70 p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <p className="text-[14px] font-bold text-[#0e1929]">
                    {activeTab.chartTitle}
                  </p>
                  <div className="flex items-center gap-4 text-[11.5px] font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
                      KIAAN HCM
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      Manual Baseline
                    </span>
                  </div>
                </div>

                <InteractiveAreaSvgChart data={activeTab.data} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
