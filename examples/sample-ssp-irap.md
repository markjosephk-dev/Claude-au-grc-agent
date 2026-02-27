# System Security Plan (SSP)
## Department of Demo Affairs — Case Management System (CMS)

| Field | Value |
|-------|-------|
| **System Name** | Case Management System (CMS) |
| **System ID** | DDA-CMS-001 |
| **Classification** | OFFICIAL:Sensitive |
| **System Owner** | Director, Service Delivery |
| **CISO** | Chief Information Security Officer |
| **Authorising Officer** | Deputy Secretary, Corporate |
| **IRAP Assessment Status** | Pending — this document prepared for IRAP assessment |
| **Date** | March 2024 |
| **Version** | 2.1 |

---

## 1. System Overview

The Case Management System (CMS) is a web-based application used by Department of Demo Affairs (DDA) officers to manage client service requests, correspondence, and case decisions. The system processes personal information including names, addresses, tax file numbers, financial information, and case-sensitive policy decisions.

**Information classification:** OFFICIAL:Sensitive — Personal (contains personal information requiring Privacy Act protections)

### 1.1 Architecture

| Component | Technology | Hosting |
|-----------|-----------|---------|
| Web frontend | Angular SPA | Azure App Service (Australia East) |
| API layer | .NET 8 Web API | Azure App Service (Australia East) |
| Database | Azure SQL Managed Instance | Azure (Australia East) |
| Identity | Microsoft Entra ID | Azure Government (Australia) |
| Storage | Azure Blob Storage | Azure (Australia East) |
| Email | Microsoft 365 Government | Microsoft Australia |
| Monitoring | Microsoft Sentinel | Azure (Australia East) |

**Azure hosting note:** The Department uses an IRAP-assessed Azure tenant (Microsoft Azure Australia). The cloud platform IRAP assessment covers shared infrastructure controls. This SSP addresses controls that are the Department's responsibility under the shared responsibility model.

### 1.2 Users

| User Group | Count | Access Level |
|-----------|-------|-------------|
| Case officers | 320 | Standard — read/write own cases |
| Team leaders | 45 | Standard + team view |
| Administrators | 8 | Privileged — full system admin |
| IT support | 4 | Privileged — platform management |
| Auditors (read-only) | 6 | Read-only — audit log access |

---

## 2. Information Flows

The CMS receives data from and sends data to:

| System | Direction | Data | Method | Controls |
|--------|-----------|------|--------|---------|
| Agency Identity Provider (Entra ID) | Inbound | User identity tokens | SAML 2.0 / OIDC | TLS 1.3, MFA enforced |
| Document Management System | Bidirectional | Case documents | REST API (mTLS) | Certificate auth |
| External mail gateway | Outbound | Notification emails | SMTP/TLS | DLP policy applied |
| ATO (tax integration) | Inbound | TFN verification | Dedicated API | Mutual TLS |
| AUSTRAC | Bidirectional | Financial intelligence | Secure file transfer | SFTP + PGP encryption |

---

## 3. Essential Eight Implementation

### 3.1 Application Control
- **Status: Partially implemented (approaching ML2)**
- Microsoft Defender Application Control (MDAC) deployed on all 320 staff workstations.
- Executables must be signed by an approved publisher or match hash allowlist.
- Servers: Application control deployed on 6/8 application servers. 2 legacy report servers not yet covered.
- Allowed list reviewed 8 months ago (required: at least every 12 months — compliant).
- DLL and script blocking: enabled on workstations, not yet on servers.
- **Gap:** Application control not fully implemented on all servers (2 report servers outstanding).

### 3.2 Patch Applications
- **Status: ML2 compliant**
- Tenable.io vulnerability scanning — automated scans run daily.
- Critical/Extreme patches applied within 48 hours (verified via change records).
- High-risk patches applied within 2 weeks.
- Last scan date: 2 March 2024 (12 days ago — within 90-day IRAP window).
- 3 applications have outstanding medium-risk patches (Jira, Confluence, legacy reporting tool) — scheduled for next maintenance window.
- No unsupported application versions in use.

### 3.3 Configure Microsoft Office Macros
- **Status: ML2 compliant**
- Office macros disabled by Group Policy for all standard users.
- Macros blocked from internet by policy.
- 2 approved macro exceptions (Finance team) — running from trusted network path only.
- Macro exceptions documented and approved by CISO.
- Macro security settings protected against user changes.
- No digitally signed macros — not yet ML3.

### 3.4 User Application Hardening
- **Status: ML2 — partial**
- Web browsers: Java and Flash blocked. Internet Explorer 11 removed.
- PDF viewer configured to block internet access.
- Microsoft Office hardening: attack surface reduction rules applied via Intune.
- **Gap:** PowerShell v2 still present on 12 workstations (legacy hardware — upgrade scheduled Q2 2024).
- .NET 3.5 disabled where not required.

### 3.5 Restrict Administrative Privileges
- **Status: ML2 compliant**
- Separate privileged accounts in use — all 12 admin accounts separate from day-to-day accounts.
- Privileged accounts cannot access internet or email (enforced via Group Policy).
- Privileged access review completed February 2024 (8 accounts confirmed, 1 disabled, 3 added — within 12-month requirement).
- Privileged Access Workstations (PAWs): 4 dedicated PAWs for IT admin team.
- **Gap:** Just-in-time administration not yet implemented. Using standing access with JIT on roadmap (Entra PIM — Q3 2024).

