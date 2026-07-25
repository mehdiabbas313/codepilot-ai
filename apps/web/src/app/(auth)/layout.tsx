import type { ReactNode } from "react";

type AuthLayoutProps = {
  children: ReactNode;
};

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="grid min-h-screen bg-[#ecebe6] lg:grid-cols-[42%_58%]">
      <section className="relative hidden overflow-hidden bg-[#111111] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff5c35] font-black text-black">
            CP
          </div>

          <div>
            <p className="text-sm font-bold">CodePilot AI</p>
            <p className="text-xs text-white/45">Autonomous Engineering</p>
          </div>
        </div>

        <div className="relative z-10">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#ff5c35]">
            AI engineering platform
          </p>

          <h1 className="mt-6 max-w-xl text-6xl font-black leading-[0.88] tracking-[-0.06em]">
            Ship better
            <span className="block text-white/35">software faster.</span>
          </h1>

          <p className="mt-7 max-w-md text-base leading-7 text-white/55">
            Plan, generate, test and review production-grade software with
            autonomous engineering agents.
          </p>

          <div className="mt-10 grid max-w-md grid-cols-2 gap-3">
            {[
              "Repository intelligence",
              "Autonomous code review",
              "AI test generation",
              "Secure execution",
            ].map((feature) => (
              <div
                key={feature}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white/70"
              >
                <span className="mr-2 text-[#ff5c35]">●</span>
                {feature}
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
          CodePilot AI ©️ 2026
        </p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-12 md:px-12">
        <div className="w-full max-w-[520px]">{children}</div>
      </section>
    </main>
  );
}