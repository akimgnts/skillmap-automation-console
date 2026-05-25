"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SectionCard } from "@/components/section-card";
import { SkillGraph } from "@/components/skill-graph";
import type { ApiEnvelope, SkillItem } from "@/types/skillmap";

export default function SkillsPage() {
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("");
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams({ limit: "80" });
    if (query) params.set("q", query);
    if (domain) params.set("domain", domain);

    async function load() {
      const response = await fetch(`/api/skills?${params.toString()}`).then(
        (res) => res.json() as Promise<ApiEnvelope<SkillItem[], { q?: string; domain?: string; limit: number }>>,
      );
      setSkills(response.data);
      setSelectedSkillId((current) => current ?? response.data[0]?.skill_id ?? null);
    }

    void load();
  }, [query, domain]);

  const domains = useMemo(() => {
    return Array.from(new Set(skills.flatMap((skill) => skill.domains))).sort();
  }, [skills]);

  const selectedSkill = skills.find((item) => item.skill_id === selectedSkillId) ?? skills[0];

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <SectionCard title="Skills explorer" subtitle="Filter, inspect co-occurrences and inspect linked market entities.">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 md:flex-row">
            <label className="flex flex-1 items-center gap-2 rounded-2xl border border-white/8 bg-white/4 px-4 py-3">
              <Search className="h-4 w-4 text-[var(--muted)]" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search skills"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[var(--muted)]"
              />
            </label>
            <select
              value={domain}
              onChange={(event) => setDomain(event.target.value)}
              className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-sm text-white outline-none"
            >
              <option value="">All domains</option>
              {domains.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            {skills.map((skill) => (
              <button
                key={skill.skill_id}
                type="button"
                onClick={() => setSelectedSkillId(skill.skill_id)}
                className={`w-full rounded-2xl px-4 py-3 text-left transition ${
                  selectedSkill?.skill_id === skill.skill_id
                    ? "bg-cyan-400/10 ring-1 ring-cyan-300/20"
                    : "bg-white/4 hover:bg-white/7"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-white">{skill.label}</p>
                    <p className="text-xs text-[var(--muted)]">{skill.domains.join(" · ")}</p>
                  </div>
                  <span className="text-sm text-cyan-300">{skill.frequency}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title={selectedSkill?.label ?? "Skill detail"}
        subtitle="Powered by structured RH data snapshot"
      >
        {selectedSkill ? (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-white/4 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Frequency</p>
                <p className="mt-2 text-2xl font-semibold text-white">{selectedSkill.frequency}</p>
              </div>
              <div className="rounded-2xl bg-white/4 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Domains</p>
                <p className="mt-2 text-sm text-white">{selectedSkill.domains.length}</p>
              </div>
              <div className="rounded-2xl bg-white/4 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Sample offers</p>
                <p className="mt-2 text-sm text-white">{selectedSkill.sample_offers.length}</p>
              </div>
            </div>

            <SkillGraph label={selectedSkill.label} related={selectedSkill.related_skills} />

            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-sm font-medium text-white">Related skills</p>
                <div className="space-y-2">
                  {selectedSkill.related_skills.slice(0, 8).map((item) => (
                    <div key={item.label} className="flex items-center justify-between rounded-2xl bg-white/4 px-4 py-3">
                      <span className="text-sm text-white">{item.label}</span>
                      <span className="text-sm text-cyan-300">{item.count}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 text-sm font-medium text-white">Sample offers</p>
                <div className="space-y-2">
                  {selectedSkill.sample_offers.map((offer) => (
                    <div key={`${selectedSkill.skill_id}-${offer.offer_id}`} className="rounded-2xl bg-white/4 p-4">
                      <p className="text-sm text-white">{offer.title}</p>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        {offer.company} · {offer.domain} · #{offer.offer_id}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-sm text-[var(--muted)]">No skill matched the current filters.</p>
        )}
      </SectionCard>
    </div>
  );
}
