"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  CalendarDays,
  Check,
  CreditCard,
  FileCheck2,
  Mic,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { SANDBOX_APPOINTMENTS, type SandboxAppointment } from "./siteConfig";

const TABS = [
  { id: "calendar", label: "Smart Scheduling", icon: CalendarDays },
  { id: "scribe", label: "AI Clinical Scribe", icon: Sparkles },
  { id: "billing", label: "NDIS & Medicare", icon: CreditCard },
  { id: "analytics", label: "Practice Health", icon: Activity },
] as const;

type TabId = (typeof TABS)[number]["id"];

const TONE_MAP: Record<
  SandboxAppointment["statusTone"],
  { bg: string; text: string; border: string }
> = {
  emerald: {
    bg: "rgba(16, 185, 129, 0.14)",
    text: "#10b981",
    border: "rgba(16, 185, 129, 0.3)",
  },
  indigo: {
    bg: "rgba(99, 102, 241, 0.15)",
    text: "#818cf8",
    border: "rgba(99, 102, 241, 0.32)",
  },
  amber: {
    bg: "rgba(245, 158, 11, 0.14)",
    text: "#f59e0b",
    border: "rgba(245, 158, 11, 0.3)",
  },
  violet: {
    bg: "rgba(140, 75, 255, 0.14)",
    text: "#a78bfa",
    border: "rgba(140, 75, 255, 0.3)",
  },
};

const INITIAL_NOTE =
  "Client presents with 3-week history of right patellar tendon tenderness following increased running load. Mild tenderness noted over inferior pole.";

const GENERATED_NOTE = `S — Subjective: Runner reports right anterior knee discomfort decreasing from 6/10 to 2/10 since commencing eccentric loading protocol.
O — Objective: Knee flexion measured at 135° bilaterally; tolerating loaded squat assessment without acute symptom flare.
A — Assessment: Improving unilateral patellar tendinopathy trajectory aligned with staged load progression.
P — Plan: Continue 4×8 controlled resistance protocol; reassess next week and update NDIS therapy progress line.`;

const SAMPLE_BARS = [
  { day: "Mon", value: 78 },
  { day: "Tue", value: 86 },
  { day: "Wed", value: 72 },
  { day: "Thu", value: 92 },
  { day: "Fri", value: 81 },
];