### 3.6 Patch Operating Systems
- **Status: ML2–ML3**
- Workstations: 98% Windows 11 23H2. 6 machines on Windows 11 22H2 (supported — upgrade scheduled).
- Servers: All Windows Server 2022 (current).
- Network devices: All firmware current (Palo Alto firewalls and Cisco switches — patched within SLA).
- OS patching aligns with Patch Applications SLAs above.

### 3.7 Multi-Factor Authentication
- **Status: ML2 — partially phishing-resistant**
- MFA enforced for ALL users (standard and privileged) via Entra ID Conditional Access.
- Standard users: Microsoft Authenticator (push notification — not phishing-resistant).
- Privileged accounts (12 admin): FIDO2 hardware keys (Yubico YubiKey 5) — phishing-resistant. ✓
- VPN: MFA required.
- Cloud services (M365): MFA enforced.
- Break-glass accounts: 2 accounts — stored in physical safe, require dual-person access.
- **Gap:** Standard user MFA method (push notification) is not phishing-resistant. ML3 would require phishing-resistant MFA for all users.

### 3.8 Regular Backups
- **Status: ML3 compliant**
- Azure SQL MI: Automated backups — full weekly, differential daily, transaction log every 5–15 minutes.
- Retention: 35 days (operational recovery) + annual snapshots retained 7 years.
- Blob storage: Geo-redundant with immutable storage policy (WORM — Write Once Read Many).
- Backup restoration test: Completed January 2024 — full restoration tested, RTO 4 hours, RPO 15 minutes. ✓
- Backup access: Limited to 2 DBAs + CISO — PAM-controlled.
- Offsite copies: Geo-replicated to Azure Australia Southeast.

---

## 4. ISM Control Implementation (Key Areas)

### 4.1 Incident Response
- Incident response plan: Current (updated December 2023). Reviewed annually.
- Incident register: Maintained in ServiceNow ITSM.
- **Gap: ASD reporting process not formally documented.** Incidents currently reported to Department security team only. Process for escalation to ASD (ISM-1786) not yet established.
- Incident response exercise: Tabletop exercise completed November 2023.

### 4.2 System Monitoring (Logging)
- Microsoft Sentinel deployed — configured for CMS environment.
- Log sources: Entra ID sign-in logs, Azure Activity logs, SQL audit logs, Windows Security Event logs, network flow logs.
- Log retention: 12 months hot (Sentinel), 7 years cold (Azure Storage).
- Alert rules: 47 custom detection rules configured.
- Log review: Security team reviews daily alerts — Level 1 and 2 triage.
- Audit log integrity: Log export to immutable storage — tamper-evident.

### 4.3 Cryptography
- Data at rest: AES-256 (Azure Storage Service Encryption + SQL TDE).
- Data in transit: TLS 1.2/1.3 enforced (TLS 1.0/1.1 disabled).
- Certificate management: Internal PKI for server certificates + DigiCert for public-facing.
- Key management: Azure Key Vault (customer-managed keys for sensitive data tiers).

### 4.4 Network Security
- Perimeter: Palo Alto NGFWs — HA pair (active/passive).
- Web application firewall: Azure WAF (Prevention mode) on Application Gateway.
- Network segmentation: Production, development, management in separate VNETs with NSG controls.
- DDoS: Azure DDoS Protection Standard enabled.
- Egress filtering: All outbound internet traffic proxied through Zscaler.

### 4.5 Personnel Security
- All staff hold AGSVA Baseline clearance or above.
- IT administrators: all hold NV1 clearance.
- Security awareness training: 94% of staff completed FY2024 training (target 100%).
- 6% outstanding — automated reminders active, escalated to managers.

### 4.6 Penetration Testing
- Last penetration test: **27 months ago** (November 2021).
- **IRAP NOTE: This exceeds the 2-year maximum — a new penetration test is required before or during the IRAP assessment.**
- Scope of last test: External, web application + limited internal.
- All findings from last test: Closed (High x2, Medium x5, Low x3).

---

## 5. Known Risks and Exceptions

| Risk ID | Description | Rating | Treatment | Owner | Due |
|---------|-------------|--------|-----------|-------|-----|
| RISK-001 | Push notification MFA for standard users (not phishing-resistant) | Medium | Migrate to phishing-resistant — Entra Certificate-Based Auth project (Q4 2024) | CISO | Dec 2024 |
| RISK-002 | JIT administration not yet implemented | Medium | Entra PIM deployment in progress | IT Security | Sep 2024 |
| RISK-003 | Application control gap on 2 report servers | Medium | Scheduled server upgrade/replacement Q2 2024 | Infrastructure Lead | Jun 2024 |
| RISK-004 | PowerShell v2 on 12 legacy workstations | Medium | Hardware refresh Q2 2024 | Desktop Lead | Jun 2024 |
| RISK-005 | Penetration test overdue | High | New pentest commissioned — scheduled April 2024 | CISO | Apr 2024 |
| RISK-006 | ASD incident reporting process not formalised | High | Process being established — draft SOP in review | CISO | Mar 2024 |

---

## 6. Interconnected Systems Summary

| System | Owner | Classification | Security Assessment |
|--------|-------|---------------|-------------------|
| Azure Cloud Platform | Microsoft | OFFICIAL:Sensitive | IRAP assessed (Microsoft) |
| Entra ID / M365 | Microsoft | OFFICIAL:Sensitive | IRAP assessed (Microsoft) |
| Document Management System | DDA | OFFICIAL:Sensitive | Internal assessment 2022 |
| ATO Integration | ATO | OFFICIAL:Sensitive | ATO IRAP assessed |

---

*This document has been prepared to support IRAP assessment activities. All section 3 and 4 claims require technical verification by the IRAP assessor.*
*Version 2.1 — March 2024*
