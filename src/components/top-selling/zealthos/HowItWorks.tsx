"use client";

import { motion } from "framer-motion";
import { WORKFLOW_STEPS } from "./siteConfig";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 px-4 py-20 sm:px-6 lg:px-8"
      style={{ backgroundColor: "var(--bg-subtle)" }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="text-[12px] font-bold uppercase tracking-[0.14em]"
            style={{ color: "var(--emerald)" }}
          >
            How It Works
          </span>
          <h2
            className="mt-3 text-[clamp(1.85rem,3.4vw,2.65rem)] font-extrabold leading-[1.15] tracking-[-0.025em]"
            style={{ color: "var(--text-main)" }}
          >
            A structured path from migration to daily care
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {WORKFLOW_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.42, delay: idx * 0.08 }}
              className="relative rounded-[22px] border p-7"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <span className="gold-text-gradient text-[34px] font-extrabold tracking-tight">
                {item.step}
              </span>
              <h3
                className="mt-3 text-[19px] font-bold tracking-tight"
                style={{ color: "var(--text-main)" }}
              >
                {item.title}
              </h3>
              <p
                className="mt-2.5 text-[14.5px] leading-[1.65]"
                style={{ color: "var(--text-muted)" }}
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
