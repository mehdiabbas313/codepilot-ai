export default function CtaSection() {
  return (
    <section className="border-t border-black bg-[#ff5c35]">
      <div className="mx-auto flex max-w-[1450px] flex-col items-start justify-between gap-10 px-5 py-14 md:flex-row md:items-end md:px-10 md:py-20">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em]">
            Initialize CodePilot AI
          </p>

          <h2 className="mt-5 max-w-4xl text-5xl font-black uppercase leading-[0.86] tracking-[-0.06em] md:text-7xl">
            Stop prompting.
            <span className="block">Start engineering.</span>
          </h2>
        </div>

        <button
          type="button"
          className="group flex shrink-0 items-center gap-12 bg-black px-7 py-5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-black"
        >
          Launch workspace
          <span className="transition group-hover:translate-x-1">↗️</span>
        </button>
      </div>
    </section>
  );
}