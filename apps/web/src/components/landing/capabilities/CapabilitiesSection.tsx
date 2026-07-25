const capabilities = [
  "Multi-agent orchestration",
  "Repository intelligence",
  "Secure code execution",
  "Automated test generation",
  "Architecture planning",
  "Security vulnerability review",
];

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="mx-auto max-w-[1450px] px-5 py-20 md:px-10 md:py-28"
    >
      <div className="grid gap-14 lg:grid-cols-[0.72fr_1fr]">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em]">
            System capabilities
          </p>

          <h2 className="mt-5 text-5xl font-black uppercase leading-[0.9] tracking-[-0.055em] md:text-7xl">
            One system.
            <span className="block text-black/25">Full lifecycle.</span>
          </h2>
        </div>

        <div className="border-t border-black">
          {capabilities.map((capability, index) => (
            <div
              key={capability}
              className="group flex items-center justify-between border-b border-black/20 py-5 transition-all duration-300 hover:bg-[#e4e7eb] hover:px-4"
            >
              <div className="flex items-center gap-5">
                <span className="font-mono text-xs text-black/40">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="text-lg font-bold md:text-xl">{capability}</p>
              </div>

              <span className="text-xl transition group-hover:translate-x-1">
                →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}