create extension if not exists "pgcrypto";

create table if not exists public.meetings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  start_at timestamptz not null,
  end_at timestamptz not null,
  attendees text[] not null default '{}',
  meeting_url text,
  source text not null check (source in ('sample', 'google_calendar', 'manual')),
  source_event_id text,
  status text not null default 'scheduled' check (status in ('scheduled', 'prepared', 'summarized')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, source, source_event_id)
);

create table if not exists public.meeting_outputs (
  id uuid primary key default gen_random_uuid(),
  meeting_id uuid not null references public.meetings(id) on delete cascade,
  summary text not null,
  decisions text[] not null default '{}',
  risks text[] not null default '{}',
  raw_input text,
  created_at timestamptz not null default now()
);

create table if not exists public.action_items (
  id uuid primary key default gen_random_uuid(),
  meeting_id uuid not null references public.meetings(id) on delete cascade,
  output_id uuid references public.meeting_outputs(id) on delete set null,
  title text not null,
  owner text,
  due_at date,
  status text not null default 'todo' check (status in ('todo', 'doing', 'blocked', 'done')),
  source text not null default 'ai' check (source in ('ai', 'manual', 'sample')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.meetings enable row level security;
alter table public.meeting_outputs enable row level security;
alter table public.action_items enable row level security;

create policy "Users can read own meetings"
  on public.meetings for select
  using (auth.uid() = user_id);

create policy "Users can insert own meetings"
  on public.meetings for insert
  with check (auth.uid() = user_id);

create policy "Users can update own meetings"
  on public.meetings for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can read own meeting outputs"
  on public.meeting_outputs for select
  using (
    exists (
      select 1 from public.meetings
      where meetings.id = meeting_outputs.meeting_id
      and meetings.user_id = auth.uid()
    )
  );

create policy "Users can insert own meeting outputs"
  on public.meeting_outputs for insert
  with check (
    exists (
      select 1 from public.meetings
      where meetings.id = meeting_outputs.meeting_id
      and meetings.user_id = auth.uid()
    )
  );

create policy "Users can read own action items"
  on public.action_items for select
  using (
    exists (
      select 1 from public.meetings
      where meetings.id = action_items.meeting_id
      and meetings.user_id = auth.uid()
    )
  );

create policy "Users can insert own action items"
  on public.action_items for insert
  with check (
    exists (
      select 1 from public.meetings
      where meetings.id = action_items.meeting_id
      and meetings.user_id = auth.uid()
    )
  );

create policy "Users can update own action items"
  on public.action_items for update
  using (
    exists (
      select 1 from public.meetings
      where meetings.id = action_items.meeting_id
      and meetings.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.meetings
      where meetings.id = action_items.meeting_id
      and meetings.user_id = auth.uid()
    )
  );

