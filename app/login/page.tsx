"use client";

// Auth-gated, live-data page — never statically prerender it at build
// time (would run without request context / real env values).
export const dynamic = "force-dynamic";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  );
}

// useSearchParams() (used below for the post-login "?next=" redirect) opts
// the component into client-side rendering, so Next 15 requires a Suspense
// boundary around it or the production build fails on prerender.
function LoginForm() {
  const supabase = createClient();
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (error) {
      setError("That email or password isn't right. Try again.");
      return;
    }
    router.push(params.get("next") ?? "/dashboard");
  }

  return (
    <div className="min-h-screen bg-stone flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-paper border border-line rounded-ticket p-6 w-full max-w-sm"
      >
        <h1 className="font-display text-xl text-ink mb-1">Curry Points</h1>
        <p className="text-sm text-ink/50 mb-6">Sign in to continue</p>

        <label className="block text-sm text-ink/70 mb-1">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-line rounded-ticket px-3 py-2 mb-4 text-sm bg-white"
          placeholder="you@currypoints.in"
        />

        <label className="block text-sm text-ink/70 mb-1">Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-line rounded-ticket px-3 py-2 mb-4 text-sm bg-white"
        />

        {error && (
          <p className="text-sm text-tamarind mb-4" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 rounded-ticket bg-marigold text-white hover:bg-marigold-dark disabled:opacity-40 text-sm font-medium"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

function LoginFallback() {
  return (
    <div className="min-h-screen bg-stone flex items-center justify-center p-6">
      <div className="bg-paper border border-line rounded-ticket p-6 w-full max-w-sm">
        <p className="text-sm text-ink/50">Loading…</p>
      </div>
    </div>
  );
}
