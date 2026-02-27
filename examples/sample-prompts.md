# Sample Prompts for AU GRC Agent

## Essential Eight Assessments

```bash
# Assess an OFFICIAL:Sensitive system against E8 ML2
npm run start -- --framework "Essential Eight" --maturity-target 2 \
  --classification "OFFICIAL:Sensitive" --scope "HR Portal" \
  examples/sample-ssp.md

# Assess a PROTECTED system against E8 ML3 with crosswalk to ISO 27001
npm run start -- --framework "Essential Eight" --maturity-target 3 \
  --classification "PROTECTED" --crosswalk "ISO27001" \
  --scope "Grants Management System" examples/sample-ssp-protected.md

# Interactive E8 assessment — follow up with questions
npm run start -- -i --framework "Essential Eight" --maturity-target 2 \
  --scope "Corporate IT" examples/sample-ssp.md
```

## IRAP Assessment Preparation

```bash
# Generate IRAP preparation package for PROTECTED system
npm run start -- --framework "IRAP" --classification "PROTECTED" \
  --generate-irap-package --scope "Grants Management System" \
  examples/sample-ssp-protected.md

# ISM assessment for OFFICIAL:Sensitive with output to file
npm run start -- --framework "ISM" --classification "OFFICIAL:Sensitive" \
  --scope "HR Portal" --output reports/hr-portal-ism.json \
  examples/sample-ssp.md
```

## Cloud Security Assessments

```bash
# Cloud system against ASD Cloud Security Guidance
npm run start -- --framework "ISM" --classification "OFFICIAL:Sensitive" \
  --cloud --scope "Azure HR Portal" examples/sample-ssp.md
```

## Critical Infrastructure

```bash
# SOCI Act obligations for an energy sector system
npm run start -- --framework "SOCI" --sector "energy" \
  --scope "SCADA system" examples/sample-ssp.md
```

## Cross-Framework Mappings

```bash
# Map Essential Eight to NIST 800-53
npm run start -- --framework "Essential Eight" --maturity-target 2 \
  --crosswalk "NIST 800-53" --scope "demo" examples/sample-ssp.md

# ISO 27001 with ASD crosswalk
npm run start -- --framework "ISO27001" --crosswalk "ISM" \
  --scope "demo" examples/sample-ssp.md
```

## Interactive REPL Examples

After running with `-i`, try these questions:

- "What evidence do I need to collect before an IRAP assessment?"
- "Which findings should I remediate first?"
- "What does ML3 for MFA require specifically?"
- "How does ISM-1526 relate to the MFA finding?"
- "What is the remediation timeline for an Extreme risk finding?"
- "What ISM controls apply to PROTECTED cloud systems?"
- "Map my E8 findings to ISO 27001 controls."
- `json` — dumps full assessment JSON

## IRAP-Specific Assessment Package

```bash
# Generate full IRAP package (SAR + SoA + RTP + Evidence Gaps) — TypeScript
npm run irap -- --classification "OFFICIAL:Sensitive" --scope "Case Management System" \
  examples/sample-ssp-irap.md

# PROTECTED system IRAP package
npm run irap -- --classification "PROTECTED" --scope "Grants Portal" \
  --output-dir ./reports examples/sample-ssp-protected.md

# Multi-artifact IRAP (SSP + policy doc)
npm run irap -- --classification "OFFICIAL:Sensitive" --scope "CMS" \
  examples/sample-ssp-irap.md examples/sample-policy.md
```

## IRAP REPL Questions (after -i flag)

- "What are the Extreme and High findings I must fix before authorisation?"
- "What evidence is missing that the IRAP assessor will ask for?"
- "Draft the ASD incident reporting SOP referenced in finding F-006"
- "What does ISM-1786 require exactly?"
- "How do I find an ASD-endorsed IRAP assessor?"
- "What's the difference between a Full and Limited IRAP assessment?"
- "Draft a risk acceptance statement for finding F-001 (MFA)"
