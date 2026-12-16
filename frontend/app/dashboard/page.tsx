"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const API_BASE = "http://localhost:5002";

type User = {
  email: string;
  role: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [adminResult, setAdminResult] = useState<string | null>(null);

  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch(`${API_BASE}/api/me`, {
          credentials: "include",
        });
        if (!res.ok) {
          router.replace("/login");
          return;
        }
        const data = await res.json();
        setUser(data);
      } catch {
        router.replace("/login");
      }
    }
    checkSession();
  }, [router]);

  async function testAdminRoute() {
    setAdminResult("Checking...");
    const res = await fetch(`${API_BASE}/api/admin`, {
      credentials: "include",
    });
    const data = await res.json();
    setAdminResult(`${res.status}: ${data.message || data.error}`);
  }

  async function handleLogout() {
    await fetch(`${API_BASE}/api/logout`, {
      method: "POST",
      credentials: "include",
    });
    router.replace("/login");
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#06050a] text-sm text-white/70">
        Verifying session...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#06050a] p-6 text-white">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-white/10 bg-[#111216] p-8">
        <div>
          <p className="text-xs uppercase tracking-widest text-white/50">
            Protected Workspace
          </p>
          <h1 className="mt-1 text-2xl font-semibold">Dashboard</h1>
          <p className="mt-2 text-sm text-white/70">
            Signed in as <span className="font-mono text-white">{user.email}</span>{" "}
            (<span className="font-mono text-emerald-400">{user.role}</span>)
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={testAdminRoute}
            className="w-full rounded-full bg-white py-2.5 text-sm font-medium text-black transition hover:bg-white/90"
          >
            Test /api/admin (RBAC Check)
          </button>

          {adminResult && (
            <p className="rounded-xl bg-white/5 px-3 py-2 font-mono text-xs text-white/80">
              {adminResult}
            </p>
          )}

          <button
            onClick={handleLogout}
            className="w-full rounded-full border border-white/15 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/10"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
