# Aspen Labs Client Portal

Submit and track website change requests through a clean, token-based portal.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Demo client token: `demo-token-acme`

## Architecture

```
src/
  app/                    # Next.js App Router pages & API routes
    api/requests/         # REST API for change requests
    dashboard/[token]/    # Client dashboard (status tracking)
    request/[token]/      # Change request form
  lib/
    types/                # Shared interfaces & types
    data/                 # Data access layer (JSON-backed, Supabase-ready)
    storage/              # File storage abstraction (local filesystem)
    services/             # Business logic
    supabase/             # Supabase migration plan
config/
  clients.json            # Client token configuration
data/
  requests.json           # Local request storage (gitignored)
```

## Data Layer

All data operations go through interfaces in `lib/types/`. Current implementation uses local JSON files. To migrate to Supabase, implement the same interfaces and swap exports in `lib/data/index.ts`. See `lib/supabase/README.md` for the full migration plan.

## Deploy

Designed for Vercel deployment. Push to main and connect the repo.
