"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  BrainCircuit,
  Cable,
  GitBranch,
  Radar,
} from "lucide-react";
import type { ReactNode } from "react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/skills", label: "Skills", icon: Radar },
  { href: "/workflows", label: "Workflows", icon: GitBranch },
  { href: "/webhooks", label: "Webhooks", icon: Cable },
  { href: "/insights", label: "Insights", icon: BrainCircuit },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 px-4 py-4 md:px-6">
        <aside className="panel sticky top-4 hidden h-[calc(100vh-2rem)] w-72 shrink-0 rounded-3xl p-5 lg:flex lg:flex-col">
          <div className="flex items-center gap-3 border-b border-white/8 pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-300/20">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">SkillMap</p>
              <p className="text-xs text-[var(--muted)]">Automation Console</p>
            </div>
          </div>

          <nav className="mt-6 flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                    active
                      ? "bg-cyan-400/10 text-white ring-1 ring-cyan-300/20"
                      : "text-[var(--muted)] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-2xl border border-white/8 bg-white/4 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
              Snapshot mode
            </p>
            <p className="mt-2 text-sm text-[var(--muted-strong)]">
              Local snapshot backed by structured RH data. No live database dependency.
            </p>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="panel rounded-3xl px-5 py-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/80">
                  Local snapshot · API-first · No live DB dependency
                </p>
                <h1 className="mt-1 text-lg font-semibold text-white">
                  Internal automation and market intelligence console
                </h1>
              </div>
              <div className="chip inline-flex items-center rounded-full px-3 py-1 text-xs text-[var(--muted-strong)]">
                Powered by structured RH data snapshot
              </div>
            </div>
          </div>

          <main className="min-w-0 flex-1">{children}</main>

          <div className="px-2 pb-4 text-right text-xs text-[var(--muted)]">
            Powered by structured RH data snapshot
          </div>
        </div>
      </div>
    </div>
  );
}
