"use client";

import { useEffect, useState } from "react";
import { BarChart3, BrainCircuit, Cable, Globe2, Radar, Sparkles } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { SectionCard } from "@/components/section-card";
import { StatCard } from "@/components/stat-card";
import { StatusBadge } from "@/components/status-badge";
import type {
  ApiEnvelope,
  InsightItem,
  InsightsSnapshot,
  OverviewSnapshot,
  WebhookEventItem,
  WorkflowItem,
} from "@/types/skillmap";

export default function DashboardPage() {
  const [overview, setOverview] = useState<OverviewSnapshot | null>(null);
  const [workflows, setWorkflows] = useState<WorkflowItem[]>([]);
  const [webhooks, setWebhooks] = useState<WebhookEventItem[]>([]);
  const [insights, setInsights] = useState<InsightsSnapshot | null>(null);

  useEffect(() => {
    async function load() {
      const [overviewResponse, workflowsResponse, webhooksResponse, insightsResponse] =
        await Promise.all([
          fetch("/api/overview").then((res) =>
            res.json() as Promise<ApiEnvelope<OverviewSnapshot, Record<string, never>>>,
          ),
          fetch("/api/workflows?limit=5").then((res) =>
            res.json() as Promise<ApiEnvelope<WorkflowItem[], { limit: number }>>,
          ),
          fetch("/api/webhooks?limit=8").then((res) =>
            res.json() as Promise<ApiEnvelope<WebhookEventItem[], { limit: number }>>,
          ),
          fetch("/api/insights").then((res) =>
            res.json() as Promise<ApiEnvelope<InsightsSnapshot, Record<string, never>>>,
          ),
        ]);

      setOverview(overviewResponse.data);
      setWorkflows(workflowsResponse.data);
      setWebhooks(webhooksResponse.data);
      setInsights(insightsResponse.data);
    }

    void load();
  }, []);

  if (!overview || !insights) {
    return <div className="panel rounded-3xl p-6 text-sm text-[var(--muted)]">Loading snapshot…</div>;
  }

  const highlightInsights = insights.highlights.slice(0, 2) as InsightItem[];
  const chartData = overview.top_domains.slice(0, 6).map((item) => ({
    name: item.domain,
    count: item.count,
  }));

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Offers exported"
          value={overview.totals.offers}
          hint={`${overview.export_metadata.total_source_rows} source rows available`}
          icon={<Globe2 className="h-5 w-5" />}
        />
        <StatCard
          label="Skills indexed"
          value={overview.totals.skills}
          hint="Normalized and co-occurrence-ready"
          icon={<Radar className="h-5 w-5" />}
        />
        <StatCard
          label="Workflow templates"
          value={workflows.length}
          hint="Semi-synthetic, traceable to live market structure"
          icon={<BrainCircuit className="h-5 w-5" />}
        />
        <StatCard
          label="Webhook events"
          value={webhooks.length}
          hint="Local event stream replay over snapshot data"
          icon={<Cable className="h-5 w-5" />}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <SectionCard
          title="Domain pressure map"
          subtitle="Top domains in the exported Business France snapshot."
        >
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 18 }}>
                <CartesianGrid stroke="rgba(148,163,184,0.08)" horizontal={false} />
                <XAxis type="number" stroke="#7d90ad" tickLine={false} axisLine={false} />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="#7d90ad"
                  tickLine={false}
                  axisLine={false}
                  width={96}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.03)" }}
                  contentStyle={{
                    backgroundColor: "#0f1724",
                    border: "1px solid rgba(148,163,184,0.16)",
                    color: "#e8eef8",
                  }}
                />
                <Bar dataKey="count" fill="#38bdf8" radius={[0, 10, 10, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard
          title="Signal brief"
          subtitle="Snapshot-generated highlights derived from domain and skill concentration."
        >
          <div className="space-y-4">
            {highlightInsights.map((item) => (
              <div key={item.insight_id} className="rounded-2xl border border-white/8 bg-white/4 p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-xl bg-cyan-400/10 p-2 text-cyan-300">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{item.summary}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <SectionCard title="Top skills" subtitle="Most recurrent signals in exported offers.">
          <div className="space-y-3">
            {overview.top_skills.slice(0, 8).map((item, index) => (
              <div key={item.label} className="flex items-center justify-between rounded-2xl bg-white/4 px-4 py-3">
                <div>
                  <p className="text-sm text-white">{item.label}</p>
                  <p className="text-xs text-[var(--muted)]">Rank #{index + 1}</p>
                </div>
                <span className="text-sm font-medium text-cyan-300">{item.frequency}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Workflow status" subtitle="Automation surfaces built from real market signals.">
          <div className="space-y-3">
            {workflows.map((workflow) => (
              <div key={workflow.workflow_id} className="rounded-2xl bg-white/4 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">{workflow.name}</p>
                    <p className="text-xs text-[var(--muted)]">
                      {workflow.type} · throughput {workflow.throughput_estimate}
                    </p>
                  </div>
                  <StatusBadge value={workflow.status} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Webhook pulse" subtitle="Recent synthetic events anchored to exported entities.">
          <div className="space-y-3">
            {webhooks.slice(0, 6).map((event) => (
              <div key={event.event_id} className="rounded-2xl bg-white/4 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">{event.event_type}</p>
                    <p className="text-xs text-[var(--muted)]">
                      {event.source} · {event.domain} · {event.latency_ms} ms
                    </p>
                  </div>
                  <StatusBadge value={event.status} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Market leaders" subtitle="Most represented titles and companies in the current export.">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm text-[var(--muted-strong)]">
              <BarChart3 className="h-4 w-4 text-cyan-300" />
              Top titles
            </div>
            <div className="space-y-3">
              {overview.top_titles.slice(0, 6).map((item) => (
                <div key={item.title} className="flex items-center justify-between rounded-2xl bg-white/4 px-4 py-3">
                  <span className="text-sm text-white">{item.title}</span>
                  <span className="text-sm text-cyan-300">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm text-[var(--muted-strong)]">
              <BarChart3 className="h-4 w-4 text-cyan-300" />
              Top companies
            </div>
            <div className="space-y-3">
              {overview.top_companies.slice(0, 6).map((item) => (
                <div key={item.company} className="flex items-center justify-between rounded-2xl bg-white/4 px-4 py-3">
                  <span className="text-sm text-white">{item.company}</span>
                  <span className="text-sm text-cyan-300">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
