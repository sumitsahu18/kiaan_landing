import { WORKFLOW_STEPS } from "./platformData";

export default function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="relative isolate py-10 sm:py-12 overflow-hidden scroll-mt-24"
    >
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent z-0"
        aria-hidden="true"
      />
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-indigo-500/15 blur-[140px] pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-300 mb-3">
            How It Works
          </p>
          <h2 className="hx-font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Streamlined Flow From Setup to Daily Ops
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
            A clear four-stage workflow designed so property managers,
            accountants, owners, and residents stay aligned from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW_STEPS.map((item, idx) => (
            <div key={item.step} className="relative flex flex-col">
              <div className="glass-card rounded-[26px] p-6 h-full flex flex-col relative overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                  <span className="hx-font-display text-3xl font-black text-gold-gradient tracking-tight">
                    {item.step}
                  </span>
                  {idx < WORKFLOW_STEPS.length - 1 && (
                    <span
                      className="hidden lg:block h-px flex-1 ml-4 bg-gradient-to-r from-blue-400/40 to-transparent"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="hx-font-display text-lg font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
