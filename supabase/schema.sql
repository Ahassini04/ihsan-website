-- Ihsan feature request schema.
-- Run once in the Supabase SQL editor.

create extension if not exists "pgcrypto";

create table if not exists feature_requests (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  body         text not null,
  label        text not null,
  status       text not null default 'considering',
  username     text not null,
  email        text,
  anonymous    boolean not null default false,
  votes        integer not null default 1,
  created_at   timestamptz not null default now()
);

create index if not exists feature_requests_status_idx on feature_requests (status);
create index if not exists feature_requests_created_at_idx on feature_requests (created_at desc);

create table if not exists feature_comments (
  id           uuid primary key default gen_random_uuid(),
  request_id   uuid not null references feature_requests(id) on delete cascade,
  body         text not null,
  username     text not null,
  anonymous    boolean not null default false,
  is_admin     boolean not null default false,
  parent_id    uuid references feature_comments(id) on delete set null,
  created_at   timestamptz not null default now()
);

create index if not exists feature_comments_request_id_idx on feature_comments (request_id, created_at);
