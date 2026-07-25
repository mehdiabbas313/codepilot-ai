"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setIsLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setIsLoading(false);

    if (result?.error) {
      setError("Invalid email or password.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="w-full rounded-[36px] border border-black/5 bg-white p-12 shadow-[0_40px_120px_rgba(0,0,0,0.12)] backdrop-blur-xl">
      <div className="text-center">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff5c35]">
          Account Access
        </p>

        <h1 className="mt-4 text-4xl font-black tracking-[-0.05em] text-black md:text-5xl">
          Welcome back
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-black/55">
          Sign in to continue to your CodePilot AI engineering workspace.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label
            htmlFor="email"
            className="text-sm font-semibold text-black"
          >
            Email address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="demo@codepilot.ai"
            className="mt-2 h-14 w-full rounded-xl border border-black/10 bg-neutral-50 px-4 text-base outline-none transition-all duration-200 placeholder:text-black/35 focus:border-[#ff5c35] focus:bg-white focus:ring-4 focus:ring-[#ff5c35]/10"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="text-sm font-semibold text-black"
            >
              Password
            </label>

            <button
              type="button"
              className="text-xs font-semibold text-black/55 transition hover:text-black"
            >
              Forgot password?
            </button>
          </div>

          <div className="relative mt-2">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="h-14 w-full rounded-xl border border-black/10 bg-neutral-50 px-4 pr-20 text-base outline-none transition-all duration-200 placeholder:text-black/35 focus:border-[#ff5c35] focus:bg-white focus:ring-4 focus:ring-[#ff5c35]/10"
            />

            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold uppercase tracking-[0.08em] text-black/50 transition hover:text-black"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        {error ? (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isLoading}
          className="h-14 w-full rounded-xl bg-black text-sm font-bold uppercase tracking-[0.12em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff5c35] hover:text-black hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <div className="mt-6 rounded-2xl border border-black/10 bg-[#f7f7f5] p-5 text-center">
        <p className="text-sm font-bold text-black">Demo account</p>

        <div className="mt-3 space-y-1 font-mono text-xs text-black/60">
          <p>demo@codepilot.ai</p>
          <p>password123</p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEmail("demo@codepilot.ai");
            setPassword("password123");
          }}
          className="mt-4 rounded-lg border border-black/15 bg-white px-4 py-2 text-xs font-bold transition hover:border-black hover:bg-black hover:text-white"
        >
          Use demo credentials
        </button>
      </div>

      <div className="mt-7 text-center">
        <p className="text-sm text-black/55">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-bold text-black underline decoration-black/30 underline-offset-4 transition hover:decoration-black"
          >
            Create account
          </Link>
        </p>

        <Link
          href="/"
          className="mt-5 inline-block font-mono text-xs font-bold uppercase tracking-[0.12em] text-black/50 transition hover:text-black"
        >
          ← Back to home
        </Link>
      </div>
    </div>
  );
}