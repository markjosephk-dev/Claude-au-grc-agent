# System Security Plan — PROTECTED System
## Demo Agency — Grants Management System

**System Name:** Grants Portal  
**Classification:** PROTECTED  
**System Owner:** Director, Grants and Programs  
**Authorising Officer:** SES Band 1, Digital Division  
**Date:** March 2024  

---

## System Description

The Grants Management System (GMS) processes grant applications and funding data for Demo Agency's grant programs. The system handles information classified at the PROTECTED level, including commercial-in-confidence applicant information, financial data, and policy-sensitive funding decisions.

**Hosting:** On-premises — Agency data centre (Tier 3 facility, Canberra)  
**IRAP Assessment Status:** Due — last assessed 3 years ago (overdue)  

---

## Security Controls Summary

### Access Control
- Role-based access control implemented.
- Separate admin and standard user accounts.
- Privileged access workstations (PAWs) in use for 8 system administrators.
- MFA enforced using hardware FIDO2 tokens for all privileged accounts.
- MFA enforced using smart cards for all standard users.
- Annual access review conducted.
- Just-in-time access implemented for production database changes.

### Cryptography
- AES-256 encryption at rest.
- TLS 1.3 for all data in transit.
- ASD-approved algorithms in use.
- Certificate management via internal PKI (PROTECTED PKI).

### Incident Response
- Incident response plan current (updated December 2023).
- Cyber incidents reported to ASD within required timeframes.
- Annual incident response exercise completed.

### Backups
- Daily backups, retained for 90 days.
- Weekly full backups retained for 12 months.
- Backups stored in offline tape (air-gapped).
- Restoration tested quarterly.

### Vulnerability Management
- Weekly vulnerability scans (Qualys).
- Extreme risk patches applied within 48 hours.
- High-risk patches applied within 2 weeks.
- Penetration test conducted 14 months ago (approaching 2-year limit).

### Essential Eight
- Application control: ML3 on workstations, ML2 on servers.
- Patch applications: ML3.
- Office macros: ML3 (digitally signed macros only).
- User application hardening: ML2 (PowerShell v2 still present on 3 legacy servers).
- Restrict admin privileges: ML3.
- Patch OS: ML3.
- MFA: ML3 (phishing-resistant hardware tokens).
- Backups: ML3.

---

*This is a sample document for demonstration purposes.*
