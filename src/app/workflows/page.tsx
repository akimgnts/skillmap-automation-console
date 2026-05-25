"use client";

import { useEffect, useState } from "react";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import type { ApiEnvelope, WorkflowItem } from "@/types/skillmap";

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState<WorkflowItem[]>([]);
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    const params = new URLSearchParams({ limit: "20" });
    if (status) params.set("status", status);
    if (type) params.set("type", type);

    async function load() {
      const response = await fetch(`/api/workflows?${params.toString()}`).then(
        (res) => res.json() as Promise<ApiEnvelope<WorkflowItem[], { status?: string; type?: string; limit: number }>>,
      );
      setWorkflows(response.data);
    }

    void load();
  }, [status, type]);

  return (
    <SectionCard
      title="Workflow console"
      subtitle="Semi-synthetic automation runs grounded in real domain and skill evidence."
      actions={
        <div className="flex flex-wrap gap-3">
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-2xl border border-white/8 bg-white/4 px-4 py-2.5 text-sm text-white outline-none"
          >
            <option value="">All statuses</option>
            <option value="healthy">healthy</option>
            <option value="degraded">degraded</option>
          </select>
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
            className="rounded-2xl border border-white/8 bg-white/4 px-4 py-2.5 text-sm text-white outline-none"
          >
            <option value="">All types</option>
            <option value="ingestion">ingestion</option>
            <option value="enrichment">enrichment</option>
            <option value="classification">classification</option>
            <option value="reporting">reporting</option>
            <option value="sync">sync</option>
          </select>
        </div>
      }
    >
      <div className="grid gap-4 xl:grid-cols-2">
        {workflows.map((workflow) => (
          <div key={workflow.workflow_id} className="rounded-3xl border border-white/8 bg-white/4 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-white">{workflow.name}</p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {workflow.type} · {workflow.trigger} · last run {new Date(workflow.last_run_at).toLocaleString()}
                </p>
              </div>
              <StatusBadge value={workflow.status} />
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <div className="rounded-2xl bg-black/10 p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Throughput</p>
                <p className="mt-2 text-sm text-white">{workflow.throughput_estimate}</p>
              </div>
              <div className="rounded-2xl bg-black/10 p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Success rate</p>
                <p className="mt-2 text-sm text-white">{Math.round(workflow.success_rate * 100)}%</p>
              </div>
              <div className="rounded-2xl bg-black/10 p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Evidence refs</p>
                <p className="mt-2 text-sm text-white">
                  {(workflow.evidence_refs.skills?.length ?? 0) +
                    (workflow.evidence_refs.domains?.length ?? 0)}
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm text-[var(--muted)]">
              <p>Domains: {workflow.input_domains.join(" · ")}</p>
              <p>Skills: {workflow.input_skills.join(" · ")}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
