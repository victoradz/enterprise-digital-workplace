# Enterprise Digital Workplace

A portfolio case study of a multi-company digital workplace delivered on Microsoft 365. The production implementation combines SharePoint Framework (SPFx), React, TypeScript, Microsoft Entra ID, Microsoft Graph, PowerShell and Intune.

> This repository contains an independently written, fictional demonstration and architectural documentation, not the employer's production source, data or deployment configuration. The demo is not an authentication or authorisation system.

## Overview

One entry point connects employees to their authorised company workplaces, departmental documents, operational trackers, employee services and business applications. Existing operational systems remain the source of truth rather than being duplicated.

## Explore

- [Interactive demonstration](demo/index.html) — open locally in a browser, select a fictional employee role, explore responsive navigation.
- [Architecture and security](docs/architecture.md)
- [Delivery and roadmap](docs/roadmap.md)
- [Illustrative TypeScript role filter](examples/entitlements.ts)

## Delivered in the underlying implementation

- Unified landing page and company-specific workspaces; reusable departmental interface.
- Entra group-based role mappings and SharePoint permission checks; native SharePoint access remains authoritative.
- Existing operational dashboard, project, task and service-desk integration through resource links.
- Departmental library navigation, policy centre and company-specific announcement registers.
- Versioned SPFx packages, automated provisioning, recovery checkpoints and permission reconciliation.
- Published management-review release; Intune startup configuration assigned to approved users.

## Status and limitations

Management-review release, not final production acceptance. Individual employee access tests, actual-device responsiveness, endpoint installation verification, document collaboration permissions and content population remain outstanding. Attendance, embedded departmental trackers, approvals and analytics are future work. Library aggregation currently means authorised library links, not document-level search. The browser demo uses synthetic role data only.

## Run the demo

Clone or download this repository and open `demo/index.html`. No dependencies or Microsoft tenant access are needed. Use the role selector to compare fictional roles. The cards are illustrative, not live business systems.

## Public release boundaries

No production code, tenant URLs, identifiers, employee information, screenshots or internal reports are included. Obtain employer approval before public disclosure of any employer-owned material. No open-source licence is asserted for employer-owned code; the original demonstration is provided for portfolio viewing, with no licence grant beyond applicable law.
