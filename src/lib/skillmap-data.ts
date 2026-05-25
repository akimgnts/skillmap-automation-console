import overviewJson from "@/data/overview.json";
import skillsJson from "@/data/skills.json";
import offersJson from "@/data/offers.json";
import workflowsJson from "@/data/workflows.json";
import webhooksJson from "@/data/webhook-events.json";
import insightsJson from "@/data/insights.json";
import type {
  InsightsSnapshot,
  OffersSnapshot,
  OverviewSnapshot,
  SkillsSnapshot,
  WebhooksSnapshot,
  WorkflowsSnapshot,
} from "@/types/skillmap";

export function getOverviewSnapshot() {
  return overviewJson as OverviewSnapshot;
}

export function getSkillsSnapshot() {
  return skillsJson as SkillsSnapshot;
}

export function getOffersSnapshot() {
  return offersJson as OffersSnapshot;
}

export function getWorkflowsSnapshot() {
  return workflowsJson as WorkflowsSnapshot;
}

export function getWebhooksSnapshot() {
  return webhooksJson as WebhooksSnapshot;
}

export function getInsightsSnapshot() {
  return insightsJson as InsightsSnapshot;
}
