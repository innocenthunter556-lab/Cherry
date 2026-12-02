"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getBrowserSupabase } from "@/lib/supabase-browser";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const supabase = getBrowserSupabase();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) {
        setError("Invalid email or password");
        return;
      }
      // Verify admin role before entering
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch("/api/admin/me", {
        headers: { Authorization: `Bearer ${session?.access_token ?? ""}` },
      });
      if (!res.ok) {
        await supabase.auth.signOut();
        setError("This account does not have administrator access");
        return;
      }
      router.push("/admin/dashboard");
    } catch {
      setError("Sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-sm border border-gold/30 bg-forest p-8 shadow-2xl"
    >
      <p className="eyebrow text-center !text-gold-light">Sri Chakra Caterers</p>
      <h1 className="display mt-3 text-center text-3xl text-ivory">Admin Login</h1>
      <div className="gold-rule mx-auto mt-4" aria-hidden />
      <label className="mt-8 block text-xs font-semibold uppercase tracking-[0.18em] text-ivory/70" htmlFor="ad-email">
        Email
      </label>
      <input
        id="ad-email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="field mt-2 !border-ivory/20 !bg-forest-deep !text-ivory"
      />
      <label className="mt-5 block text-xs font-semibold uppercase tracking-[0.18em] text-ivory/70" htmlFor="ad-pass">
        Password
      </label>
      <input
        id="ad-pass"
        type="password"
        required
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="field mt-2 !border-ivory/20 !bg-forest-deep !text-ivory"
      />
      {error && <p className="mt-4 text-sm text-red-300">{error}</p>}
      <button type="submit" disabled={loading} className="btn btn-gold mt-7 w-full disabled:opacity-50">
        {loading ? "Signing in…" : "Sign In"}
      </button>
    </form>
  );
}
