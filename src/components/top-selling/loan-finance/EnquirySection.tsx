"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { COMPANY, getMailtoUrl, getWhatsAppUrl } from "./company";

export default function EnquirySection() {
  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    interest: "Loan & Finance Software Demo",
    message: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email address, and message before continuing.");
      return;
    }
    setError("");
    const subject = `${form.interest} — ${form.companyName || form.fullName}`;
    const body = [
      `Name: ${form.fullName}`,
      `Company: ${form.companyName || "N/A"}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "N/A"}`,
      `Interested In: ${form.interest}`,
      "",
      "Message:",
      form.message,
    ].join("\n");

    window.location.href = getMailtoUrl({ subject, body });
  };

  return (
    <section
      id="enquiry"
      className="py-10 lg:py-12 transition-colors scroll-mt-24"
      style={{ backgroundColor: "var(--lf-bg-page)" }}
    >
      <div className="lf-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start max-w-6xl mx-auto">
          {/* Left Contact Info */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p
                className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2"
                style={{ color: "var(--lf-accent)" }}
              >
                Schedule a Walkthrough
              </p>
              <h2
                className="lf-font-display text-2xl sm:text-3xl font-bold tracking-tight mb-2"
                style={{ color: "var(--lf-text-primary)" }}
              >
                Request a Loan Management Software Free Demo &amp; Pricing Quote
              </h2>
              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{ color: "var(--lf-text-secondary)" }}
              >
                Connect with {COMPANY.name} to explore the Loan &amp; Finance Management Software
                with your own branding, roles, and deployment requirements.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={getMailtoUrl({ subject: "Loan & Finance Software Enquiry" })}
                className="lf-card p-4 flex items-center gap-3.5"
              >
                <div className="lf-icon-box !w-10 !h-10 !rounded-xl shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase" style={{ color: "var(--lf-text-muted)" }}>
                    Email Us
                  </div>
                  <div className="text-sm font-semibold" style={{ color: "var(--lf-text-primary)" }}>
                    {COMPANY.email}
                  </div>
                </div>
              </a>

              <a href={COMPANY.phoneHref} className="lf-card p-4 flex items-center gap-3.5">
                <div className="lf-icon-box !w-10 !h-10 !rounded-xl shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase" style={{ color: "var(--lf-text-muted)" }}>
                    Phone / WhatsApp
                  </div>
                  <div className="text-sm font-semibold" style={{ color: "var(--lf-text-primary)" }}>
                    {COMPANY.phoneDisplay}
                  </div>
                </div>
              </a>

              <div className="lf-card p-4 flex items-center gap-3.5">
                <div className="lf-icon-box !w-10 !h-10 !rounded-xl shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase" style={{ color: "var(--lf-text-muted)" }}>
                    Location
                  </div>
                  <div className="text-sm font-semibold" style={{ color: "var(--lf-text-primary)" }}>
                    {COMPANY.location}
                  </div>
                </div>
              </div>
            </div>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm transition-all shadow-md"
            >
              <MessageCircle size={17} />
              Chat on WhatsApp
            </a>
          </div>

          {/* Right Enquiry Form (mailto fallback — no fake success) */}
          <div className="lg:col-span-7 lf-card p-6 sm:p-8">
            <h3
              className="lf-font-display text-xl font-bold mb-1"
              style={{ color: "var(--lf-text-primary)" }}
            >
              Send Your Enquiry
            </h3>
            <p className="text-xs mb-5" style={{ color: "var(--lf-text-muted)" }}>
              Submitting opens your email app pre-addressed to {COMPANY.email}.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: "var(--lf-text-secondary)" }}
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-emerald-500"
                    style={{
                      backgroundColor: "var(--lf-bg-input)",
                      borderColor: "var(--lf-border-subtle)",
                      color: "var(--lf-text-primary)",
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: "var(--lf-text-secondary)" }}
                  >
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    placeholder="Your organization"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-emerald-500"
                    style={{
                      backgroundColor: "var(--lf-bg-input)",
                      borderColor: "var(--lf-border-subtle)",
                      color: "var(--lf-text-primary)",
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: "var(--lf-text-secondary)" }}
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-emerald-500"
                    style={{
                      backgroundColor: "var(--lf-bg-input)",
                      borderColor: "var(--lf-border-subtle)",
                      color: "var(--lf-text-primary)",
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: "var(--lf-text-secondary)" }}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 ..."
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-emerald-500"
                    style={{
                      backgroundColor: "var(--lf-bg-input)",
                      borderColor: "var(--lf-border-subtle)",
                      color: "var(--lf-text-primary)",
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  className="block text-xs font-semibold mb-1.5"
                  style={{ color: "var(--lf-text-secondary)" }}
                >
                  Interested In
                </label>
                <select
                  value={form.interest}
                  onChange={(e) => setForm({ ...form, interest: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-emerald-500"
                  style={{
                    backgroundColor: "var(--lf-bg-input)",
                    borderColor: "var(--lf-border-subtle)",
                    color: "var(--lf-text-primary)",
                  }}
                >
                  <option>Loan &amp; Finance Software Demo</option>
                  <option>Custom Branding &amp; Deployment</option>
                  <option>Complete Source Code Purchase</option>
                  <option>Multi-Branch Lending Setup</option>
                </select>
              </div>

              <div>
                <label
                  className="block text-xs font-semibold mb-1.5"
                  style={{ color: "var(--lf-text-secondary)" }}
                >
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share your requirements, number of branches/users, or questions..."
                  className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-emerald-500 resize-none"
                  style={{
                    backgroundColor: "var(--lf-bg-input)",
                    borderColor: "var(--lf-border-subtle)",
                    color: "var(--lf-text-primary)",
                  }}
                />
              </div>

              {error && <p className="text-xs font-semibold text-red-500">{error}</p>}

              <button type="submit" className="lf-btn-primary w-full !py-3 text-sm">
                <Send size={15} />
                Open Email Enquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
