/**
 * TypeScript types for the AU GRC assessment output schema.
 */

export type RiskRating = "Extreme" | "High" | "Medium" | "Low" | "Negligible" | "Unknown";
export type MaturityLevel = 0 | 1 | 2 | 3;
export type TreatmentOption = "Mitigate" | "Accept" | "Avoid" | "Transfer";
export type FindingPriority = "Critical" | "High" | "Medium" | "Low";

export interface AssessmentMetadata {
  assessmentId: string;
  framework: string;
  classification: string;
  scope: string;
  timestamp: string;
  targetMaturityLevel?: number;
  agentVersion: string;
}

export interface GrcFinding {
  findingId: string;
  controlId: string;           // ISM-XXXX or E8-strategy name
  strategy?: string;           // Essential Eight strategy name
  title: string;
  description: string;
  evidenceReviewed: string[];
  currentState: string;
  gap: string;
  riskRating: RiskRating;
  recommendedAction: string;
  priority: FindingPriority;
  irapEvidence?: string[];     // Evidence artefacts needed for IRAP
}

export interface RtpEntry {
  findingId: string;
  treatmentOption: TreatmentOption;
  owner: string;
  targetDate: string;
  status: "Open" | "In Progress" | "Closed" | "Accepted";
  notes: string;
}

export interface CrosswalkMapping {
  sourceControlId: string;
  targetFramework: string;
  targetControlId: string;
  mappingNotes: string;
}

export interface E8MaturitySummary {
  strategy: string;
  currentMaturityLevel: MaturityLevel;
  targetMaturityLevel: MaturityLevel;
  gaps: string[];
}

export interface GrcAssessmentResult {
  metadata: AssessmentMetadata;
  executiveSummary: string;
  overallMaturityLevel: MaturityLevel | null;
  overallRiskRating: RiskRating;
  e8Summary?: E8MaturitySummary[];
  findings: GrcFinding[];
  riskTreatmentPlan: RtpEntry[];
  crosswalkMappings: CrosswalkMapping[];
  statementOfApplicability?: string;
  irapEvidenceGaps?: string[];
  rawResponse?: string;
  disclaimer: string;
}

// Zod-style validator (simplified — add zod dependency for full runtime validation)
export class GrcAssessmentSchema {
  static parse(data: unknown): GrcAssessmentResult {
    // In production, use zod or ajv for full validation
    return data as GrcAssessmentResult;
  }
}
