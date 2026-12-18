import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import {
  buildReport,
  demoCandidates,
  demoRoleAssignments,
  getReportByCandidateId,
  mockReport,
  mockReports,
  reportRoles,
} from "../lib/reportMock";
import { assertDemoInsightCoverage, getDemoInsightsForReport } from "../lib/demoInsights";
import { checkDevelopmentPlan, getDevelopmentPlanForReport } from "../lib/developmentPlan";
import { getRoleDefinition, roleRegistry, type RoleName } from "../lib/roles";
import { buildRoleReferenceData } from "../lib/roles/reference";
import { reportFileName } from "../lib/utils";

test("authored candidates give board, report and PDF readers the same complete reports", () => {
  expect(demoCandidates.length).toBeGreaterThan(0);
  expect(mockReports).toHaveLength(demoCandidates.length);
  expect(mockReport).toBe(mockReports[0]);
  expect(reportRoles).toEqual([...new Set(demoCandidates.map(({ role }) => role))]);

  for (const candidate of demoCandidates) {
    const report = getReportByCandidateId(candidate.candidateId)!;
    const role = getRoleDefinition(candidate.role);
    expect(report).toBe(mockReports.find(({ candidateId }) => candidateId === candidate.candidateId));
    expect(buildReport(candidate)).toEqual(report);
    expect(report.positionApplied).toBe(candidate.role);
    expect(demoRoleAssignments[candidate.candidateId]).toBe(candidate.role);
    expect(report.normGroupDescription).toBe(role.normGroupDescription);
    expect(Object.fromEntries(report.competencies.map(({ id, score }) => [id, score])))
      .toEqual(candidate.scores);
    const ids = role.competencies.map(({ id }) => id.trim().toLowerCase());
    expect(ids.every(Boolean)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  }
  expect(getReportByCandidateId("unknown")).toBeUndefined();
  expect(`${reportFileName(getReportByCandidateId("DEUS-2026-09611")!)}.pdf`)
    .toBe("Agus Wibowo - Project Manager - 12 Oct 2026.pdf");
});

test("benchmarks and reference populations use only their role's seed", () => {
  for (const [name, role] of Object.entries(roleRegistry)) {
    const original = buildRoleReferenceData(name, role);
    const changed = buildRoleReferenceData(name, { ...role, seed: `${role.seed}-different` });
    expect(changed.competencyBenchmarks).not.toEqual(original.competencyBenchmarks);
    expect(changed.overallScores).not.toEqual(original.overallScores);
    expect(changed.scoresByCompetency).not.toEqual(original.scoresByCompetency);
    expect(buildRoleReferenceData(name, role)).toEqual(original);
    for (const report of mockReports.filter(({ positionApplied }) => positionApplied === name)) {
      expect(report.roleBenchmarkScore).toBe(original.normAverage);
      for (const competency of report.competencies) {
        expect(competency.benchmarkScore).toBe(original.competencyBenchmarks[competency.id]);
      }
    }
  }
});

test("fixture coverage accepts varying counts and rejects missing or duplicate candidate IDs", () => {
  const ids = demoCandidates.map(({ candidateId }) => candidateId);
  expect(() => assertDemoInsightCoverage(ids)).not.toThrow();
  expect(() => assertDemoInsightCoverage(ids.slice(0, 1))).not.toThrow();
  expect(() => assertDemoInsightCoverage(ids.slice(0, -1))).not.toThrow();
  for (const duplicate of [ids[0], ids[0].toLowerCase(), ` ${ids[0]} `]) {
    expect(() => assertDemoInsightCoverage([...ids, duplicate])).toThrow(/unique/);
  }
  for (const blank of ["", "   "]) {
    expect(() => assertDemoInsightCoverage([blank])).toThrow(/non-empty/);
  }
  for (const missing of ["unknown", "constructor", "__proto__", "x".repeat(1000)]) {
    expect(() => assertDemoInsightCoverage([missing])).toThrow(/Missing demo insight fixture/);
    expect(() => getDemoInsightsForReport({ ...mockReport, candidateId: missing }, "unused"))
      .toThrow(/Missing demo insight fixture/);
  }
});

test("roles have unique canonical names and unregistered roles cannot build a report", () => {
  const names = Object.keys(roleRegistry);
  const normalized = names.map((name) => name.trim().toLowerCase());
  expect(normalized.every(Boolean)).toBe(true);
  expect(new Set(normalized).size).toBe(names.length);
  for (const unknown of ["", " ", "unknown", "constructor", "__proto__", names[0].toLowerCase(), "x".repeat(1000)]) {
    expect(() => getRoleDefinition(unknown)).toThrow(/Unregistered demo role/);
    expect(() => buildReport({ ...demoCandidates[0], role: unknown as RoleName }))
      .toThrow(/Unregistered demo role/);
  }
});

test("authored scores reject missing, extra, blank and non-finite values before calculation", () => {
  const candidate = demoCandidates[0];
  const [id, ...otherIds] = Object.keys(candidate.scores);
  const missing = Object.fromEntries(otherIds.map((key) => [key, candidate.scores[key]]));
  const invalidProfiles = [
    missing,
    { ...candidate.scores, unknown: 50 },
    { ...missing, [id.toUpperCase()]: candidate.scores[id] },
    ...[NaN, Infinity, -1, 101, "" as unknown as number, undefined as unknown as number]
      .map((value) => ({ ...candidate.scores, [id]: value })),
  ];
  for (const scores of invalidProfiles) {
    expect(() => buildReport({ ...candidate, scores })).toThrow(/Authored scores must cover exactly/);
  }
});

test("authored insight guards still reject seed, role and profile drift", () => {
  const candidate = demoCandidates[0];
  const role = getRoleDefinition(candidate.role);
  expect(() => getDemoInsightsForReport(mockReport, `${role.seed}-different`)).toThrow(/seed mismatch/);
  const otherRole = Object.keys(roleRegistry).find((name) => name !== candidate.role)!;
  expect(() => getDemoInsightsForReport({ ...mockReport, positionApplied: otherRole }, role.seed))
    .toThrow(/role mismatch/);
  const id = Object.keys(candidate.scores)[0];
  const score = candidate.scores[id];
  expect(() => buildReport({
    ...candidate,
    scores: { ...candidate.scores, [id]: score === 100 ? score - 1 : score + 1 },
  })).toThrow(/profile mismatch/);
});

test("the 15 candidates sit on the six generic positions with the planned level spread and shapes", () => {
  const roles = [
    "Customer Service Officer",
    "Sales Executive",
    "Finance Officer",
    "Software Engineer",
    "Project Manager",
    "Management Trainee",
  ];
  expect(new Set(reportRoles)).toEqual(new Set(roles));
  expect(Object.keys(roleRegistry).sort()).toEqual([...roles].sort());
  for (const [name, role] of Object.entries(roleRegistry)) {
    expect(role.seed, name).toBe("pt-example-demo-v1");
  }
  expect(mockReports).toHaveLength(15);
  const spread = { "Highly Recommended": 0, Recommended: 0, Considered: 0, "Not Recommended": 0 };
  for (const report of mockReports) spread[report.suitabilityLabel] += 1;
  expect(spread).toEqual({ "Highly Recommended": 3, Recommended: 6, Considered: 4, "Not Recommended": 2 });

  for (const report of mockReports) {
    const statuses = new Set(report.competencies.map(({ status }) => status));
    if (report.candidateName === "Rina Marlina") {
      expect(statuses).toEqual(new Set(["Above"]));
    } else if (report.candidateName === "Nadia Kusuma") {
      expect(statuses.has("Above")).toBe(false);
    } else {
      expect(statuses.has("Above") && statuses.has("Below"), report.candidateName).toBe(true);
    }
  }
});

test("competency documentation mirrors all six role definitions", () => {
  const doc = readFileSync("docs/example-competencies.md", "utf8");
  const roles = Object.entries(roleRegistry);
  expect([...doc.matchAll(/^### (.+)$/gm)].map((match) => match[1]))
    .toEqual(roles.map(([name]) => name));
  for (const [name, role] of roles) {
    const section = doc.split(`### ${name}\n`)[1].split(/\n##/)[0];
    expect(section.match(/^\| /gm)).toHaveLength(role.competencies.length + 2);
    for (const competency of role.competencies) {
      expect(section).toContain(
        `| ${competency.name} | ${competency.sourceCompetencies.join("; ")} | ${competency.definition} |`,
      );
    }
  }
});

test("development plans fit each candidate's scores and read right for employees and outside candidates", () => {
  const kinds: Record<string, string> = {};
  for (const report of mockReports) {
    const plan = report.developmentPlan!;
    expect(plan, report.candidateId).toBeDefined();
    expect(checkDevelopmentPlan(report, plan)).toBe(plan);
    kinds[report.candidateName] = plan.kind;
  }
  expect(Object.entries(kinds).filter(([, kind]) => kind === "stretch").map(([name]) => name)).toEqual(["Rina Marlina"]);
  expect(Object.entries(kinds).filter(([, kind]) => kind === "foundations").map(([name]) => name).sort())
    .toEqual(["Nadia Kusuma", "Yoga Aditya"]);

  // The guard catches a plan that drifts from the scores or the wording rules.
  const report = mockReports.find(({ developmentPlan }) => developmentPlan?.kind === "focus")!;
  const plan = report.developmentPlan!;
  const [area] = plan.areas;
  const notBelow = report.competencies.find(({ status }) => status !== "Below")!;
  const withArea = (change: Partial<typeof area>) => ({ ...plan, areas: [{ ...area, ...change }, ...plan.areas.slice(1)] });
  expect(() => checkDevelopmentPlan(report, withArea({ competencyId: notBelow.id }))).toThrow(/must be Below/);
  expect(() => checkDevelopmentPlan(report, withArea({ aim: "Settle in once they are hired." }))).toThrow(/new hire/);
  expect(() => checkDevelopmentPlan(report, withArea({ aim: "Lift her results by ten points." }))).toThrow(/gendered/);
  expect(() => checkDevelopmentPlan(report, withArea({ aim: `Improve ${notBelow.name}.` }))).toThrow(/names a competency/);
  expect(() => checkDevelopmentPlan(report, withArea({ priority: "Next" }))).toThrow(/first area/);
  expect(() => checkDevelopmentPlan(report, { ...plan, kind: "stretch" })).toThrow(/kind must be "focus"/);
  expect(() => getDevelopmentPlanForReport({ ...report, candidateId: "unknown" })).toThrow(/Missing development plan/);
});
