import type { Competency, DevelopmentLead, DevelopmentPlan } from "./types";

// Fixed wording around the authored development plan, shared by the report and the A4 document.

export const PLAN_HEADING = "Development plan";

export function planIntro(plan: DevelopmentPlan): string {
  if (plan.kind === "foundations") return plan.note ?? "";
  const check = "The areas come from the assessment, so check them against how the person actually works.";
  if (plan.kind === "stretch") return `Nothing falls short of what this role expects, so the plan stretches their strongest areas. ${check}`;
  return `What to develop first in this role, most important first. ${check}`;
}

export const LEAD_LABEL: Record<DevelopmentLead, string> = {
  Candidate: "Led by the candidate",
  Manager: "Led by their manager",
  HR: "Led by HR",
};

// The competencies below what the role expects that the plan leaves for later, biggest gap first.
export function alsoBelow(plan: DevelopmentPlan, competencies: Competency[]): Competency[] {
  const covered = new Set(plan.areas.map(({ competencyId }) => competencyId));
  return competencies
    .filter(({ id, status }) => status === "Below" && !covered.has(id))
    .sort((a, b) => a.score - a.benchmarkScore - (b.score - b.benchmarkScore));
}

// "A", "A and B", "A, B and C".
export function listNames(items: Competency[]): string {
  const names = items.map(({ name }) => name);
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}
