import { developmentPlanFixtures } from "./developmentPlans";
import type { DevelopmentPlan, DevelopmentPlanKind, SuitabilityReport } from "./types";

// Guards for the authored development plans (lib/developmentPlans.ts): each plan must fit its candidate's scores
// and stay worded so it reads right for an internal employee and an outside candidate alike.

const LIMITS = { aim: 110, action: 190, progress: 160, note: 320, reassess: 240 };

// Wording that assumes a new hire or an existing employee.
const NOT_GENERIC =
  /\b(?:hired?|hiring|new hire|joins|joining|joined|new joiner|probation\w*|onboard\w*|induction|recruit\w*|employee|staff member|first (?:day|week|month)s?)\b/i;
const GENDERED = /\b(?:he|she|him|her|his|hers|himself|herself)\b/i;
const NUMBERS_OR_STATUS = /\d|\b(?:above|below|meets|percentile)\b/i;

export function planKindFor(report: SuitabilityReport): DevelopmentPlanKind {
  if (report.suitabilityLabel === "Not Recommended") return "foundations";
  return report.competencies.some(({ status }) => status === "Below") ? "focus" : "stretch";
}

export function checkDevelopmentPlan(report: SuitabilityReport, plan: DevelopmentPlan): DevelopmentPlan {
  const who = report.candidateId;
  const fail = (message: string): never => {
    throw new Error(`Development plan for ${who}: ${message}`);
  };

  const kind = planKindFor(report);
  if (plan.kind !== kind) fail(`kind must be "${kind}", not "${plan.kind}".`);

  const [min, max] = kind === "focus" ? [1, 3] : kind === "stretch" ? [1, 2] : [2, 2];
  if (plan.areas.length < min || plan.areas.length > max) fail(`needs ${min} to ${max} areas.`);

  const wanted = kind === "stretch" ? "Above" : "Below";
  const seen = new Set<string>();
  plan.areas.forEach((area, i) => {
    const competency = report.competencies.find(({ id }) => id === area.competencyId);
    if (!competency) return fail(`unknown competency "${area.competencyId}".`);
    if (seen.has(area.competencyId)) fail(`"${area.competencyId}" appears twice.`);
    seen.add(area.competencyId);
    if (competency.status !== wanted) fail(`"${area.competencyId}" is ${competency.status}; ${kind} areas must be ${wanted}.`);
    if (i === 0 && area.priority !== "Start now") fail(`the first area must be "Start now".`);
    if (i > 0 && plan.areas[i - 1].priority === "Next" && area.priority === "Start now") {
      fail(`"Start now" areas come before "Next" ones.`);
    }

    const [fewest, most] = kind === "foundations" ? [1, 2] : [2, 3];
    if (area.actions.length < fewest || area.actions.length > most) fail(`"${area.competencyId}" needs ${fewest} to ${most} actions.`);
    const kinds = area.actions.map((action) => action.kind);
    if (new Set(kinds).size !== kinds.length) fail(`"${area.competencyId}" repeats an action type.`);
  });

  if (kind === "foundations") {
    if (!plan.note?.trim() || !plan.reassess?.trim()) fail("foundations plans need a note and a reassess line.");
  } else if (plan.note !== undefined || plan.reassess !== undefined) {
    fail("only foundations plans have a note or a reassess line.");
  }

  const texts: [keyof typeof LIMITS, string][] = [
    ...(plan.note ? [["note", plan.note] as [keyof typeof LIMITS, string]] : []),
    ...(plan.reassess ? [["reassess", plan.reassess] as [keyof typeof LIMITS, string]] : []),
    ...plan.areas.flatMap((area) => [
      ["aim", area.aim] as [keyof typeof LIMITS, string],
      ...area.actions.map(({ text }) => ["action", text] as [keyof typeof LIMITS, string]),
      ["progress", area.progress] as [keyof typeof LIMITS, string],
    ]),
  ];
  const names = report.competencies.map(({ name }) => name.toLocaleLowerCase());
  for (const [field, text] of texts) {
    const quoted = `${field} "${text.slice(0, 60)}…"`;
    if (!text.trim()) fail(`empty ${field}.`);
    if (text.length > LIMITS[field]) fail(`${quoted} is ${text.length} characters (limit ${LIMITS[field]}).`);
    if (!/^[A-Z]/.test(text) || !/\.$/.test(text)) fail(`${quoted} must start with a capital and end with a full stop.`);
    if (NUMBERS_OR_STATUS.test(text)) fail(`${quoted} has a number or a status word.`);
    if (NOT_GENERIC.test(text)) fail(`${quoted} assumes a new hire or an existing employee.`);
    if (GENDERED.test(text)) fail(`${quoted} uses a gendered pronoun; use "they".`);
    if (names.some((name) => text.toLocaleLowerCase().includes(name))) fail(`${quoted} names a competency.`);
  }

  return plan;
}

export function getDevelopmentPlanForReport(report: SuitabilityReport): DevelopmentPlan {
  if (!Object.hasOwn(developmentPlanFixtures, report.candidateId)) {
    throw new Error(`Missing development plan for ${report.candidateId}.`);
  }
  return checkDevelopmentPlan(report, developmentPlanFixtures[report.candidateId]);
}
