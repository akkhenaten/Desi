-- ============================================================
-- Desi – Initial Schema
-- Every table has building_id for row-level isolation.
-- Audit log is append-only: no UPDATE or DELETE ever.
-- RLS is enabled on every table.
-- ============================================================

-- ── Extensions ────────────────────────────────────────────
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ── Buildings ─────────────────────────────────────────────
create table buildings (
  id            uuid primary key default uuid_generate_v4(),
  name          text not null,
  address       text,
  timezone      text not null default 'Europe/London',
  config        jsonb not null default '{}',
  created_at    timestamptz not null default now()
);

alter table buildings enable row level security;

-- ── Users ─────────────────────────────────────────────────
create type user_role as enum (
  'resident',
  'concierge',
  'operations_manager',
  'security',
  'cleaning',
  'fm_engineer',
  'asset_manager',
  'contractor',
  'building_manager',
  'admin'
);

create table users (
  id            uuid primary key references auth.users(id) on delete cascade,
  building_id   uuid not null references buildings(id),
  email         text not null,
  full_name     text not null,
  role          user_role not null,
  phone         text,
  avatar_url    text,
  active        boolean not null default true,
  created_at    timestamptz not null default now()
);

alter table users enable row level security;

create policy "users: own building" on users
  using (building_id = (select building_id from users where id = auth.uid()));

-- ── Units ─────────────────────────────────────────────────
create type unit_status as enum ('occupied', 'vacant', 'reserved');

create table units (
  id            uuid primary key default uuid_generate_v4(),
  building_id   uuid not null references buildings(id),
  unit_number   text not null,
  floor         int,
  bedrooms      int,
  status        unit_status not null default 'vacant',
  created_at    timestamptz not null default now(),
  unique (building_id, unit_number)
);

alter table units enable row level security;

create policy "units: own building" on units
  using (building_id = (select building_id from users where id = auth.uid()));

-- ── Arrangements ──────────────────────────────────────────
create type arrangement_type as enum ('owner', 'tenant');
create type arrangement_status as enum ('active', 'expired', 'terminated');

create table arrangements (
  id            uuid primary key default uuid_generate_v4(),
  building_id   uuid not null references buildings(id),
  unit_id       uuid not null references units(id),
  resident_id   uuid not null references users(id),
  type          arrangement_type not null,
  start_date    date not null,
  end_date      date,
  status        arrangement_status not null default 'active',
  notes         text,
  created_at    timestamptz not null default now()
);

alter table arrangements enable row level security;

create policy "arrangements: own building" on arrangements
  using (building_id = (select building_id from users where id = auth.uid()));

-- ── Keys ──────────────────────────────────────────────────
create type key_type as enum ('fob', 'key', 'card', 'remote');
create type key_status as enum ('in', 'out', 'lost', 'decommissioned');

create table keys (
  id            uuid primary key default uuid_generate_v4(),
  building_id   uuid not null references buildings(id),
  tag           text not null,               -- human-readable key tag e.g. "A-042"
  type          key_type not null default 'fob',
  description   text,
  arrangement_id uuid references arrangements(id),  -- null = unassigned
  status        key_status not null default 'in',
  released_at   timestamptz,
  released_to   uuid references users(id),
  due_back_at   timestamptz,
  created_at    timestamptz not null default now(),
  unique (building_id, tag)
);

alter table keys enable row level security;

create policy "keys: own building" on keys
  using (building_id = (select building_id from users where id = auth.uid()));

-- ── Key Events (append-only log) ─────────────────────────
create type key_event_type as enum ('released', 'returned', 'lost', 'found', 'decommissioned');

create table key_events (
  id            uuid primary key default uuid_generate_v4(),
  building_id   uuid not null references buildings(id),
  key_id        uuid not null references keys(id),
  event_type    key_event_type not null,
  actor_id      uuid not null references users(id),
  recipient_id  uuid references users(id),
  notes         text,
  created_at    timestamptz not null default now()
);

alter table key_events enable row level security;

create policy "key_events: own building" on key_events
  using (building_id = (select building_id from users where id = auth.uid()));

-- ── Parcels ───────────────────────────────────────────────
create type parcel_status as enum ('in_storage', 'collected', 'returned_to_sender', 'lost');

