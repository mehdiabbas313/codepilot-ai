export default function Navbar() {
  return (
    <header className="border-b border-black/15">
      <nav className="mx-auto flex max-w-[1450px] items-center justify-between px-5 py-5 md:px-10">
        <a href="#" className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden bg-black">
            <span className="absolute -right-3 -top-3 h-7 w-7 rotate-45 bg-[#9ba7b4]" />

            <span className="relative font-mono text-sm font-bold text-white">
              CP
            </span>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em]">
              CodePilot AI
            </p>

            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-black/50">
              Autonomous Engineering System
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-8 font-mono text-xs uppercase tracking-[0.16em] md:flex">
          <a
            href="#system"
            className="border-b border-transparent pb-1 transition hover:border-black"
          >
            System
          </a>

          <a
            href="#workflow"
            className="border-b border-transparent pb-1 transition hover:border-black"
          >
            Workflow
          </a>

          <a
            href="#capabilities"
            className="border-b border-transparent pb-1 transition hover:border-black"
          >
            Capabilities
          </a>
        </div>

        <button
          type="button"
          className="group flex items-center gap-3 bg-black px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#252525]"
        >
          Enter workspace
          <span className="transition group-hover:translate-x-1">→</span>
        </button>
      </nav>
    </header>
  );
}