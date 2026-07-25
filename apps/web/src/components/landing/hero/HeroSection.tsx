const workflow = [
  { label: "Requirements analysis", status: "Complete" },
  { label: "System architecture", status: "Complete" },
  { label: "Database schema", status: "Complete" },
  { label: "Frontend generation", status: "Running" },
  { label: "Automated testing", status: "Queued" },
];

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-[1450px] px-5 py-12 md:px-10 md:py-20">
      <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2.5 w-2.5 bg-[#ff5c35]" />

            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em]">
              Build 001 / System online
            </p>
          </div>

          <h1 className="max-w-4xl text-[clamp(4rem,8vw,8.5rem)] font-black uppercase leading-[0.82] tracking-[-0.075em]">
            Your idea
            <span className="block text-black/25">enters.</span>
            Software
            <span className="relative inline-block">
              leaves.

              <span className="absolute -bottom-1 left-0 -z-10 h-[5px] w-full bg-[#9ba7b4]/60" />
            </span>
          </h1>

          <div className="mt-10 grid gap-8 border-t border-black/20 pt-7 md:grid-cols-[1fr_auto]">
            <p className="max-w-xl text-base leading-7 text-black/65 md:text-lg">
              CodePilot AI turns requirements into architecture, working code,
              automated tests and verified engineering output through
              coordinated autonomous agents.
            </p>

            <div className="flex items-end">
              <p className="font-mono text-[10px] uppercase leading-5 tracking-[0.2em] text-black/45">
                Plan
                <br />
                Generate
                <br />
                Test
                <br />
                Review
                <br />
                Ship
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="group flex items-center justify-between gap-14 bg-black px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#242424]"
            >
              Start a project

              <span className="text-[#9ba7b4] transition group-hover:translate-x-1">
                ↗️
              </span>
            </button>

            <button
              type="button"
              className="border border-black px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] transition hover:bg-black hover:text-white"
            >
              View system
            </button>
          </div>
        </div>

        <div
          id="system"
          className="relative border border-black bg-[#111111] p-2 shadow-[16px_16px_0_#303842]"
        >
          <div className="border border-white/15">
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#9ba7b4]" />

                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                  Mission control
                </p>
              </div>

              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                CP-AI / 001
              </p>
            </div>

            <div className="border-b border-white/15 p-5">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                Active instruction
              </p>

              <div className="border-l-2 border-[#ff5c35] bg-white/[0.04] px-4 py-4">
                <p className="font-mono text-sm leading-6 text-white/90">
                  Build a secure SaaS analytics platform with authentication,
                  PostgreSQL, role-based access and automated tests.
                </p>
              </div>
            </div>

            <div className="p-5">
              <div className="mb-5 flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Agent execution pipeline
                </p>

                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9ba7b4]">
                  63% complete
                </p>
              </div>

              <div className="space-y-1">
                {workflow.map((item, index) => {
                  const isRunning = item.status === "Running";
                  const isComplete = item.status === "Complete";

                  return (
                    <div
                      key={item.label}
                      className="grid grid-cols-[34px_1fr_auto] items-center gap-3 border border-white/10 px-3 py-3"
                    >
                      <span className="font-mono text-[10px] text-white/35">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="font-mono text-xs text-white/75">
                        {item.label}
                      </span>

                      <span
                        className={`font-mono text-[9px] uppercase tracking-[0.15em] ${
                          isRunning
                            ? "text-[#ff8a65]"
                            : isComplete
                              ? "text-[#9ba7b4]"
                              : "text-white/30"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid border-t border-white/15 sm:grid-cols-3">
              <Metric label="Agents" value="08" />
              <Metric label="Tasks" value="24" />
              <Metric label="Tests" value="118" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-white/15 p-5 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
        {label}
      </p>

      <p className="mt-2 font-mono text-2xl font-bold text-white">{value}</p>
    </div>
  );
}