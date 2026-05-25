export type ExportMetadata = {
  generated_at: string;
  source: string;
  version: string;
  total_source_rows: number;
  exported_rows: number;
};

export type OverviewCountItem = {
  domain?: string;
  country?: string;
  title?: string;
  company?: string;
  label?: string;
  count?: number;
  frequency?: number;
};

export type OverviewSnapshot = {
  export_metadata: ExportMetadata;
  source_summary: { source: string };
  totals: {
    offers: number;
    skills: number;
    domains: number;
    countries: number;
  };
  top_domains: Array<{ domain: string; count: number }>;
  top_skills: Array<{ label: string; frequency: number }>;
  top_countries: Array<{ country: string; count: number }>;
  top_titles: Array<{ title: string; count: number }>;
  top_companies: Array<{ company: string; count: number }>;
};

export type SkillSampleOffer = {
  offer_id: string;
  title: string;
  company: string;
  domain: string;
};

export type RelatedSkill = {
  label: string;
  count: number;
};

export type SkillItem = {
  skill_id: string;
  label: string;
  frequency: number;
  domains: string[];
  top_titles: string[];
  top_companies: string[];
  related_skills: RelatedSkill[];
  sample_offers: SkillSampleOffer[];
};

export type SkillsSnapshot = {
  export_metadata: ExportMetadata;
  items: SkillItem[];
};

export type OfferItem = {
  offer_id: string;
  external_id: string;
  title: string;
  company: string;
  country: string;
  domain: string;
  domain_confidence: number | null;
  contract_type: string | null;
  top_skills: string[];
  skill_count: number;
  published_at: string | null;
  source: string;
};

export type OffersSnapshot = {
  export_metadata: ExportMetadata;
  items: OfferItem[];
};

export type EvidenceRefs = {
  domains?: string[];
  skills?: string[];
  offers?: string[];
};

export type WorkflowItem = {
  workflow_id: string;
  name: string;
  type: string;
  status: string;
  trigger: string;
  input_domains: string[];
  input_skills: string[];
  throughput_estimate: number;
  last_run_at: string;
  success_rate: number;
  linked_entities: {
    offers: string[];
    skills: string[];
  };
  synthetic: true;
  evidence_refs: EvidenceRefs;
};

export type WorkflowsSnapshot = {
  export_metadata: ExportMetadata;
  items: WorkflowItem[];
};

export type WebhookEventItem = {
  event_id: string;
  source: string;
  status: string;
  event_type: string;
  related_workflow_id: string;
  domain: string;
  skill_refs: string[];
  offer_refs: string[];
  created_at: string;
  latency_ms: number;
  synthetic: true;
  evidence_refs: EvidenceRefs;
};

export type WebhooksSnapshot = {
  export_metadata: ExportMetadata;
  items: WebhookEventItem[];
};

export type InsightItem = {
  insight_id?: string;
  title?: string;
  summary?: string;
  label?: string;
  domains?: string[];
  frequency?: number;
  domain?: string;
  count?: number;
  synthetic: true;
  evidence_refs: EvidenceRefs;
};

export type InsightsSnapshot = {
  export_metadata: ExportMetadata;
  highlights: InsightItem[];
  emerging_skill_clusters: InsightItem[];
  domain_pressure_signals: InsightItem[];
  automation_opportunities: InsightItem[];
  market_anomalies: InsightItem[];
};

export type ApiMeta<TFilters extends Record<string, string | number | undefined>> = {
  count: number;
  filters: TFilters;
  source: "skillmap_snapshot";
};

export type ApiEnvelope<TData, TFilters extends Record<string, string | number | undefined>> = {
  data: TData;
  meta: ApiMeta<TFilters>;
};
