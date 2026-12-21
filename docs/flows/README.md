# App Flows (Onboarding → Final State)

- **Last updated:** 2026-12-21
- **Tracker:** [Implementation Status](../implementation/status.md)

```text
[Visitor] -> [Register client/guard] -> [Admin review/KYC] -> [Request] -> [Approve] -> [Assign/Dispatch] -> [Delivery] -> [Payment/Close]
```

| # | Flow | Actor | Status | Key Features | Known Bugs |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | [Visitor journey](visitor-journey.md) | Visitor | Partial | [Public pages](../features/public-pages.md) | — |
| 2 | [Role sign-in](role-sign-in.md) | All roles | Partial | [Auth](../features/auth-foundation.md), [Dashboards](../features/dashboards.md) | — |
| 3 | [Request to booking](request-to-booking.md) | Client / Guard / Admin | Partial | [Route scaffold](../features/route-scaffold.md) | — |
