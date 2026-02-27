/**
 * MCP tool definitions for the Australian GRC agent.
 * 10 tools covering ISM, Essential Eight, IRAP, SOCI, and cloud security.
 */

export const GRC_TOOLS = [
  {
    name: "ism_control_lookup",
    description:
      "Look up ISM (Information Security Manual) control details by control ID, group, or keyword. Returns control description, requirement level (MUST/SHOULD), applicability, and revision history.",
    input_schema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "ISM control ID (e.g., ISM-0109), group name, or keyword",
        },
        classification: {
          type: "string",
          enum: ["UNOFFICIAL", "OFFICIAL", "OFFICIAL:Sensitive", "PROTECTED", "SECRET", "TOP SECRET"],
          description: "System classification to filter applicable controls",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "e8_maturity_checker",
    description:
      "Evaluate an Essential Eight strategy implementation against ML0–ML3 criteria. Returns current maturity level, gaps, and specific requirements to reach the target level.",
    input_schema: {
      type: "object",
      properties: {
        strategy: {
          type: "string",
          enum: [
            "Application Control",
            "Patch Applications",
            "Configure Microsoft Office Macros",
            "User Application Hardening",
            "Restrict Administrative Privileges",
            "Patch Operating Systems",
            "Multi-Factor Authentication",
            "Regular Backups",
          ],
          description: "The Essential Eight mitigation strategy to evaluate",
        },
        implementation_description: {
          type: "string",
          description: "Description of how the strategy is currently implemented",
        },
        target_level: {
          type: "integer",
          minimum: 0,
          maximum: 3,
          description: "Target maturity level (0-3)",
        },
      },
      required: ["strategy", "implementation_description", "target_level"],
    },
  },
  {
    name: "irap_evidence_mapper",
    description:
      "Map system evidence artifacts to IRAP assessment objectives and ISM controls. Returns a list of required evidence, current coverage, and gaps for formal IRAP assessment.",
    input_schema: {
      type: "object",
      properties: {
        control_ids: {
          type: "array",
          items: { type: "string" },
          description: "List of ISM control IDs to map evidence for",
        },
        available_evidence: {
          type: "array",
          items: { type: "string" },
          description: "List of available evidence artifact names/types",
        },
        classification: {
          type: "string",
          description: "System classification level",
        },
      },
      required: ["control_ids", "available_evidence"],
    },
  },
  {
    name: "gap_analyzer",
    description:
      "Analyse the gap between a system's stated security controls and the requirements of a specified framework. Returns a structured gap report with priority and risk ratings.",
    input_schema: {
      type: "object",
      properties: {
        framework: {
          type: "string",
          description: "Framework to analyse against (Essential Eight, ISM, ISO27001, etc.)",
        },
        system_description: {
          type: "string",
          description: "Description of the system and its current security controls",
        },
        target_baseline: {
          type: "string",
          description: "Target baseline or maturity level (e.g., ML2, PROTECTED)",
        },
      },
      required: ["framework", "system_description", "target_baseline"],
    },
  },
  {
    name: "finding_generator",
    description:
      "Generate a formal GRC finding and Risk Treatment Plan (RTP) entry using Australian government standard fields. Includes risk rating, treatment options, and recommended remediation timelines.",
    input_schema: {
      type: "object",
      properties: {
        control_id: {
          type: "string",
          description: "ISM control ID or Essential Eight strategy",
        },
        gap_description: {
          type: "string",
          description: "Description of the identified gap or non-compliance",
        },
        risk_context: {
          type: "string",
          description: "Context for risk rating (threat environment, asset sensitivity)",
        },
        system_classification: {
          type: "string",
          description: "System classification level",
        },
      },
      required: ["control_id", "gap_description"],
    },
  },
  {
    name: "classification_advisor",
    description:
      "Recommend appropriate security controls based on Australian Government information classification. Covers handling instructions, storage, transmission, and cloud hosting requirements.",
    input_schema: {
      type: "object",
      properties: {
        classification: {
          type: "string",
          enum: ["UNOFFICIAL", "OFFICIAL", "OFFICIAL:Sensitive", "PROTECTED", "SECRET", "TOP SECRET"],
          description: "Information classification level",
        },
        system_type: {
          type: "string",
          description: "Type of system (web application, database, email, etc.)",
        },
        hosting_environment: {
          type: "string",
          enum: ["on-premises", "private-cloud", "public-cloud", "hybrid"],
          description: "Hosting environment",
        },
      },
      required: ["classification", "system_type"],
    },
  },
  {
    name: "cloud_security_checker",
    description:
      "Evaluate a cloud system against ASD Cloud Security Guidance and the Hosting Certification Framework (HCF). Returns certification eligibility, required controls, and gaps.",
    input_schema: {
      type: "object",
      properties: {
        provider: {
          type: "string",
          description: "Cloud provider name (e.g., AWS, Azure, Google Cloud, Oracle)",
        },
        classification: {
          type: "string",
          description: "Highest classification of data stored/processed",
        },
        services_used: {
          type: "array",
          items: { type: "string" },
          description: "List of cloud services being used",
        },
        irap_assessed: {
          type: "boolean",
          description: "Whether the cloud environment is IRAP-assessed",
        },
      },
      required: ["provider", "classification"],
    },
  },
  {
    name: "soci_obligation_mapper",
    description:
      "Map Security of Critical Infrastructure (SOCI) Act 2018 obligations for a given critical infrastructure sector. Returns sector-specific requirements, reporting obligations, and ISM alignment.",
    input_schema: {
      type: "object",
      properties: {
        sector: {
          type: "string",
          enum: [
            "communications",
            "data storage and processing",
            "defence industry",
            "education and research",
            "energy",
            "financial services and markets",
            "food and grocery",
            "health care and medical",
            "space technology",
            "transport",
            "water and sewerage",
          ],
          description: "Critical infrastructure sector",
        },
        asset_type: {
          type: "string",
          description: "Type of critical infrastructure asset",
        },
      },
      required: ["sector"],
    },
  },
  {
    name: "framework_crosswalk",
    description:
      "Map controls between two frameworks (e.g., ISM ↔ Essential Eight, ISM ↔ ISO 27001, Essential Eight ↔ NIST 800-53). Returns equivalent controls and mapping confidence.",
    input_schema: {
      type: "object",
      properties: {
        source_framework: {
          type: "string",
          description: "Source framework (ISM, Essential Eight, ISO27001, NIST800-53, SOC2)",
        },
        target_framework: {
          type: "string",
          description: "Target framework to map to",
        },
        control_ids: {
          type: "array",
          items: { type: "string" },
          description: "Specific control IDs to map (empty = map all)",
        },
      },
      required: ["source_framework", "target_framework"],
    },
  },
  {
    name: "baseline_selector",
    description:
      "Select the appropriate ISM security baseline and Essential Eight target maturity level based on organisation size, classification, and threat profile. Returns recommended baseline with justification.",
    input_schema: {
      type: "object",
      properties: {
        organisation_size: {
          type: "string",
          enum: ["small", "medium", "large", "enterprise"],
          description: "Organisation size category",
        },
        classification: {
          type: "string",
          description: "Highest classification of data handled",
        },
        sector: {
          type: "string",
          description: "Industry sector or government entity type",
        },
        threat_profile: {
          type: "string",
          enum: ["low", "medium", "high", "adversarial"],
          description: "Assessed threat profile",
        },
      },
      required: ["organisation_size", "classification"],
    },
  },
];

