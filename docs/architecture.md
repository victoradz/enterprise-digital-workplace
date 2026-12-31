# Architecture and security

```mermaid
flowchart TD
  A[Managed Windows endpoint] --> B[Unified SharePoint entry]
  U[Browser or mobile device] --> B
  B --> C[SPFx React interface]
  C --> D[Signed-in user group membership]
  D --> E[Role-based navigation]
  E --> F[Company workspaces]
  E --> G[Department workspaces]
  E --> H[Shared services]
  F --> I[SharePoint permission boundary]
  G --> I
  H --> I
  I --> J[Existing libraries and operational systems]
```

## Design decisions

- One landing URL, distinct company site boundaries; shared services are not a route around company isolation.
- Use signed-in user group membership and resource permission checks to decide which links to render. Fail closed when a membership or permission query fails. SharePoint enforces actual access, even if someone knows a direct URL.
- Keep departmental projects, tickets and documents in their authoritative systems. Link to existing resources before introducing new integrations.
- Use declarative resource configuration and a reusable department layout. New apps require approved destinations, owners and access requirements.
- Separate platform administration from ordinary business-role navigation. Administrative access is reported as an exception, not a business entitlement.
- Deploy versioned packages, retain recovery artifacts, verify each site installation and record publication and homepage changes.
- Use Intune user-context startup configuration to launch the central page on eligible managed devices. Assignment is not proof of installation.

## Validation strategy

Positive and negative access tests for single-company and cross-company accounts; direct URLs, library and item permissions; actual device layouts and navigation; endpoint check-in and next sign-in; rollback rehearsal. Never treat hidden UI elements as an access-control boundary. The sample code illustrates filtering only and is not production security code.
