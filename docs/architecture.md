# Architecture

| Concern | Choice |
| :--- | :--- |
| Framework | TanStack Start + Router (file routes in `src/routes`) |
| Server state | TanStack Query, per-request client in `src/router.tsx` |
| Client state | Zustand auth mirror (`src/stores/auth.ts`) |
| HTTP | Axios factory (`src/lib/api.ts`) |
| Styling | Tailwind 4 (shadcn not installed yet: registry unreachable) |

## Route layout

- `_public` pathless layout (header/footer): `/`, `/services`, `/services/$slug`, `/about`, `/blogs`, `/register/guard`, `/register/client`, `/login`
- `/admin/login` plus `/admin/_dash` layout (roles `admin`, `super_admin`): overview, requests, guards, clients, services, payments, reports, super
- `/client` (role `client`) and `/guard` (role `guard`) portals

Back: [Docs](README.md)
