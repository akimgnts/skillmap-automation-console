"use client";

import { useEffect, useState } from "react";
import { SectionCard } from "@/components/section-card";
import type { ApiEnvelope, InsightItem, InsightsSnapshot } from "@/types/skillmap";

function InsightList({
  title,
  items,
}: {
  title: string;
  items: InsightItem[];
}) {
  return (
    <div className="rounded-3xl border border-white/8 bg-white/4 p-5">
      <h3 className="text-sm font-medium text-white">{title}</h3>
      <div className="mt-4 space-y-3">
        {items.map((item, index) => (
          <div key={`${title}-${item.title ?? item.label ?? item.domain ?? index}`} className="rounded-2xl bg-black/10 p-4">
            <p className="text-sm text-white">{item.title ?? item.label ?? item.domain}</p>
            {item.summary ? <p className="mt-1 text-sm text-[var(--muted)]">{item.summary}</p> : null}
            {item.frequency ? (
              <p className="mt-2 text-xs text-cyan-300">Frequency {item.frequency}</p>
            ) : null}
            {item.count ? <p className="mt-2 text-xs text-cyan-300">Count {item.count}</p> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function InsightsPage() {
  const [insights, setInsights] = useState<InsightsSnapshot | null>(null);

  useEffect(() => {
    async function load() {
      const response = await fetch("/api/insights").then(
        (res) => res.json() as Promise<ApiEnvelope<InsightsSnapshot, Record<string, never>>>,
      );
      setInsights(response.data);
    }

    void load();
  }, []);

  if (!insights) {
    return <div className="panel rounded-3xl p-6 text-sm text-[var(--muted)]">Loading insights…</div>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <SectionCard title="AI and automation insights" subtitle="Semi-synthetic signals derived from real market structure.">
        <div className="space-y-4">
          {insights.highlights.map((item) => (
            <div key={item.insight_id} className="rounded-3xl border border-white/8 bg-white/4 p-5">
              <p className="text-sm font-medium text-white">{item.title}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">{item.summary}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <InsightList title="Emerging skill clusters" items={insights.emerging_skill_clusters.slice(0, 6)} />
      <InsightList title="Domain pressure signals" items={insights.domain_pressure_signals.slice(0, 6)} />
      <InsightList title="Automation opportunities" items={insights.automation_opportunities.slice(0, 6)} />
      <InsightList title="Market anomalies" items={insights.market_anomalies.slice(0, 6)} />
    </div>
  );
}
