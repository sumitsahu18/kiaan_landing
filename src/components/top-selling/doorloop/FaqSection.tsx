"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "./siteContent";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="dl-section-white py-10 sm:py-12 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="h-px w-6 bg-emerald-500" />
              <p className="dl-kicker text-xs font-bold uppercase tracking-widest">
                Frequently Asked Questions
              </p>
            </div>
            <h2 className="dl-heading mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Common Questions About the Platform
            </h2>
          </div>
          <p className="dl-secondary max-w-md text-sm">
            Clear answers about modules, portals, accounting, and getting
            started with Kiaan Technology.
          </p>
        </div>

        <div className="mt-7 grid gap-3.5 lg:grid-cols-2 lg:items-start">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-xl transition-all duration-200 ${
                  isOpen ? "dl-faq-open shadow-sm" : "dl-faq-closed"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left sm:px-5 sm:py-4"
                >
                  <span className="dl-heading text-sm font-bold">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                      isOpen ? "dl-faq-chev-open" : "dl-faq-chev-closed"
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 sm:px-5">
                    <div className="dl-faq-divider pt-3">
                      <p className="dl-secondary text-xs sm:text-sm leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
