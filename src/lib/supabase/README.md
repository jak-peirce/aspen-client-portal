# Supabase Migration Plan

## Overview
The data layer is currently backed by local JSON files. When ready, swap to Supabase by implementing the same interfaces defined in `lib/types/`.

## Steps to Migrate

### 1. Install Supabase Client
```bash
npm install @supabase/supabase-js
```

### 2. Create Supabase Tables

```sql
-- clients table
create table clients (
  token text primary key,
  name text not null,
  email text not null,
  repo text not null,
  active boolean default true,
  created_at timestamptz default now()
);

-- requests table
create table requests (
  id uuid primary key default gen_random_uuid(),
  client_token text references clients(token),
  change_type text not null,
  description text not null,
  priority text not null default 'normal',
  contact_email text not null,
  status text not null default 'submitted',
  preview_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- attachments table
create table attachments (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references requests(id) on delete cascade,
  filename text not null,
  original_name text not null,
  mime_type text not null,
  size integer not null,
  path text not null
);
```

### 3. Create New Repository Implementations

Create `lib/data/supabase-client-repository.ts` implementing `IClientRepository`
and `lib/data/supabase-request-repository.ts` implementing `IRequestRepository`.

### 4. Swap the Exports in `lib/data/index.ts`

```typescript
// Before (JSON)
import { JsonClientRepository } from "./client-repository";
export const clientRepository = new JsonClientRepository();

// After (Supabase)
import { SupabaseClientRepository } from "./supabase-client-repository";
export const clientRepository = new SupabaseClientRepository();
```

### 5. File Storage Migration

Replace `LocalFileStorage` in `lib/storage/` with a Supabase Storage implementation.
Create a `supabase-storage.ts` that implements `IFileStorage` using Supabase Storage buckets.

### 6. Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```