/**
 * Execute a GRC tool call — returns structured data based on tool name.
 * In production, connect to live ISM/ASD data feeds.
 */
export function executeGrcTool(
  toolName: string,
  toolInput: Record<string, unknown>
): Record<string, unknown> {
  switch (toolName) {
    case "ism_control_lookup":
      return ismControlLookup(toolInput);
    case "e8_maturity_checker":
      return e8MaturityChecker(toolInput);
    case "irap_evidence_mapper":
      return irapEvidenceMapper(toolInput);
    case "gap_analyzer":
      return gapAnalyzer(toolInput);
    case "finding_generator":
      return findingGenerator(toolInput);
    case "classification_advisor":
      return classificationAdvisor(toolInput);
    case "cloud_security_checker":
      return cloudSecurityChecker(toolInput);
    case "soci_obligation_mapper":
      return sociObligationMapper(toolInput);
    case "framework_crosswalk":
      return frameworkCrosswalk(toolInput);
    case "baseline_selector":
      return baselineSelector(toolInput);
    default:
      return { error: `Unknown tool: ${toolName}` };
  }
}

// ─── Tool implementations ────────────────────────────────────────────────────

function ismControlLookup(input: Record<string, unknown>) {
  const query = input.query as string;
  // In production: query the full ISM database
  return {
    query,
    note: "Connect to the live ISM at cyber.gov.au for production use.",
    sample_controls: [
      {
        id: "ISM-0109",
        group: "Guidelines for System Hardening",
        description: "An operating system that is no longer supported by its vendor is not used.",
        requirement: "MUST",
        applicability: ["OFFICIAL", "PROTECTED", "SECRET", "TOP SECRET"],
      },
      {
        id: "ISM-1526",
        group: "Guidelines for Multi-Factor Authentication",
        description: "MFA is used to authenticate users to online services that process, store or communicate sensitive or classified information.",
        requirement: "MUST",
        applicability: ["OFFICIAL:Sensitive", "PROTECTED", "SECRET", "TOP SECRET"],
      },
    ],
  };
}

function e8MaturityChecker(input: Record<string, unknown>) {
  const strategy = input.strategy as string;
  const targetLevel = input.target_level as number;
  return {
    strategy,
    target_maturity_level: `ML${targetLevel}`,
    ml_criteria: {
      ML1: `Basic implementation of ${strategy}`,
      ML2: `Intermediate implementation — most requirements met`,
      ML3: `Full implementation — all requirements met including exception handling and monitoring`,
    },
    assessment_note: "Provide implementation_description for detailed maturity analysis.",
  };
}

