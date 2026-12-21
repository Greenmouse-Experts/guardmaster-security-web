# Architecture

| Concern | Choice |
| :--- | :--- |
| Framework | TanStack Start + Router (file routes in `src/routes`) |
| Server state | TanStack Query, per-request client in `src/router.tsx` |
| Client state | Zustand auth mirror (`src/stores/auth.ts`) |
| HTTP | Axios + TanStack Query domains in `src/api/<domain>/` (see [API docs](api/README.md)); `src/lib/api.ts` re-exports for compat |
| UI | Tailwind 4 + shadcn/ui `base-nova` (neutral tokens in `src/styles.css`, components in `src/components/ui`) + ReUI (`@reui` registry, items in `src/components/reui`) |

ReUI free items install with the plain `@reui` registry in `components.json` (`bunx shadcn@latest add @reui/<name>`, or `./node_modules/.bin/shadcn add @reui/<name>`). Premium ReUI items need the authenticated form: set `"Authorization": "Bearer ${REUI_LICENSE_KEY}"` headers on `@reui` in `components.json` and put `REUI_LICENSE_KEY=...` in `.env.local` (git-ignored).

## Route layout

- `_public` pathless layout (header/footer): `/`, `/services`, `/services/$slug`, `/about`, `/blogs`, `/register/guard`, `/register/client`, `/login`
- `/admin/login` plus `/admin/_dash` layout (roles `admin`, `super_admin`): overview, requests, guards, clients, services, payments, reports, super
- `/client` (role `client`) and `/guard` (role `guard`) portals

Back: [Docs](README.md)
