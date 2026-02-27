# System Security Plan (SSP)
## Demo Agency — Internal HR and Payroll Portal

**System Name:** HR Portal  
**Classification:** OFFICIAL:Sensitive  
**System Owner:** Chief People Officer  
**Authorising Officer:** Chief Information Officer  
**Date:** March 2024  
**Version:** 1.2  

---

## 1. System Overview

The HR Portal is an internal web application used by Demo Agency staff to access payroll, leave management, and HR records. The system processes personal information and salary data classified as OFFICIAL:Sensitive.

**Architecture:**
- Front-end: React web application hosted on Microsoft Azure (Australia East)
- Back-end: Node.js API hosted on Azure App Service
- Database: Azure SQL Database (Australia East)
- Authentication: Azure Active Directory with MFA enabled for all users

**Users:** Approximately 450 internal staff and 12 HR administrators.

---

## 2. Essential Eight Implementation Status

### Application Control
Currently, application control is implemented on workstations using Microsoft Defender Application Control (MDAC). All executables must be signed by an approved publisher. The allowed list is reviewed annually. **Application control is NOT implemented on servers.**

### Patch Applications
- Critical patches applied within 48 hours via SCCM.
- High-risk patches applied within 2 weeks.
- Vulnerability scanning performed fortnightly using Tenable.
- Some legacy Java applications have not been updated in 6 months due to compatibility issues.

### Configure Microsoft Office Macros
- Microsoft Office macros are disabled by Group Policy for all standard users.
- Macros blocked from the internet.
- No digitally signed macros in use.
- 3 exceptions granted for finance team (macros from shared network drive).

### User Application Hardening
- Web browsers configured to block Java and Flash.
- Internet Explorer 11 removed.
- PowerShell v2 still present on legacy workstations (approximately 40 machines).
- PDF software configured to block internet access.

### Restrict Administrative Privileges
- Separate privileged and standard user accounts in use.
- Privileged accounts prevented from accessing internet and email.
- Privileged access review conducted 18 months ago (overdue — required annually).
- Just-in-time administration NOT implemented.
- 15 privileged accounts identified; 2 may be orphaned.

### Patch Operating Systems
- Windows 11 deployed on 85% of workstations.
- 45 workstations still running Windows 10 (supported until October 2025).
- All servers running Windows Server 2022 (current).
- OS patching aligns with patch application SLAs above.

### Multi-Factor Authentication
- MFA enforced for all user accounts via Azure MFA (Authenticator App).
- MFA enforced for all administrator accounts.
- VPN requires MFA.
- MFA method: Microsoft Authenticator (push notifications) — not phishing-resistant.
- Emergency access accounts (2) do not require MFA (break-glass accounts).

### Regular Backups
- Daily backups of Azure SQL Database using Azure Backup.
- Backups retained for 35 days.
- Backups stored in geo-redundant storage (Australia East + Australia Southeast).
- Backup restoration tested 14 months ago (overdue — required annually).
- Backup access limited to 2 database administrators.

---

## 3. Incident Response

- Incident response plan exists (last updated January 2023).
- Security incidents reported to IT Security team via ITSM system.
- Incidents NOT currently reported to ASD as required for OFFICIAL:Sensitive systems.
- No formal IRAP assessment conducted.

---

## 4. Network Security

- Web Application Firewall (WAF) deployed on Azure Front Door.
- Network Security Groups (NSGs) in use to restrict traffic.
- TLS 1.2/1.3 enforced for all connections.
- DDoS protection enabled.
- Penetration test last performed 2.5 years ago (overdue — required at least every 2 years).

---

## 5. Personnel Security

- All staff hold AGSVA-cleared positions at Baseline or above.
- Security awareness training completed by 78% of staff (target: 100%).
- Joiners/movers/leavers process documented but manual.

---

## 6. Interconnected Systems

| System | Classification | Interface Type | Security Controls |
|--------|---------------|----------------|-------------------|
| Finance ERP | OFFICIAL:Sensitive | API (HTTPS) | mTLS |
| Identity Provider (Azure AD) | OFFICIAL:Sensitive | SAML/OIDC | MFA enforced |
| Corporate Email | OFFICIAL | SMTP | TLS |

---

*End of SSP*
