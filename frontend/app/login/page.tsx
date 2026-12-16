"use client";

import { useEffect, useState } from "react";
import { Classic } from "@theme-toggles/react";
import "@theme-toggles/react/styles/classic.css";
import { useRouter } from "next/navigation";

const API_BASE = "http://localhost:5002";

export default function FramedSplitLoginPage() {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  function fillDemo() {
    setEmail("admin@demo.com");
    setPassword("admin123");
    setError(null);
    setSuccess(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    router.push("/dashboard");


    try {
      const res = await fetch(`${API_BASE}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // Required for browser to accept/send HttpOnly cookies across ports
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }

      setSuccess(`Logged in as ${data.user.email} (${data.user.role})`);
    } catch {
      setError("Could not reach backend on http://localhost:5002");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#06050a] p-4 font-sans antialiased sm:p-8">
      {/* Full-Bleed Ambient Ribbon Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 80% 55% at 15% 20%, rgba(236, 72, 153, 0.55), transparent 60%),
            radial-gradient(ellipse 65% 50% at 85% 75%, rgba(225, 29, 72, 0.5), transparent 60%),
            radial-gradient(ellipse 60% 45% at 45% 65%, rgba(37, 99, 235, 0.45), transparent 65%),
            linear-gradient(135deg, #07050f 0%, #160824 50%, #05070f 100%)
          `,
        }}
      />

      {/* Floating Concentric-Rounded Shell */}
      <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-[28px] bg-[#ffffff] p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.55)] transition-colors dark:border dark:border-white/10 dark:bg-[#111216] lg:min-h-[640px] lg:grid-cols-2">
        {/* LEFT: Nested Rounded Visual Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden rounded-[20px] bg-[#080510] p-9 text-white lg:flex">
          {/* Flowing Abstract Silk/Ribbon Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `
                radial-gradient(110% 60% at 20% 35%, rgba(244, 63, 94, 0.85) 0%, rgba(192, 38, 211, 0.55) 38%, transparent 68%),
                radial-gradient(95% 55% at 75% 52%, rgba(56, 189, 248, 0.78) 0%, rgba(37, 99, 235, 0.5) 42%, transparent 72%),
                radial-gradient(80% 50% at 30% 10%, rgba(236, 72, 153, 0.65) 0%, transparent 60%),
                linear-gradient(180deg, rgba(8,5,16,0.15) 0%, rgba(8,5,16,0.35) 55%, rgba(6,5,10,0.92) 100%)
              `,
            }}
          />

          {/* Top Quote Label + Hairline */}
          <div className="relative z-10 flex items-center gap-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/85">
              DevSecOps Suite
            </span>
            <span className="h-px w-24 bg-white/35" />
          </div>

          {/* Bottom Editorial Headline */}
          <div className="relative z-10 max-w-sm space-y-4">
            <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-white xl:text-5xl">
              Ship Faster.
              <br />
              Break Nothing.
            </h1>
            <p className="text-xs leading-relaxed text-white/75">
              Real-time pipeline verification, CORS telemetry, and automated
              security checks in one unified workspace.
            </p>
          </div>
        </div>

        {/* RIGHT: Clean Auth Form Panel */}
        <div className="relative flex flex-col justify-between px-6 py-8 text-[#111827] transition-colors dark:text-[#f3f4f6] sm:px-12 sm:py-10">
          {/* Top Bar: Wordmark + Theme Toggle */}
          <div className="relative flex items-center justify-center">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#111827] font-mono text-[10px] font-bold text-white dark:bg-[#f3f4f6] dark:text-[#111827]">
                DS
              </span>
              <span className="text-sm font-semibold tracking-tight">
                DevSecOps
              </span>
            </div>

            <div className="absolute right-0 flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-[#f4f5f7] text-lg text-[#111827] transition-all duration-200 hover:scale-[1.05] dark:border-white/10 dark:bg-[#1a1c22] dark:text-[#f3f4f6]">
              <Classic
                toggled={darkMode}
                onClick={() => setDarkMode((v) => !v)}
              />
            </div>
          </div>

          {/* Form Body */}
          <div className="mx-auto my-8 w-full max-w-sm">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">
                {mode === "signin" ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="mt-2 text-xs text-[#6b7280] dark:text-[#9ca3af]">
                {mode === "signin"
                  ? "Enter your email and password to access your workspace"
                  : "Enter your details below to spin up your pipeline"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#374151] dark:text-[#d1d5db]">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl bg-[#f4f5f7] px-4 py-3 text-sm text-[#111827] placeholder:text-[#9ca3af] transition focus:outline-none focus:ring-2 focus:ring-[#111827]/20 dark:bg-[#1a1c22] dark:text-[#f3f4f6] dark:placeholder:text-[#6b7280] dark:focus:ring-white/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#374151] dark:text-[#d1d5db]">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl bg-[#f4f5f7] px-4 py-3 pr-14 text-sm text-[#111827] placeholder:text-[#9ca3af] transition focus:outline-none focus:ring-2 focus:ring-[#111827]/20 dark:bg-[#1a1c22] dark:text-[#f3f4f6] dark:placeholder:text-[#6b7280] dark:focus:ring-white/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[11px] text-[#6b7280] transition hover:text-[#111827] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Remember Me + Fill Demo */}
              <div className="flex items-center justify-between pt-1 text-xs">
                <label className="flex items-center gap-2 text-[#4b5563] dark:text-[#9ca3af]">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-[#111827] dark:accent-[#f3f4f6]"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={fillDemo}
                  className="font-medium text-[#111827] transition hover:underline dark:text-[#f3f4f6]"
                >
                  Fill Demo Account
                </button>
              </div>

              {error && (
                <p className="rounded-xl bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              {success && (
                <p className="rounded-xl bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-400">
                  {success}
                </p>
              )}

              {/* Primary Pill CTA */}
              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-full bg-gradient-to-r from-[#09090b] to-[#27272a] py-3 text-sm font-medium text-white transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_10px_28px_rgba(9,9,11,0.28)] active:scale-[0.98] disabled:opacity-60 dark:from-[#f9fafb] dark:to-[#d1d5db] dark:text-[#09090b] dark:hover:shadow-[0_10px_28px_rgba(255,255,255,0.18)]"
              >
                {loading
                  ? "Signing in..."
                  : mode === "signin"
                    ? "Sign In"
                    : "Create Account"}
              </button>

              {/* Secondary OAuth Pill */}
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2.5 rounded-full border border-black/10 bg-transparent py-3 text-sm font-medium text-[#111827] transition-all duration-200 hover:scale-[1.03] hover:bg-[#f4f5f7] active:scale-[0.98] dark:border-white/15 dark:text-[#f3f4f6] dark:hover:bg-[#1a1c22]"
              >
                <span className="font-mono text-xs font-bold">G</span>
                <span>Continue with Google</span>
              </button>
            </form>
          </div>

          {/* Bottom Mode Switcher */}
          <p className="text-center text-xs text-[#6b7280] dark:text-[#9ca3af]">
            {mode === "signin"
              ? "Don't have an account? "
              : "Already have an account? "}
            <button
              type="button"
              onClick={() =>
                setMode((m) => (m === "signin" ? "signup" : "signin"))
              }
              className="font-semibold text-[#111827] transition hover:underline dark:text-[#f3f4f6]"
            >
              {mode === "signin" ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
