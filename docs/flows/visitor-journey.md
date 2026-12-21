# Visitor Journey

- **Status:** Partial
- **Actor:** Visitor
- **Last updated:** 2026-12-21
- **Previous flow:** Entry point
- **Next flow:** [Role sign-in](role-sign-in.md)
- **Master map:** [App Flows](README.md) · [Implementation Status](../implementation/status.md)

## Steps
### Step 1: Land on home *(Live)*
- **Route:** `/` · **Feature:** [Public pages](../features/public-pages.md) · **Known bugs:** None
### Step 2: Browse services and open detail *(Live)*
- **Route:** `/services`, `/services/:slug` (unknown slug: 404)
### Step 3: Register as client or guard *(Planned)*
- **Route:** `/register/client`, `/register/guard` (placeholders)
### Step 4: Submit request *(Planned)*

## Exit & Terminal States
Registration then [Role sign-in](role-sign-in.md).

## Edge Cases & Recovery
Unknown service shows a not-found message.
