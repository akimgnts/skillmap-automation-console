"use client";

import { useEffect, useState } from "react";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import type { ApiEnvelope, WebhookEventItem } from "@/types/skillmap";

export default function WebhooksPage() {
  const [events, setEvents] = useState<WebhookEventItem[]>([]);
  const [source, setSource] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const params = new URLSearchParams({ limit: "25" });
    if (source) params.set("source", source);
    if (status) params.set("status", status);

    async function load() {
      const response = await fetch(`/api/webhooks?${params.toString()}`).then(
        (res) => res.json() as Promise<ApiEnvelope<WebhookEventItem[], { source?: string; status?: string; limit: number }>>,
      );
      setEvents(response.data);
    }

    void load();
  }, [source, status]);

  return (
    <SectionCard
      title="Webhook event stream"
      subtitle="Local event replay over exported entities and workflow references."
      actions={
        <div className="flex flex-wrap gap-3">
          <select
            value={source}
            onChange={(event) => setSource(event.target.value)}
            className="rounded-2xl border border-white/8 bg-white/4 px-4 py-2.5 text-sm text-white outline-none"
          >
            <option value="">All sources</option>
            <option value="slack">slack</option>
            <option value="notion">notion</option>
            <option value="n8n">n8n</option>
            <option value="github">github</option>
          </select>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-2xl border border-white/8 bg-white/4 px-4 py-2.5 text-sm text-white outline-none"
          >
            <option value="">All statuses</option>
            <option value="delivered">delivered</option>
            <option value="retrying">retrying</option>
            <option value="failed">failed</option>
          </select>
        </div>
      }
    >
      <div className="overflow-hidden rounded-3xl border border-white/8">
        <table className="min-w-full divide-y divide-white/8 text-left text-sm">
          <thead className="bg-white/4 text-[var(--muted)]">
            <tr>
              <th className="px-4 py-3 font-medium">Event</th>
              <th className="px-4 py-3 font-medium">Source</th>
              <th className="px-4 py-3 font-medium">Domain</th>
              <th className="px-4 py-3 font-medium">Latency</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/6 bg-black/10">
            {events.map((event) => (
              <tr key={event.event_id}>
                <td className="px-4 py-3">
                  <p className="text-white">{event.event_type}</p>
                  <p className="text-xs text-[var(--muted)]">{event.related_workflow_id}</p>
                </td>
                <td className="px-4 py-3 text-[var(--muted-strong)]">{event.source}</td>
                <td className="px-4 py-3 text-[var(--muted-strong)]">{event.domain}</td>
                <td className="px-4 py-3 text-[var(--muted-strong)]">{event.latency_ms} ms</td>
                <td className="px-4 py-3">
                  <StatusBadge value={event.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}
