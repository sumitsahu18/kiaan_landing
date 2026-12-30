"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator } from "lucide-react";

export function ValueEstimator() {
  const [clinicians, setClinicians] = useState(4);
  const [hoursSavedEach, setHoursSavedEach] = useState(3.5);

  const weeklyHours = Math.round(clinicians * hoursSavedEach * 10) / 10;
  const monthlyHours = Math.round(weeklyHours * 4.3);
  const yearlyHours = Math.round(weeklyHours * 48);

  return (
    <section id="estimator" className="scroll-mt-16 px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-5xl rounded-[26px] border p-6 sm:p-10"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border-strong)",
          boxShadow: "var(--shadow-card)",
        }}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-wider"
            style={{
              backgroundColor: "var(--emerald-soft)",
              borderColor: "rgba(16, 185, 129, 0.3)",
              color: "var(--emerald)",
            }}
          >
            <Calculator className="h-3.5 w-3.5" />
            Illustrative Planning Estimator
          </span>
          <h2
            className="mt-4 text-[clamp(1.7rem,3vw,2.35rem)] font-extrabold tracking-[-0.02em]"
            style={{ color: "var(--text-main)" }}
          >
            Explore admin time reclaimed across your team
          </h2>
          <p
            className="mt-2.5 text-[14.5px] leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            Adjust the sliders using your clinic&apos;s own assumptions to
            estimate potential hours saved on notes, scheduling, and billing
            prep.
          </p>
        </div>

        <div className="mx-auto mt-9 grid max-w-3xl gap-7 sm:grid-cols-2">
          <div>
            <div className="mb-2.5 flex items-baseline justify-between gap-2">
              <label
                htmlFor="z-clinicians-slider"
                className="text-[13.5px] font-semibold"
                style={{ color: "var(--text-main)" }}
              >
                Active Clinicians
              </label>
              <span
                className="text-[22px] font-extrabold"
                style={{ color: "var(--gold)" }}
              >
                {clinicians}
              </span>
            </div>
            <input
              id="z-clinicians-slider"
              type="range"
              min={1}
              max={25}
              value={clinicians}
              onChange={(e) => setClinicians(Number(e.target.value))}
              className="kiaan-slider w-full cursor-pointer"
            />
            <div
              className="mt-1.5 flex justify-between text-[11px]"
              style={{ color: "var(--text-soft)" }}
            >
              <span>Solo (1)</span>
              <span>Small (5)</span>
              <span>Network (25)</span>
            </div>
          </div>

          <div>
            <div className="mb-2.5 flex items-baseline justify-between gap-2">
              <label
                htmlFor="z-hours-slider"
                className="text-[13.5px] font-semibold"
                style={{ color: "var(--text-main)" }}
              >
                Assumed hrs saved / clinician / wk
              </label>
              <span
                className="text-[22px] font-extrabold"
                style={{ color: "var(--violet)" }}
              >
                {hoursSavedEach}h
              </span>
            </div>
            <input
              id="z-hours-slider"
              type="range"
              min={1}
              max={8}
              step={0.5}
              value={hoursSavedEach}
              onChange={(e) => setHoursSavedEach(Number(e.target.value))}
              className="kiaan-slider w-full cursor-pointer"
            />
            <div
              className="mt-1.5 flex justify-between text-[11px]"
              style={{ color: "var(--text-soft)" }}
            >
              <span>1 hr</span>
              <span>4 hrs</span>
              <span>8 hrs</span>
            </div>
          </div>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "Estimated Weekly Admin Freed",
              value: `${weeklyHours} hrs`,
              tone: "var(--violet)",
            },
            {
              label: "Estimated Monthly Capacity",
              value: `${monthlyHours} hrs`,
              tone: "var(--gold)",
            },
            {
              label: "Estimated Annual (48 weeks)",
              value: `${yearlyHours.toLocaleString()} hrs`,
              tone: "var(--emerald)",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border p-5 text-center"
              style={{
                backgroundColor: "var(--bg-subtle)",
                borderColor: "var(--border)",
              }}
            >
              <span
                className="text-[12px] font-semibold"
                style={{ color: "var(--text-muted)" }}
              >
                {item.label}
              </span>
              <p
                className="mt-2 text-[30px] font-extrabold tracking-tight"
                style={{ color: item.tone }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <p
          className="mt-5 text-center text-[11.5px]"
          style={{ color: "var(--text-soft)" }}
        >
          Note: Simple interactive multiplication based on your selected
          assumptions — not a guaranteed outcome or benchmark claim.
        </p>
      </motion.div>
    </section>
  );
}
