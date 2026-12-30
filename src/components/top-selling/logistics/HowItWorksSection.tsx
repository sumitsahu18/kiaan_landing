import { howItWorksSteps } from "./landingData";

export default function HowItWorksSection() {
  return (
    <section
      id="workflow"
      className="py-10 lg:py-12 border-t scroll-mt-24"
      style={{ borderColor: "var(--l-border-section)" }}
    >
      <div className="l-section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <p
              className="text-xs font-bold uppercase tracking-[0.16em] mb-2"
              style={{ color: "var(--l-text-accent)" }}
            >
              How The Software Works
            </p>
            <h2
              className="l-font-display text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ color: "var(--l-text-primary)" }}
            >
              From Booking Intake to Paid Invoice in Four Connected Stages
            </h2>
          </div>
          <p
            className="text-sm max-w-md leading-relaxed"
            style={{ color: "var(--l-text-body)" }}
          >
            A clear, repeatable workflow keeping dispatch, yard staff, drivers, accounts, and
            customers synchronized in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {howItWorksSteps.map((step) => (
            <div
              key={step.number}
              className="l-surface-card rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <span
                    className="inline-flex items-center justify-center h-8 w-8 rounded-lg l-font-display font-bold text-xs shrink-0"
                    style={{
                      backgroundColor: "var(--l-step-badge-bg)",
                      color: "var(--l-step-badge-text)",
                    }}
                  >
                    {step.number}
                  </span>
                  <h3
                    className="l-font-display text-base font-bold leading-snug"
                    style={{ color: "var(--l-text-primary)" }}
                  >
                    {step.title}
                  </h3>
                </div>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: "var(--l-text-body)" }}
                >
                  {step.description}
                </p>
              </div>
              <div
                className="mt-4 h-1 w-10 rounded-full"
                style={{ backgroundColor: "var(--l-step-bar-bg)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
