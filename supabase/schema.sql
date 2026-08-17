-- JourneyOS V1 schema. Multi-tenant-ready: workspace defaults to 'me'
-- so selling access later is a data migration, not a rewrite.

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  workspace text not null default 'me',
  journey text not null,
  email text not null,
  name text,
  ref_code_used text,          -- who referred them
  own_ref_code text unique,    -- their personal share code
  email2_sent_at timestamptz,
  email3_sent_at timestamptz,
  created_at timestamptz not null default now(),
  unique (workspace, journey, email)
);

create table if not exists purchases (
  id uuid primary key default gen_random_uuid(),
  workspace text not null default 'me',
  journey text not null,
  email text not null,
  amount_cents integer not null,
  currency text not null default 'eur',
  ref_code_used text,
  own_ref_code text unique,
  stripe_session_id text unique,
  created_at timestamptz not null default now()
);

-- Milestone rewards already sent (so the cron never double-sends)
create table if not exists rewards (
  id uuid primary key default gen_random_uuid(),
  workspace text not null default 'me',
  ref_code text not null,
  milestone integer not null,
  sent_at timestamptz not null default now(),
  unique (ref_code, milestone)
);

-- Lock tables down: the app uses the service-role key server-side only.
alter table leads enable row level security;
alter table purchases enable row level security;
alter table rewards enable row level security;
