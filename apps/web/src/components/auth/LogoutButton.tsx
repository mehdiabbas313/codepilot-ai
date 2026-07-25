"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="border border-black px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] transition hover:bg-black hover:text-white"
    >
      Sign out
    </button>
  );
}