"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Loader2, Mail, Phone, Play, User, X } from "lucide-react";

const DEMO_LEAD_STORAGE_KEY = "kiaan_demo_lead_submitted";

interface LiveDemoLeadModalProps {
  open: boolean;
  demoUrl: string | null;
  softwareName: string;
  onClose: () => void;
}

export function LiveDemoLeadModal({
  open,
  demoUrl,
  softwareName,
  onClose,
}: LiveDemoLeadModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const autoOpenedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!open || !demoUrl) {
      autoOpenedRef.current = null;
      return;
    }

    let alreadySubmitted = false;
    try {
      alreadySubmitted = window.localStorage.getItem(DEMO_LEAD_STORAGE_KEY) === "true";
    } catch {
      // ignore storage errors
    }

    if (alreadySubmitted && autoOpenedRef.current !== demoUrl) {
      autoOpenedRef.current = demoUrl;
      window.open(demoUrl, "_blank", "noopener,noreferrer");
      onClose();
    }
  }, [open, demoUrl, onClose]);

  if (!open || !demoUrl) return null;

  try {
    if (
      typeof window !== "undefined" &&
      window.localStorage.getItem(DEMO_LEAD_STORAGE_KEY) === "true"
    ) {
      return null;
    }
  } catch {
    // ignore storage errors
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (trimmedPhone.replace(/\D/g, "").length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadType: "demo_request",
          fullName: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          leadSource: "live_demo_modal",
          serviceInterest: softwareName,
          sourcePage:
            typeof window !== "undefined" ? window.location.pathname : "",
          message: `Live Demo requested for ${softwareName} (${demoUrl})`,
        }),
      });

      if (res.status === 422) {
        const data = (await res.json().catch(() => null)) as {
          message?: string;
        } | null;
        setError(data?.message || "Please check your details and try again.");
        setSubmitting(false);
        return;
      }
    } catch {
      // Allow demo launch even if network request fails
    }

    try {
      window.localStorage.setItem(DEMO_LEAD_STORAGE_KEY, "true");
    } catch {
      // ignore storage errors
    }

    setSubmitting(false);
    window.open(demoUrl, "_blank", "noopener,noreferrer");
    setName("");
    setEmail("");
    setPhone("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="live-demo-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-amber-400/35 bg-[#0f172a] p-5 text-white shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-3.5 top-3.5 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-amber-300">
            Instant Live Demo
          </span>
          <h3
            id="live-demo-modal-title"
            className="mt-2 text-lg font-extrabold tracking-tight text-white"
          >
            Enter Details to Open Demo
          </h3>
          <p className="mt-1 text-xs text-slate-300">
            {softwareName} — submit your contact info to launch the live
            software.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-200">
              Full Name *
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-slate-700 bg-slate-900/80 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-200">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-slate-700 bg-slate-900/80 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-200">
              Phone Number *
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-slate-700 bg-slate-900/80 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-xs font-medium text-rose-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-400 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:brightness-105 disabled:opacity-60 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Opening Demo...</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Continue to Live Demo</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
