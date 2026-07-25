const workflowPhases = [
  {
    number: "01",
    title: "Plan",
    description:
      "Requirements are converted into architecture, database design and implementation tasks.",
  },
  {
    number: "02",
    title: "Build",
    description:
      "Specialized agents generate frontend, backend, tests and documentation in parallel.",
  },
  {
    number: "03",
    title: "Verify",
    description:
      "Code is tested, reviewed, scanned for vulnerabilities and fixed before delivery.",
  },
];

export default function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="border-y border-black bg-[#111111] text-white"
    >
      <div className="mx-auto grid max-w-[1450px] lg:grid-cols-[0.38fr_1fr]">
        <div className="border-b border-white/15 p-8 md:p-12 lg:border-b-0 lg:border-r">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9ba7b4]">
            Engineering protocol
          </p>

          <h2 className="mt-6 text-5xl font-black uppercase leading-[0.9] tracking-[-0.055em] md:text-6xl">
            Not another
            <span className="block text-white/25">code chatbot.</span>
          </h2>

          <p className="mt-8 max-w-md leading-7 text-white/55">
            Every request moves through a controlled software-engineering
            process. Generated output is not accepted until it has been tested
            and reviewed.
          </p>
        </div>

        <div className="grid md:grid-cols-3">
          {workflowPhases.map((phase) => (
            <article
              key={phase.number}
              className="group min-h-[360px] border-b border-white/15 p-8 transition duration-300 hover:bg-white/[0.06] md:border-b-0 md:border-r md:last:border-r-0 md:p-10"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
                  Phase {phase.number}
                </p>

                <span className="text-2xl text-white/50 transition duration-300 group-hover:rotate-45 group-hover:text-white">
                  +
                </span>
              </div>

              <h3 className="mt-20 text-4xl font-black uppercase tracking-[-0.04em]">
                {phase.title}
              </h3>

              <p className="mt-6 text-sm leading-7 text-white/55 transition group-hover:text-white/75">
                {phase.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}