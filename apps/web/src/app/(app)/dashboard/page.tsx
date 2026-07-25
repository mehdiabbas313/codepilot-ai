import { auth } from "@/auth";
import LogoutButton from "@/components/auth/LogoutButton";

export default async function DashboardPage() {
  const session = await auth();

  return (
    <main className="min-h-screen bg-[#f1efe7] px-5 py-10 text-black md:px-10">
      <div className="mx-auto max-w-[1450px]">
        <header className="flex items-center justify-between border-b border-black pb-6">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em]">
              CodePilot AI
            </p>

            <h1 className="mt-2 text-4xl font-black uppercase tracking-[-0.05em] md:text-6xl">
              Dashboard
            </h1>
          </div>

          <LogoutButton />
        </header>

        <section className="mt-12 border border-black bg-white/40 p-6 md:p-10">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-black/50">
            Active session
          </p>

          <h2 className="mt-4 text-3xl font-black">
            Welcome, {session?.user?.name ?? "Engineer"}
          </h2>

          <p className="mt-3 text-sm text-black/60">
            {session?.user?.email}
          </p>
        </section>
      </div>
    </main>
  );
}