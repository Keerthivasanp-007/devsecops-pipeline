"use client";

import { useEffect, useState } from "react";
import { Classic } from "@theme-toggles/react";
import "@theme-toggles/react/styles/classic.css";

type ProbeRecord = {
  id: string;
  endpoint: string;
  status: number | "ERR";
  latencyMs: number;
  timestamp: string;
  ok: boolean;
  payload: string;
};

export default function NotionDevSecOpsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [status, setStatus] = useState<"idle" | "loading" | "healthy" | "error">("idle");
  const [records, setRecords] = useState<ProbeRecord[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "ok" | "err">("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  async function runHealthCheck() {
    setStatus("loading");
    const start = performance.now();

    try {
      const res = await fetch("http://localhost:5002/health", {
        method: "GET",
        credentials: "include",
      });
      const elapsed = Math.round(performance.now() - start);
      const data = await res.json();
      const formatted = JSON.stringify(data, null, 2);

      const entry: ProbeRecord = {
        id: `doc-${records.length + 1}`,
        endpoint: "GET /health",
        status: res.status,
        latencyMs: elapsed,
        timestamp: new Date().toLocaleTimeString(),
        ok: res.ok,
        payload: formatted,
      };

      setStatus(res.ok ? "healthy" : "error");
      setRecords((prev) => [entry, ...prev.slice(0, 14)]);
      setSelectedId(entry.id);
    } catch (err) {
      const elapsed = Math.round(performance.now() - start);
      const formatted = JSON.stringify(
        {
          error: "Network or CORS block",
          detail: err instanceof Error ? err.message : "Unknown error",
        },
        null,
        2
      );

      const entry: ProbeRecord = {
        id: `doc-${records.length + 1}`,
        endpoint: "GET /health",
        status: "ERR",
        latencyMs: elapsed,
        timestamp: new Date().toLocaleTimeString(),
        ok: false,
        payload: formatted,
      };

      setStatus("error");
      setRecords((prev) => [entry, ...prev.slice(0, 14)]);
      setSelectedId(entry.id);
    }
  }

  const activeRecord =
    records.find((r) => r.id === selectedId) ?? records[0] ?? null;

  const filteredRecords = records.filter((r) => {
    if (filter === "ok" && !r.ok) return false;
    if (filter === "err" && r.ok) return false;
    if (
      search.trim() &&
      !r.id.toLowerCase().includes(search.toLowerCase()) &&
      !String(r.status).toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const statusPillClass =
    status === "healthy"
      ? "bg-[#e7f3ef] text-[#0f7b6c] dark:bg-[#1f3a34] dark:text-[#6ee7b7]"
      : status === "error"
      ? "bg-[#fbe4e4] text-[#e03e3e] dark:bg-[#3d2222] dark:text-[#fca5a5]"
      : "bg-[#f1f1ef] text-[#787774] dark:bg-[#262626] dark:text-[#9b9a97]";

  return (
    <div className="flex min-h-screen bg-[#ffffff] text-[#37352f] font-sans antialiased transition-colors dark:bg-[#191919] dark:text-[#e6e6e4]">
      {/* Collapsible Warm Stone Left Sidebar */}
      {sidebarOpen && (
        <aside className="hidden w-60 shrink-0 border-r border-[#e9e9e7] bg-[#f7f6f3] p-4 transition-colors dark:border-[#2f2f2f] dark:bg-[#202020] md:flex md:flex-col md:justify-between">
          <div className="space-y-6">
            <div className="px-2">
              <p className="text-sm font-semibold tracking-tight">
                DevSecOps Wiki
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#787774] dark:text-[#9b9a97]">
                kinger · workspace
              </p>
            </div>

            <div className="space-y-1">
              <p className="px-2 pb-1 text-[11px] font-medium uppercase tracking-wider text-[#787774] dark:text-[#9b9a97]">
                Pages
              </p>
              {[
                "Health Check Runbook",
                "CORS Configuration",
                "Flask Endpoints",
                "Probe Archive",
              ].map((page, idx) => (
                <button
                  key={page}
                  type="button"
                  className={`flex w-full items-center rounded-md px-2.5 py-1.5 text-left text-sm transition ${
                    idx === 0
                      ? "bg-[#e9e9e7]/70 font-medium text-[#37352f] dark:bg-[#2f2f2f] dark:text-[#e6e6e4]"
                      : "text-[#787774] hover:bg-[#e9e9e7]/50 hover:text-[#37352f] dark:text-[#9b9a97] dark:hover:bg-[#2a2a2a] dark:hover:text-[#e6e6e4]"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#e9e9e7] bg-[#f1f1ef] p-3 text-xs text-[#787774] dark:border-[#2f2f2f] dark:bg-[#262626] dark:text-[#9b9a97]">
            <p className="font-medium text-[#37352f] dark:text-[#e6e6e4]">
              Local Backend
            </p>
            <p className="mt-1 truncate font-mono text-[11px]">
              http://localhost:5002
            </p>
          </div>
        </aside>
      )}

      {/* Main Document Column */}
      <div className="flex flex-1 flex-col">
        {/* Top Breadcrumb Bar */}
        <header className="sticky top-0 z-10 flex h-12 items-center justify-between border-b border-[#e9e9e7] bg-[#ffffff]/95 px-4 backdrop-blur transition-colors dark:border-[#2f2f2f] dark:bg-[#191919]/95">
          <div className="flex items-center gap-2.5 text-sm">
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="hidden rounded-full border border-[#e9e9e7] bg-[#f7f6f3] px-2.5 py-0.5 text-xs font-medium text-[#787774] transition-all duration-200 hover:scale-[1.03] hover:text-[#37352f] active:scale-[0.98] dark:border-[#2f2f2f] dark:bg-[#262626] dark:text-[#9b9a97] dark:hover:text-[#e6e6e4] md:inline-flex"
            >
              {sidebarOpen ? "Hide" : "Pages"}
            </button>
            <span className="text-[#787774] dark:text-[#9b9a97]">
              DevSecOps
            </span>
            <span className="text-[#787774] dark:text-[#9b9a97]">/</span>
            <span className="font-medium">Health Check Runbook</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e9e9e7] bg-[#f7f6f3] text-base text-[#37352f] transition-all duration-200 hover:scale-[1.05] dark:border-[#2f2f2f] dark:bg-[#262626] dark:text-[#e6e6e4]">
              <Classic
                toggled={darkMode}
                onClick={() => setDarkMode((v) => !v)}
              />
            </div>

            <button
              type="button"
              onClick={runHealthCheck}
              disabled={status === "loading"}
              className="rounded-full bg-gradient-to-r from-[#2383e2] to-[#3b96f3] px-4 py-1 text-xs font-medium text-white transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_4px_16px_rgba(35,131,226,0.35)] active:scale-[0.98] disabled:opacity-50"
            >
              {status === "loading" ? "Probing..." : "Run Health Check"}
            </button>
          </div>
        </header>

        {/* Centered Paper Canvas */}
        <main className="mx-auto w-full max-w-4xl space-y-8 px-6 py-10 leading-relaxed">
          {/* Document Title & Inline Properties */}
          <section className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tight">
              Flask Pipeline Health &amp; CORS Runbook
            </h1>

            {/* Notion-style Property Table */}
            <div className="space-y-2 border-y border-[#e9e9e7] py-4 text-sm dark:border-[#2f2f2f]">
              <div className="grid grid-cols-3 items-center gap-4">
                <span className="text-[#787774] dark:text-[#9b9a97]">
                  Status
                </span>
                <div className="col-span-2">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-xs font-medium uppercase ${statusPillClass}`}
                  >
                    {status === "idle" ? "Standby" : status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 items-center gap-4">
                <span className="text-[#787774] dark:text-[#9b9a97]">
                  Endpoint
                </span>
                <span className="col-span-2 font-mono text-xs">
                  GET http://localhost:5002/health
                </span>
              </div>

              <div className="grid grid-cols-3 items-center gap-4">
                <span className="text-[#787774] dark:text-[#9b9a97]">
                  Last Latency
                </span>
                <span className="col-span-2 font-mono text-xs tabular-nums">
                  {activeRecord ? `${activeRecord.latencyMs} ms` : "—"}
                </span>
              </div>
            </div>
          </section>

          {/* Warm Callout Box for Active JSON Payload */}
          <section className="rounded-lg border border-[#e9e9e7] bg-[#f1f1ef] p-5 dark:border-[#2f2f2f] dark:bg-[#262626]">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#787774] dark:text-[#9b9a97]">
                Active Response Block · {activeRecord ? activeRecord.id : "Ready"}
              </p>
              <span className="font-mono text-[11px] text-[#787774] dark:text-[#9b9a97]">
                credentials: include
              </span>
            </div>

            <pre className="overflow-x-auto rounded-md border border-[#e9e9e7] bg-[#ffffff] p-4 font-mono text-xs leading-relaxed text-[#37352f] dark:border-[#2f2f2f] dark:bg-[#191919] dark:text-[#e6e6e4]">
              {activeRecord
                ? activeRecord.payload
                : '{\n  "note": "Click Run Health Check in the top bar to capture a live response."\n}'}
            </pre>
          </section>

          {/* Inline Database Section: Slash/Filter Bar + Log Rows */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold tracking-tight">
                Probe Log Database
              </h2>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="/ Filter by ID or code..."
                  className="w-48 rounded-full border border-[#e9e9e7] bg-[#f7f6f3] px-3 py-1 text-xs text-[#37352f] placeholder:text-[#787774] focus:border-[#2383e2] focus:outline-none dark:border-[#2f2f2f] dark:bg-[#262626] dark:text-[#e6e6e4] dark:placeholder:text-[#9b9a97]"
                />

                <div className="flex items-center gap-1">
                  {(["all", "ok", "err"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] ${
                        filter === tab
                          ? "bg-gradient-to-r from-[#2383e2] to-[#3b96f3] text-white"
                          : "bg-[#f1f1ef] text-[#787774] hover:text-[#37352f] dark:bg-[#262626] dark:text-[#9b9a97] dark:hover:text-[#e6e6e4]"
                      }`}
                    >
                      {tab === "all" ? "All" : tab === "ok" ? "Healthy" : "Blocked"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-[#e9e9e7] dark:border-[#2f2f2f]">
              {filteredRecords.length === 0 ? (
                <p className="p-8 text-center text-sm text-[#787774] dark:text-[#9b9a97]">
                  No probe entries yet.
                </p>
              ) : (
                <div className="divide-y divide-[#e9e9e7] dark:divide-[#2f2f2f]">
                  {filteredRecords.map((rec) => (
                    <button
                      key={rec.id}
                      type="button"
                      onClick={() => setSelectedId(rec.id)}
                      className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm transition hover:bg-[#f7f6f3] dark:hover:bg-[#202020] ${
                        activeRecord?.id === rec.id
                          ? "bg-[#f7f6f3] dark:bg-[#202020]"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#787774] dark:text-[#9b9a97]">
                          {rec.id}
                        </span>
                        <span className="font-medium">{rec.endpoint}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-medium ${
                            rec.ok
                              ? "bg-[#e7f3ef] text-[#0f7b6c] dark:bg-[#1f3a34] dark:text-[#6ee7b7]"
                              : "bg-[#fbe4e4] text-[#e03e3e] dark:bg-[#3d2222] dark:text-[#fca5a5]"
                          }`}
                        >
                          {rec.ok ? `${rec.status} OK` : rec.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 font-mono text-xs tabular-nums text-[#787774] dark:text-[#9b9a97]">
                        <span>{rec.latencyMs}ms</span>
                        <span>{rec.timestamp}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
