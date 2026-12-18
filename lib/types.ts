import { z } from "zod";
import type { DefaultCompetencyName } from "./competencyFramework";

export type SuitabilityLabel =
  | "Highly Recommended"
  | "Recommended"
  | "Considered"
  | "Not Recommended";

export type BenchmarkStatus = "Above" | "Meets" | "Below";

export interface Competency {
  id: string;
  name: string;
  definition: string;
  sourceCompetencies?: DefaultCompetencyName[];
  score: number;
  percentile: number;
  benchmarkScore: number;
  status: BenchmarkStatus;
  behavioralDescriptor: string;
  lowDescriptor: string;
  midDescriptor: string;
  highDescriptor: string;
}

export interface RoleFitRisk {
  risk: string;
  mitigation: string;
}

export interface AIInsights {
  executiveSummary: string;
  keyStrengths: string[];
  developmentAreas: string[];
  roleFitRisks: RoleFitRisk[];
}

export const aiInsightsSchema = z.object({
  executiveSummary: z
    .string()
    .describe("2-3 sentence overall read on this candidate's suitability"),
  keyStrengths: z
    .array(z.string())
    .length(4)
    .describe(
      "exactly 4 plain behavioral statements describing what the candidate does well, drawn from their top-scoring competencies. Do not mention competency names, scores, percentiles, or benchmark status — just the observation itself."
    ),
  developmentAreas: z
    .array(z.string())
    .length(4)
    .describe(
      "exactly 4 plain behavioral statements describing where the candidate falls short, drawn from their lower-scoring competencies. Do not mention competency names, scores, percentiles, or benchmark status — just the observation itself."
    ),
  roleFitRisks: z
    .array(
      z.object({
        risk: z.string().describe("a specific risk this role may pose, stated as a plain behavioral observation — do not mention competency names, scores, percentiles, or benchmark status"),
        mitigation: z.string().describe("a concrete, actionable mitigation for that risk"),
      })
    )
    .describe("2-4 role fit risks derived from below-benchmark or borderline competencies, each paired with a mitigation"),
});

/**
 * The development plan at the end of a report: what to develop, most important first. Worded so it fits an
 * internal employee and an outside candidate alike. "focus": 1–3 competencies below what the role expects.
 * "stretch": no gaps, so 1–2 areas that stretch a strength within the role. "foundations": Not Recommended, so a
 * note that the gaps are too broad for a plan in this role, the two foundations to build first, and when to
 * assess again.
 */
export type DevelopmentPlanKind = "focus" | "stretch" | "foundations";
export type DevelopmentActionKind = "On the job" | "Coaching" | "Course" | "Support";
export type DevelopmentLead = "Candidate" | "Manager" | "HR";
export type DevelopmentPriority = "Start now" | "Next";

export interface DevelopmentAction {
  kind: DevelopmentActionKind;
  /** Who takes the action forward. */
  lead: DevelopmentLead;
  text: string;
}

export interface DevelopmentArea {
  competencyId: string;
  priority: DevelopmentPriority;
  /** What good looks like once this is developed, in this role. */
  aim: string;
  actions: DevelopmentAction[];
  /** One sign, visible at work, that it is working. */
  progress: string;
}

export interface DevelopmentPlan {
  kind: DevelopmentPlanKind;
  /** Foundations only: why there is no full plan in this role. */
  note?: string;
  areas: DevelopmentArea[];
  /** Foundations only: when to assess again, and on what. */
  reassess?: string;
}

export interface SuitabilityReport {
  candidateName: string;
  candidateId: string;
  positionApplied: string;
  assessmentDate: string;
  reportGeneratedDate: string;
  clientCompany: string;
  clientLogo?: string;
  hrContact?: string;

  suitabilityScore: number;
  suitabilityLabel: SuitabilityLabel;
  normativePercentile: number;
  normGroupDescription: string;
  roleBenchmarkScore: number;

  competencies: Competency[];

  insights?: AIInsights;
  developmentPlan?: DevelopmentPlan;
}
