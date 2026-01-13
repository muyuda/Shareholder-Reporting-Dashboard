# Portfolio Tracker - Client

## What This Is
React frontend for portfolio tracking system. Admin manages entities/users, staff submits monthly data via dynamic forms.

## Stack
- React + Vite
- TanStack Query (API state management)
- Deployed on Netlify/Vercel (TBD)

## Structure
```
src/
  components/   # Reusable UI components
  pages/        # Route pages
  contexts/     # Auth context
  services/     # API client
  hooks/        # TanStack Query hooks
  utils/        # Helpers
```

## Entities
GHE, GKE (hydropower), GDM (medical), DEA (telco), DAV (charter), SCI (syariah financing), SNK (financing vehicle), NTL (agency), AURA (apparel)

## Roles
- Admin: manage entities, users, view all submissions
- Staff: submit/edit for their entity only

## Key Design Decisions
1. Dynamic forms rendered from FormSchema (fetched from API)
2. Drafts saved to localStorage (not backend)
3. JWT stored in localStorage, attached to all API requests
4. TanStack Query for server state, caching, and refetching

## Guardrails
- All API calls go through `services/api.js`
- Use TanStack Query hooks for data fetching, not raw useEffect
- Use auth context for user state, never read JWT directly
- Role-based UI: check user.role before rendering admin features
- No hardcoded entity data - always fetch from API
- Form validation before submit
- Handle 401 responses globally (auto-logout + invalidate queries)
- Read `../shareholder-reporting-backend/docs/api.md` before integrating any API