create table parcels (
  id            uuid primary key default uuid_generate_v4(),
  building_id   uuid not null references buildings(id),
  unit_id       uuid not null references units(id),
  resident_id   uuid references users(id),
  carrier       text,
  tracking_ref  text,
  description   text,
  photo_url     text,
  shelf_location text,
  status        parcel_status not null default 'in_storage',
  received_at   timestamptz not null default now(),
  collected_at  timestamptz,
  collected_by  uuid references users(id),
  created_at    timestamptz not null default now()
);

alter table parcels enable row level security;

create policy "parcels: own building" on parcels
  using (building_id = (select building_id from users where id = auth.uid()));

-- ── Notifications ─────────────────────────────────────────
create table notifications (
  id            uuid primary key default uuid_generate_v4(),
  building_id   uuid not null references buildings(id),
  recipient_id  uuid not null references users(id),
  event         text not null,
  title         text not null,
  body          text not null,
  data          jsonb not null default '{}',
  read_at       timestamptz,
  created_at    timestamptz not null default now()
);

alter table notifications enable row level security;

create policy "notifications: own" on notifications
  using (recipient_id = auth.uid());

-- ── Audit Log (append-only) ───────────────────────────────
create table audit_log (
  id            uuid primary key default uuid_generate_v4(),
  building_id   uuid not null references buildings(id),
  actor_id      uuid not null references users(id),
  actor_name    text not null,
  action        text not null,
  subject_type  text not null,
  subject_id    uuid,
  before_state  jsonb,
  after_state   jsonb,
  ip_address    inet,
  created_at    timestamptz not null default now()
);

alter table audit_log enable row level security;

create policy "audit_log: own building managers" on audit_log
  using (
    building_id = (select building_id from users where id = auth.uid())
    and exists (
      select 1 from users u
      where u.id = auth.uid()
      and u.role in ('building_manager', 'admin', 'operations_manager')
    )
  );

-- ── Approval Requests ─────────────────────────────────────
create type approval_status as enum ('pending', 'approved', 'rejected', 'withdrawn');

create table approval_requests (
  id            uuid primary key default uuid_generate_v4(),
  building_id   uuid not null references buildings(id),
  module        text not null,
  subject_type  text not null,
  subject_id    uuid,
  requested_by  uuid not null references users(id),
  approver_id   uuid references users(id),
  status        approval_status not null default 'pending',
  notes         text,
  created_at    timestamptz not null default now(),
  decided_at    timestamptz
);

alter table approval_requests enable row level security;

create policy "approval_requests: own building" on approval_requests
  using (building_id = (select building_id from users where id = auth.uid()));

-- ── Offline Sync Queue ────────────────────────────────────
create table offline_sync_queue (
  id            uuid primary key default uuid_generate_v4(),
  building_id   uuid not null references buildings(id),
  user_id       uuid not null references users(id),
  table_name    text not null,
  operation     text not null check (operation in ('INSERT', 'UPDATE')),
  payload       jsonb not null,
  created_at    timestamptz not null,    -- when the action was taken offline
  synced_at     timestamptz,
  error         text
);

alter table offline_sync_queue enable row level security;

create policy "offline_sync_queue: own" on offline_sync_queue
  using (user_id = auth.uid());

-- ── AI Usage Log ─────────────────────────────────────────
create table ai_usage_log (
  id            uuid primary key default uuid_generate_v4(),
  building_id   uuid not null references buildings(id),
  user_id       uuid not null references users(id),
  intent        text not null,
  tokens_used   int not null default 0,
  created_at    timestamptz not null default now()
);

alter table ai_usage_log enable row level security;

create policy "ai_usage_log: own building managers" on ai_usage_log
  using (
    building_id = (select building_id from users where id = auth.uid())
    and exists (
      select 1 from users u
      where u.id = auth.uid()
      and u.role in ('building_manager', 'admin')
    )
  );

-- ── Indexes ───────────────────────────────────────────────
create index on users (building_id);
create index on units (building_id);
create index on arrangements (building_id, unit_id);
create index on keys (building_id, status);
create index on key_events (building_id, key_id);
create index on parcels (building_id, status);
create index on notifications (recipient_id, read_at);
create index on audit_log (building_id, created_at desc);
create index on approval_requests (building_id, status);
