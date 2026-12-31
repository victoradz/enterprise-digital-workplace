# Enterprise Digital Workplace

**One digital entry point. Multiple business environments. Access governed by responsibility.**

![Microsoft 365](https://img.shields.io/badge/Microsoft%20365-Enterprise-0078D4)
![SPFx](https://img.shields.io/badge/SharePoint-SPFx-038387)
![React](https://img.shields.io/badge/React-Frontend-087EA4)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![PowerShell](https://img.shields.io/badge/PowerShell-Automation-5391FE)
![Entra ID](https://img.shields.io/badge/Entra%20ID-Identity-0078D4)
![Intune](https://img.shields.io/badge/Intune-Endpoint%20Management-0078D4)

> **Portfolio case study** — an independently written, anonymised demonstration of an enterprise digital workplace implementation. This repository does not contain the employer's production source, configuration, employee data or internal documents.

[Architecture](docs/architecture.md) · [Development roadmap](docs/roadmap.md) · [Role-filtering example](examples/entitlements.ts) · [Demo source](demo/index.html)

## Business problem

Separate company portals, departmental resources and operational tools can create fragmented employee experiences. A unified workplace should make authorised resources easy to discover without moving all business data into a single unrestricted location or replacing systems that already work.

## Solution

The underlying implementation brings company workspaces, employee services, document libraries and department-specific applications together through a personalised entry point. Existing operational systems remain the source of truth. A reusable departmental interface supports documents, trackers and applications, with additional integrations planned as business needs evolve.

## Architecture

```mermaid
flowchart TD
    A[Employee on managed device] --> B[Unified digital workplace]
    B --> C[SPFx / React / TypeScript]
    C --> D[Signed-in identity and role checks]
    D --> E[Microsoft Entra ID / Microsoft Graph]
    D --> F[SharePoint permission checks]
    F --> G[Authorised company workplaces]
    G --> H[Departmental workspaces]
    H --> I[Documents and SOP libraries]
    H --> J[Existing trackers and applications]
    G --> K[Shared services and announcements]
    L[PowerShell deployment automation] -.-> C
    M[Intune startup assignment] -.-> A
```

The diagram illustrates the underlying implementation, not services provisioned by this demo repository.

## Functional capabilities

| Capability | Underlying implementation |
|---|---|
| Unified workplace | Single entry point with personalised company navigation |
| Departmental workspaces | Reusable interface for documents, trackers and applications |
| Operational integration | Links to existing project, task and service desk systems |
| Resource discovery | Aggregated authorised library links, not document-level search |
| Employee services | Central navigation to existing business applications |
| Governance | Policy and SOP centre; company-specific announcement registers |
| Endpoint automation | Startup configuration assigned through Intune |

## Identity and security

- Entra security groups and role mappings determine which resources are presented.
- SharePoint permissions remain the authoritative access boundary; hidden navigation is not a security control.
- Signed-in-user permission checks support role-aware discovery.
- Administrative reconciliation distinguishes approved employee access from administrator exceptions.
- Recovery checkpoints and staged deployments support controlled change management.

The browser demonstration uses fictional identities and does **not** implement authentication, enforce real authorisation or connect to a tenant. The TypeScript example illustrates role filtering only.

## Engineering delivery lifecycle

| Stage | Engineering activity |
|---|---|
| Discovery | Map business units, existing platforms, roles and operational requirements |
| Architecture | Separate company and departmental boundaries; define reusable interfaces |
| Provisioning | Automate site, library and register configuration with PowerShell |
| Security | Configure and reconcile role-based permissions |
| Development | Build and package the SPFx application using React and TypeScript |
| Release | Versioned packages, recovery backups, staged upgrades and publication |
| Validation | Smoke tests and administrative permission reconciliation; user acceptance remains outstanding |
| Improvement | Incorporate stakeholder feedback and prioritise the next integrations |

## Explore the portfolio demo

The static demonstration can be opened locally with no dependencies, Microsoft account or tenant access:

```text
git clone https://github.com/victoradz/enterprise-digital-workplace.git
cd enterprise-digital-workplace
```

Open `demo/index.html` in a browser and select a fictional employee role to explore the navigation. The cards are illustrative; they do not open real company systems.

## Repository structure

```text
enterprise-digital-workplace/
├── README.md
├── demo/
│   └── index.html
├── docs/
│   ├── architecture.md
│   └── roadmap.md
└── examples/
    └── entitlements.ts
```

## Delivery status and roadmap

The underlying platform was published for management review in December 2026. This was an initial functional release, not final production acceptance.

| Delivered or configured | Further development and validation |
|---|---|
| Unified company and departmental navigation | Employee acceptance and device responsiveness tests |
| Administrative RBAC reconciliation | Real-user access and document collaboration validation |
| Existing operational system links | Embedded departmental trackers and application development |
| Libraries, policy centre and announcement infrastructure | Content population, workflows and reporting |
| Intune startup assignment | Endpoint installation and launch verification |
| Versioned application deployment | Workforce scheduling and performance system integration |

See the [development roadmap](docs/roadmap.md) for additional context.

## Portfolio boundaries

This repository is an original educational and portfolio demonstration, not a deployable production SPFx solution. It contains no employer-owned production source or tenant configuration. No open-source licence or rights to employer-owned material are granted. Obtain the relevant organisational approval before publishing any production screenshots, source, data or internal documentation.
