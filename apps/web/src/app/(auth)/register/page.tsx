import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="w-full max-w-md">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.2em]">
        Create workspace
      </p>

      <h2 className="mt-4 text-5xl font-black uppercase tracking-[-0.05em]">
        Start building.
      </h2>

      <p className="mt-4 text-sm leading-6 text-black/60">
        Create your CodePilot AI account and initialize your engineering
        workspace.
      </p>

      <form className="mt-10 space-y-5">
        <div>
          <label
            htmlFor="name"
            className="font-mono text-xs font-bold uppercase tracking-[0.14em]"
          >
            Full name
          </label>

          <input
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            className="mt-2 w-full border border-black bg-transparent px-4 py-4 outline-none transition focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="font-mono text-xs font-bold uppercase tracking-[0.14em]"
          >
            Email address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className="mt-2 w-full border border-black bg-transparent px-4 py-4 outline-none transition focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="font-mono text-xs font-bold uppercase tracking-[0.14em]"
          >
            Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            placeholder="Minimum 8 characters"
            className="mt-2 w-full border border-black bg-transparent px-4 py-4 outline-none transition focus:bg-white"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-black px-5 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#ff5c35] hover:text-black"
        >
          Create account
        </button>
      </form>

      <p className="mt-8 text-sm text-black/60">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-bold text-black underline underline-offset-4"
        >
          Sign in
        </Link>
      </p>

      <Link
        href="/"
        className="mt-8 inline-block font-mono text-xs font-bold uppercase tracking-[0.14em]"
      >
        ← Back to home
      </Link>
    </div>
  );
}