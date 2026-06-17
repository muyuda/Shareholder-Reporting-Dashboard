# Shareholder Reporting Dashboard

React frontend for shareholder reporting system. Admin manages entities/users, staff submits monthly data via dynamic forms.

## Tech Stack

- React 18 + TypeScript
- Vite (build tool)
- TanStack Query (server state management)
- Tailwind CSS (styling)
- Axios (HTTP client)

## Prerequisites

- Node.js 18+
- Backend API running (default: http://localhost:8080)

## Getting Started

1. Clone the repository

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Configure environment variables in `.env`:
   ```
   VITE_API_URL=http://localhost:8080/api
   ```

5. Start development server:
   ```bash
   npm run dev
   ```

   App runs at http://localhost:3000

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:8080/api` |

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
  components/   # Reusable UI components
  pages/        # Route pages
  contexts/     # React contexts
  services/     # API client
  hooks/        # TanStack Query hooks
  types.ts      # TypeScript types
  constants.ts  # Static data
```

## Deployment

### Netlify
The `public/_redirects` file is configured for SPA routing.

### Vercel
The `vercel.json` file is configured for SPA routing.