function irapEvidenceMapper(input: Record<string, unknown>) {
  return {
    control_ids: input.control_ids,
    required_evidence_types: [
      "System Security Plan (SSP)",
      "Security Risk Assessment (SRA)",
      "Security Assessment Report (SAR)",
      "Statement of Applicability (SoA)",
      "Vulnerability scan reports (< 90 days)",
      "Penetration test reports (< 2 years)",
      "Configuration audit reports",
      "Incident response plan",
      "Backup and recovery test results",
    ],
    gaps: "Provide available_evidence list for specific gap analysis.",
  };
}

function gapAnalyzer(input: Record<string, unknown>) {
  return {
    framework: input.framework,
    target_baseline: input.target_baseline,
    analysis_note: "Provide system_description for detailed gap analysis.",
    common_gaps: [
      "Application control not implemented for all endpoints",
      "MFA not enforced for all privileged users",
      "Patch management SLA exceeds Essential Eight requirements",
      "Backup integrity testing not documented",
    ],
  };
}

function findingGenerator(input: Record<string, unknown>) {
  const findingId = `AUS-${Date.now().toString(36).toUpperCase()}`;
  return {
    finding_id: findingId,
    control_id: input.control_id,
    risk_rating: "High",
    rtp_entry: {
      finding_id: findingId,
      treatment_option: "Mitigate",
      owner: "CISO / IT Security",
      target_date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      status: "Open",
      notes: `Remediate gap identified against ${input.control_id}`,
    },
  };
}

function classificationAdvisor(input: Record<string, unknown>) {
  const classification = input.classification as string;
  const advisories: Record<string, string[]> = {
    "OFFICIAL:Sensitive": [
      "Store on ASD-approved systems only",
      "MFA required for remote access",
      "Encrypt in transit using ASD-approved algorithms",
      "Cloud hosting: IRAP-assessed providers only",
    ],
    PROTECTED: [
      "Store in a SECRET-capable facility or ASD-certified PROTECTED cloud",
      "MFA mandatory for all access",
      "Physical security controls required",
      "Certified encryption at rest and in transit",
      "Annual IRAP assessment recommended",
    ],
  };
  return {
    classification,
    controls: advisories[classification] ?? ["Apply baseline ISM controls"],
    ism_reference: "See ISM Guidelines for Information Classification",
  };
}

function cloudSecurityChecker(input: Record<string, unknown>) {
  return {
    provider: input.provider,
    classification: input.classification,
    irap_assessed: input.irap_assessed ?? false,
    checklist: [
      "Verify provider holds current IRAP assessment certificate",
      "Confirm data sovereignty — data stored in Australia",
      "Review shared responsibility model",
      "Validate encryption key management (customer-managed keys for PROTECTED+)",
      "Check audit logging configuration (CloudTrail/Diagnostic Logs retained ≥ 7 years for PROTECTED)",
      "Confirm DDoS protection enabled",
      "Validate network segmentation and egress controls",
    ],
    certification_path: "Apply to ASD Hosting Certification Framework for certified cloud status",
  };
}

function sociObligationMapper(input: Record<string, unknown>) {
  return {
    sector: input.sector,
    obligations: [
      "Register critical infrastructure assets with the Cyber and Infrastructure Security Centre (CISC)",
      "Report cyber incidents to ASD within 12 hours (serious incidents) or 72 hours",
      "Develop and maintain a Critical Infrastructure Risk Management Program (CIRMP)",
      "Comply with Government step-in directions if directed",
    ],
    ism_alignment: [
      "ISM-1786: Incident reporting to ASD",
      "ISM-1785: Incident response plan maintained",
    ],
    reference: "Security of Critical Infrastructure Act 2018 (Cth)",
  };
}

function frameworkCrosswalk(input: Record<string, unknown>) {
  const source = input.source_framework as string;
  const target = input.target_framework as string;
  return {
    source_framework: source,
    target_framework: target,
    sample_mappings: [
      {
        source: `${source}: MFA requirement`,
        target: `${target}: Access control — multi-factor authentication`,
        confidence: "High",
      },
      {
        source: `${source}: Patch management`,
        target: `${target}: Vulnerability management`,
        confidence: "High",
      },
      {
        source: `${source}: Application control`,
        target: `${target}: Software allowlisting`,
        confidence: "High",
      },
    ],
    note: "Provide control_ids for specific mapping lookups.",
  };
}

function baselineSelector(input: Record<string, unknown>) {
  const size = input.organisation_size as string;
  const classification = input.classification as string;
  let targetML = 2;
  if (classification === "PROTECTED" || classification === "SECRET") targetML = 3;
  if (size === "small") targetML = Math.max(1, targetML - 1);

  return {
    recommended_e8_target: `ML${targetML}`,
    recommended_ism_baseline: classification === "PROTECTED" ? "Full ISM" : "Core ISM controls",
    justification: `For a ${size} organisation handling ${classification} information, ML${targetML} provides appropriate risk mitigation.`,
    reference: "ASD Essential Eight Maturity Model (2023)",
  };
}