export function ClinicalSandbox() {
  const [activeTab, setActiveTab] = useState<TabId>("calendar");
  const [selectedApt, setSelectedApt] = useState<SandboxAppointment>(
    SANDBOX_APPOINTMENTS[0]
  );
  const [noteText, setNoteText] = useState(INITIAL_NOTE);
  const [isGenerating, setIsGenerating] = useState(false);
  const [noteGenerated, setNoteGenerated] = useState(false);
  const [batchPrepared, setBatchPrepared] = useState(false);

  const handleGenerateNote = () => {
    setIsGenerating(true);
    setNoteGenerated(false);
    setTimeout(() => {
      setNoteText(GENERATED_NOTE);
      setIsGenerating(false);
      setNoteGenerated(true);
    }, 650);
  };

  const handleResetNote = () => {
    setNoteText(INITIAL_NOTE);
    setNoteGenerated(false);
  };

  return (
    <section id="preview" className="scroll-mt-16 px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-6xl overflow-hidden rounded-[24px] border"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border-strong)",
          boxShadow: "var(--shadow-window)",
        }}
      >
        {/* Browser window chrome */}
        <div
          className="flex flex-col gap-3 border-b px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between"
          style={{
            backgroundColor: "var(--bg-subtle)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-rose-500/85" />
              <span className="h-3 w-3 rounded-full bg-amber-400/85" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/85" />
            </div>
            <span
              className="text-[11px] font-bold uppercase tracking-[0.12em]"
              style={{ color: "var(--text-muted)" }}
            >
              Interactive Workflow Preview — Sample Data
            </span>
          </div>

          <div
            className="flex flex-wrap gap-1 rounded-xl border p-1"
            role="tablist"
            aria-label="Clinical workspace modules"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-bold transition-all duration-200"
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)",
                          color: "#ffffff",
                          boxShadow: "0 4px 12px rgba(124, 58, 237, 0.35)",
                        }
                      : {
                          color: "var(--text-muted)",
                        }
                  }
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Workspace Body */}
        <div className="min-h-[390px] p-5 sm:p-7 lg:p-8">
          <AnimatePresence mode="wait">
            {activeTab === "calendar" && (
              <motion.div
                key="calendar"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2
                      className="text-[18px] font-extrabold tracking-tight"
                      style={{ color: "var(--text-main)" }}
                    >
                      Daily Multi-Clinician Roster
                    </h2>
                    <p
                      className="mt-0.5 text-[13px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Select any sample appointment slot to inspect room,
                      status, and billing context.
                    </p>
                  </div>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-semibold"
                    style={{
                      backgroundColor: "var(--emerald-soft)",
                      borderColor: "rgba(16, 185, 129, 0.3)",
                      color: "var(--emerald)",
                    }}
                  >
                    <UserCheck className="h-3.5 w-3.5" />
                    Sample Roster View
                  </span>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                  <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
                    {SANDBOX_APPOINTMENTS.map((apt) => {
                      const tone = TONE_MAP[apt.statusTone];
                      const selected = selectedApt.id === apt.id;
                      return (
                        <button
                          key={apt.id}
                          type="button"
                          onClick={() => setSelectedApt(apt)}
                          className="cursor-pointer rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5"
                          style={{
                            backgroundColor: "var(--surface-muted)",
                            borderColor: selected
                              ? "var(--gold-bright)"
                              : "var(--border)",
                            boxShadow: selected
                              ? "0 0 0 1px var(--gold-border)"
                              : "none",
                          }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="text-[11.5px] font-bold"
                              style={{ color: "var(--violet)" }}
                            >
                              {apt.time}
                            </span>
                            <span
                              className="rounded-full border px-2 py-0.5 text-[10.5px] font-bold"
                              style={{
                                backgroundColor: tone.bg,
                                color: tone.text,
                                borderColor: tone.border,
                              }}
                            >
                              {apt.status}
                            </span>
                          </div>
                          <p
                            className="mt-2.5 text-[15px] font-bold"
                            style={{ color: "var(--text-main)" }}
                          >
                            {apt.client}
                          </p>
                          <p
                            className="mt-0.5 text-[12.5px]"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {apt.service}
                          </p>
                          <div
                            className="mt-3 flex items-center justify-between border-t pt-2.5 text-[11px] font-medium"
                            style={{
                              borderColor: "var(--border)",
                              color: "var(--text-soft)",
                            }}
                          >
                            <span>{apt.discipline}</span>
                            <span>{apt.room}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div
                    className="flex flex-col justify-between rounded-2xl border p-5"
                    style={{
                      backgroundColor: "var(--bg-subtle)",
                      borderColor: "var(--border-strong)",
                    }}
                  >
                    <div>
                      <span
                        className="text-[10.5px] font-bold uppercase tracking-[0.14em]"
                        style={{ color: "var(--gold)" }}
                      >
                        Selected Slot Context
                      </span>
                      <h3
                        className="mt-2 text-[17px] font-extrabold"
                        style={{ color: "var(--text-main)" }}
                      >
                        {selectedApt.client}
                      </h3>
                      <p
                        className="mt-1 text-[13px] font-medium"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {selectedApt.service} • {selectedApt.room}
                      </p>
                      <p
                        className="mt-4 text-[13px] leading-relaxed"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {selectedApt.summary}
                      </p>
                    </div>

                    <div
                      className="mt-6 rounded-xl border p-3 text-[12px] font-semibold"
                      style={{
                        backgroundColor: "var(--surface)",
                        borderColor: "var(--border)",
                        color: "var(--text-main)",
                      }}
                    >
                      <span
                        className="block text-[10.5px] font-bold uppercase tracking-wider"
                        style={{ color: "var(--text-soft)" }}
                      >
                        Billing Context
                      </span>
                      <span className="mt-1 block">{selectedApt.billingNote}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "scribe" && (
              <motion.div
                key="scribe"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2
                      className="text-[18px] font-extrabold tracking-tight"
                      style={{ color: "var(--text-main)" }}
                    >
                      AI Clinical Scribe — Structured SOAP Demo
                    </h2>
                    <p
                      className="mt-0.5 text-[13px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Simulated consultation text transformed into a
                      review-ready SOAP structure.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {noteGenerated && (
                      <button
                        type="button"
                        onClick={handleResetNote}
                        className="cursor-pointer rounded-xl border px-3.5 py-2 text-[12.5px] font-semibold transition-colors"
                        style={{
                          borderColor: "var(--border-strong)",
                          color: "var(--text-muted)",
                        }}
                      >
                        Reset
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleGenerateNote}
                      disabled={isGenerating}
                      className="gold-button inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-[12.5px] font-bold disabled:opacity-70"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>
                        {isGenerating ? "Structuring..." : "Format as SOAP Note"}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                  <div
                    className="rounded-2xl border p-5"
                    style={{
                      backgroundColor: "var(--surface-muted)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-wider"
                        style={{ color: "var(--text-muted)" }}
                      >
                        <Mic className="h-3.5 w-3.5 text-rose-500" />
                        Sample Session Transcript
                      </span>
                      <span className="text-[11px] font-semibold text-rose-500">
                        00:04:12 • Demo
                      </span>
                    </div>
                    <blockquote
                      className="mt-4 rounded-xl border p-4 text-[13.5px] italic leading-relaxed"
                      style={{
                        backgroundColor: "var(--surface)",
                        borderColor: "var(--border)",
                        color: "var(--text-main)",
                      }}
                    >
                      &ldquo;Client reports right knee pain decreased from 6/10
                      to 2/10 following prescribed eccentric loading. Range of
                      motion flexion is measured at 135 degrees. Continuing home
                      exercise program and reviewing staged progression next
                      week.&rdquo;
                    </blockquote>
                    <p
                      className="mt-3 text-[12px]"
                      style={{ color: "var(--text-soft)" }}
                    >
                      Simulated UI preview — clinicians always review and sign
                      off on notes before saving.
                    </p>
                  </div>

                  <div
                    className="rounded-2xl border p-5"
                    style={{
                      backgroundColor: "var(--surface-muted)",
                      borderColor: noteGenerated
                        ? "rgba(16, 185, 129, 0.4)"
                        : "var(--violet-soft)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[11.5px] font-bold uppercase tracking-wider"
                        style={{ color: "var(--violet)" }}
                      >
                        Progress Record Output
                      </span>
                      <span
                        className="inline-flex items-center gap-1 text-[11px] font-bold"
                        style={{
                          color: noteGenerated
                            ? "var(--emerald)"
                            : "var(--text-soft)",
                        }}
                      >
                        {noteGenerated ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> SOAP Structured
                          </>
                        ) : (
                          "Draft Intake"
                        )}
                      </span>
                    </div>
                    <pre
                      className="mt-4 whitespace-pre-wrap rounded-xl border p-4 font-sans text-[13px] leading-[1.7]"
                      style={{
                        backgroundColor: "var(--surface)",
                        borderColor: "var(--border)",
                        color: "var(--text-main)",
                      }}
                    >
                      {isGenerating
                        ? "Organizing clinical dialogue into Subjective, Objective, Assessment, and Plan blocks..."
                        : noteText}
                    </pre>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "billing" && (
              <motion.div
                key="billing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2
                      className="text-[18px] font-extrabold tracking-tight"
                      style={{ color: "var(--text-main)" }}
                    >
                      NDIS &amp; Medicare Claiming Organization
                    </h2>
                    <p
                      className="mt-0.5 text-[13px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Structured support item tracking for Plan-Managed,
                      Self-Managed, Agency-Managed, and EPC workflows.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBatchPrepared((v) => !v)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-[12.5px] font-bold transition-all"
                    style={
                      batchPrepared
                        ? {
                            backgroundColor: "var(--emerald-soft)",
                            color: "var(--emerald)",
                            border: "1px solid rgba(16, 185, 129, 0.35)",
                          }
                        : {
                            background:
                              "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
                            color: "#ffffff",
                          }
                    }
                  >
                    <FileCheck2 className="h-3.5 w-3.5" />
                    <span>
                      {batchPrepared
                        ? "Sample Export Preview Ready"
                        : "Preview Export Summary"}
                    </span>
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div
                    className="rounded-2xl border p-5"
                    style={{
                      backgroundColor: "var(--surface-muted)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-500">
                      NDIS Funding Workflow (Sample)
                    </span>
                    <h3
                      className="mt-2 text-[16px] font-bold"
                      style={{ color: "var(--text-main)" }}
                    >
                      Participant Plan-Managed Entry
                    </h3>
                    <p
                      className="mt-0.5 text-[12.5px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Support category item codes linked directly to appointment
                      notes.
                    </p>
                    <div
                      className="mt-4 space-y-2 rounded-xl border p-3.5 text-[12.5px]"
                      style={{
                        backgroundColor: "var(--surface)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <div className="flex justify-between gap-2">
                        <span style={{ color: "var(--text-muted)" }}>
                          Management Type
                        </span>
                        <span
                          className="font-semibold"
                          style={{ color: "var(--text-main)" }}
                        >
                          Plan-Managed
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span style={{ color: "var(--text-muted)" }}>
                          Support Line
                        </span>
                        <span
                          className="font-semibold"
                          style={{ color: "var(--text-main)" }}
                        >
                          Capacity Building — Therapy
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span style={{ color: "var(--text-muted)" }}>
                          Invoice Status
                        </span>
                        <span className="font-bold text-emerald-500">
                          {batchPrepared ? "Queued for Export" : "Draft Ready"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    className="rounded-2xl border p-5"
                    style={{
                      backgroundColor: "var(--surface-muted)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: "var(--gold)" }}
                    >
                      Medicare EPC Workflow (Sample)
                    </span>
                    <h3
                      className="mt-2 text-[16px] font-bold"
                      style={{ color: "var(--text-main)" }}
                    >
                      Chronic Disease Management Line
                    </h3>
                    <p
                      className="mt-0.5 text-[12.5px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Keep remaining referral sessions and item numbers clearly
                      visible.
                    </p>
                    <div
                      className="mt-4 space-y-2 rounded-xl border p-3.5 text-[12.5px]"
                      style={{
                        backgroundColor: "var(--surface)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <div className="flex justify-between gap-2">
                        <span style={{ color: "var(--text-muted)" }}>
                          Reference Code
                        </span>
                        <span
                          className="font-semibold"
                          style={{ color: "var(--text-main)" }}
                        >
                          MBS Item 10960
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span style={{ color: "var(--text-muted)" }}>
                          Session Counter
                        </span>
                        <span
                          className="font-semibold"
                          style={{ color: "var(--text-main)" }}
                        >
                          3 of 5 completed
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span style={{ color: "var(--text-muted)" }}>
                          Export Format
                        </span>
                        <span className="font-bold text-emerald-500">
                          {batchPrepared
                            ? "PRODA Batch Preview"
                            : "Structured CSV / PDF"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "analytics" && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2
                      className="text-[18px] font-extrabold tracking-tight"
                      style={{ color: "var(--text-main)" }}
                    >
                      Practice Health Overview
                    </h2>
                    <p
                      className="mt-0.5 text-[13px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Illustrative dashboard layout showing how clinic
                      scheduling and billing health can be monitored.
                    </p>
                  </div>
                  <span
                    className="rounded-full border px-3 py-1 text-[11.5px] font-semibold"
                    style={{
                      backgroundColor: "var(--gold-soft)",
                      borderColor: "var(--gold-border)",
                      color: "var(--gold)",
                    }}
                  >
                    Illustrative Sample Figures
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    {
                      label: "Sample Weekly Utilization",
                      value: "82%",
                      note: "Room & clinician load",
                    },
                    {
                      label: "Draft Notes Pending",
                      value: "04",
                      note: "Awaiting sign-off",
                    },
                    {
                      label: "Claim Batches Ready",
                      value: "02",
                      note: "NDIS & EPC queues",
                    },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border p-4"
                      style={{
                        backgroundColor: "var(--surface-muted)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <span
                        className="text-[12px] font-semibold"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {stat.label}
                      </span>
                      <p
                        className="mt-1.5 text-[30px] font-extrabold tracking-tight"
                        style={{ color: "var(--text-main)" }}
                      >
                        {stat.value}
                      </p>
                      <span
                        className="text-[11.5px]"
                        style={{ color: "var(--text-soft)" }}
                      >
                        {stat.note}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  className="mt-4 rounded-2xl border p-5"
                  style={{
                    backgroundColor: "var(--surface-muted)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="mb-4 flex items-center justify-between text-[12px] font-semibold">
                    <span style={{ color: "var(--text-main)" }}>
                      Sample Weekday Appointment Load
                    </span>
                    <span style={{ color: "var(--text-soft)" }}>
                      Preview Chart
                    </span>
                  </div>
                  <div className="grid grid-cols-5 items-end gap-3 h-32 pt-2">
                    {SAMPLE_BARS.map((bar) => (
                      <div
                        key={bar.day}
                        className="flex h-full flex-col items-center justify-end gap-2"
                      >
                        <div
                          className="relative flex w-full max-w-[64px] flex-1 items-end rounded-lg overflow-hidden"
                          style={{ backgroundColor: "var(--surface)" }}
                        >
                          <div
                            className="w-full rounded-t-lg transition-all duration-500"
                            style={{
                              height: `${bar.value}%`,
                              background:
                                "linear-gradient(180deg, #e5be5f 0%, #8c4bff 100%)",
                            }}
                          />
                        </div>
                        <span
                          className="text-[11.5px] font-semibold"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {bar.day}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
