"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { BRAND } from "./siteConfig";

export function ContactSection() {
  const [clinicName, setClinicName] = useState("");
  const [teamSize, setTeamSize] = useState("1–5 clinicians");
  const [notes, setNotes] = useState("");

  const handleOpenEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Healthcare Platform Inquiry${clinicName ? ` — ${clinicName}` : ""}`
    );
    const body = encodeURIComponent(
      `Hello KIAAN Technology,\n\nI would like to discuss your healthcare practice management platform.\n\nClinic / Practice Name: ${clinicName || "N/A"}\nTeam Size: ${teamSize}\nNotes: ${notes || "Please share demo and deployment details."}\n\nThank you!`
    );
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  const contactItems = [
    {
      label: "Email",
      value: BRAND.email,
      href: BRAND.emailHref,
      icon: Mail,
      external: false,
    },
    {
      label: "Phone",
      value: BRAND.phoneDisplay,
      href: BRAND.phoneHref,
      icon: Phone,
      external: false,
    },
    {
      label: "WhatsApp",
      value: BRAND.whatsappDisplay,
      href: BRAND.whatsappHref,
      icon: MessageCircle,
      external: true,
    },
    {
      label: "Location",
      value: BRAND.location,
      href: null,
      icon: MapPin,
      external: false,
    },
  ];

  return (
    <section id="contact" className="scroll-mt-16 px-4 py-20 sm:px-6 lg:px-8">
      <div
        className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--gold-border)",
          boxShadow: "var(--shadow-window)",
        }}
      >
        <div className="grid lg:grid-cols-12">
          <div
            className="relative p-7 sm:p-10 lg:col-span-6 lg:p-12"
            style={{
              background:
                "linear-gradient(155deg, rgba(124, 58, 237, 0.12) 0%, rgba(229, 190, 95, 0.09) 100%)",
            }}
          >
            <span
              className="text-[12px] font-bold uppercase tracking-[0.14em]"
              style={{ color: "var(--gold)" }}
            >
              Get In Touch
            </span>
            <h2
              className="mt-3 text-[clamp(1.75rem,3vw,2.45rem)] font-extrabold leading-[1.15] tracking-[-0.025em]"
              style={{ color: "var(--text-main)" }}
            >
              Request a Medical Billing &amp; Clinical Platform Free Demo
            </h2>
            <p
              className="mt-4 max-w-md text-[15px] leading-[1.68]"
              style={{ color: "var(--text-muted)" }}
            >
              Connect directly with {BRAND.company} for a live walkthrough,
              pricing quote, custom billing setup, or clinic data migration
              guidance.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <>
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "var(--gold-soft)",
                        color: "var(--gold)",
                      }}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <span
                        className="block text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: "var(--text-soft)" }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="mt-0.5 block break-words text-[13.5px] font-semibold"
                        style={{ color: "var(--text-main)" }}
                      >
                        {item.value}
                      </span>
                    </div>
                  </>
                );

                if (!item.href) {
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-2xl border p-4"
                      style={{
                        backgroundColor: "var(--surface-elevated)",
                        borderColor: "var(--border)",
                      }}
                    >
                      {inner}
                    </div>
                  );
                }

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-3 rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: "var(--surface-elevated)",
                      borderColor: "var(--border)",
                    }}
                  >
                    {inner}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="p-7 sm:p-10 lg:col-span-6 lg:p-12">
            <h3
              className="text-[20px] font-bold tracking-tight"
              style={{ color: "var(--text-main)" }}
            >
              Compose an inquiry email
            </h3>
            <p
              className="mt-1.5 text-[13.5px]"
              style={{ color: "var(--text-muted)" }}
            >
              Opens your default email app pre-addressed to{" "}
              <span
                className="font-semibold"
                style={{ color: "var(--text-main)" }}
              >
                {BRAND.email}
              </span>
              .
            </p>

            <form onSubmit={handleOpenEmail} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="z-clinic-name"
                  className="mb-1.5 block text-[12.5px] font-semibold"
                  style={{ color: "var(--text-main)" }}
                >
                  Practice or Clinic Name
                </label>
                <input
                  id="z-clinic-name"
                  type="text"
                  value={clinicName}
                  onChange={(e) => setClinicName(e.target.value)}
                  placeholder="e.g., City Health Clinic"
                  className="w-full rounded-xl border px-4 py-2.5 text-[14px] outline-none transition-colors"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border-strong)",
                    color: "var(--text-main)",
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="z-team-size"
                  className="mb-1.5 block text-[12.5px] font-semibold"
                  style={{ color: "var(--text-main)" }}
                >
                  Estimated Team Size
                </label>
                <select
                  id="z-team-size"
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="w-full rounded-xl border px-4 py-2.5 text-[14px] outline-none transition-colors"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border-strong)",
                    color: "var(--text-main)",
                  }}
                >
                  <option value="Solo clinician">Solo clinician</option>
                  <option value="1–5 clinicians">1–5 clinicians</option>
                  <option value="6–15 clinicians">6–15 clinicians</option>
                  <option value="16+ clinicians / Multi-site">
                    16+ clinicians / Multi-site
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="z-inquiry-notes"
                  className="mb-1.5 block text-[12.5px] font-semibold"
                  style={{ color: "var(--text-main)" }}
                >
                  How can we help?
                </label>
                <textarea
                  id="z-inquiry-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your disciplines, current software, or goals..."
                  className="w-full resize-none rounded-xl border px-4 py-2.5 text-[14px] outline-none transition-colors"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border-strong)",
                    color: "var(--text-main)",
                  }}
                />
              </div>

              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                <button
                  type="submit"
                  className="gold-button inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-[14px] font-bold"
                >
                  <Send className="h-4 w-4" />
                  <span>Open Email Draft</span>
                </button>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-5 py-3 text-[14px] font-bold transition-colors"
                  style={{
                    borderColor: "var(--border-strong)",
                    color: "var(--text-main)",
                  }}
                >
                  <MessageCircle className="h-4 w-4 text-emerald-500" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
