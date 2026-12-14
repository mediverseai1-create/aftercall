-- AfterCall schema. Run once in the Supabase SQL editor on a new project.

create table organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  writing_notes text not null default '',
  summary_focus text not null default '',
  slack_webhook_url text,
  currency text not null default 'USD',
  created_at timestamptz not null default now()
);

create table memberships (
  org_id uuid not null references organizations on delete cascade,
  user_id uuid not null unique references auth.users on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  email text not null,
  full_name text not null default '',
  created_at timestamptz not null default now(),
  primary key (org_id, user_id)
);

create table invites (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  email text not null check (email = lower(email)),
  role text not null default 'member' check (role in ('admin','member')),
  created_at timestamptz not null default now(),
  unique (org_id, email)
);

create table accounts (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  name text not null check (char_length(name) between 1 and 160),
  domain text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now(),
  unique (org_id, id)
);

create table deals (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  account_id uuid,
  name text not null check (char_length(name) between 1 and 160),
  stage text not null default 'discovery' check (stage in ('discovery','evaluation','proposal','negotiation','won','lost')),
  amount numeric(14,2) not null default 0 check (amount >= 0),
  close_date date,
  next_step text not null default '',
  decision_maker text not null default '',
  budget text not null default '',
  decision_process text not null default '',
  competitor text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (org_id, id),
  foreign key (org_id, account_id) references accounts (org_id, id) on delete set null (account_id)
);

create table contacts (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  account_id uuid,
  deal_id uuid,
  name text not null check (char_length(name) between 1 and 160),
  email text not null default '',
  title text not null default '',
  role text not null default '',
  created_at timestamptz not null default now(),
  foreign key (org_id, account_id) references accounts (org_id, id) on delete set null (account_id),
  foreign key (org_id, deal_id) references deals (org_id, id) on delete set null (deal_id)
);

create table calls (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  deal_id uuid,
  created_by uuid,
  title text not null check (char_length(title) between 1 and 200),
  call_date date not null default current_date,
  transcript text not null default '',
  status text not null default 'processing' check (status in ('processing','ready','failed')),
  error text,
  summary jsonb,
  created_at timestamptz not null default now(),
  unique (org_id, id),
  foreign key (org_id, deal_id) references deals (org_id, id) on delete set null (deal_id)
);

create table tasks (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  deal_id uuid,
  call_id uuid,
  title text not null check (char_length(title) between 1 and 300),
  owner text not null default 'us' check (owner in ('us','buyer')),
  due_date date,
  done boolean not null default false,
  created_at timestamptz not null default now(),
  foreign key (org_id, deal_id) references deals (org_id, id) on delete cascade,
  foreign key (org_id, call_id) references calls (org_id, id) on delete cascade
);

create table field_suggestions (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  call_id uuid not null,
  deal_id uuid not null,
  field text not null check (field in ('amount','stage','close_date','next_step','decision_maker','budget','decision_process','competitor')),
  old_value text not null default '',
  new_value text not null,
  evidence text not null default '',
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  foreign key (org_id, deal_id) references deals (org_id, id) on delete cascade,
  foreign key (org_id, call_id) references calls (org_id, id) on delete cascade
);

-- Generated documents: emails, briefs, coaching reviews, plans, business cases.
create table outputs (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  deal_id uuid,
  call_id uuid,
  kind text not null check (kind in ('email','brief','coaching','play','business_case')),
  title text not null,
  body text not null,
  created_at timestamptz not null default now(),
  foreign key (org_id, deal_id) references deals (org_id, id) on delete cascade,
  foreign key (org_id, call_id) references calls (org_id, id) on delete cascade
);

create table chat_messages (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  user_id uuid not null,
  role text not null check (role in ('user','assistant')),
  content text not null,
  sources jsonb not null default '[]',
  created_at timestamptz not null default now()
);

-- Reusable items: templates, team plays and saved prompts.
create table library_items (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  kind text not null check (kind in ('email_template','summary_template','play','prompt')),
  name text not null check (char_length(name) between 1 and 160),
  body text not null check (char_length(body) <= 4000),
  created_at timestamptz not null default now()
);

create table snippets (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  call_id uuid,
  collection text not null default 'General',
  quote text not null check (char_length(quote) between 1 and 3000),
  note text not null default '',
  created_at timestamptz not null default now(),
  foreign key (org_id, call_id) references calls (org_id, id) on delete cascade
);

create table notifications (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  message text not null,
  href text not null default '/app',
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table api_keys (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  name text not null,
  prefix text not null,
  key_hash text not null unique,
  revoked boolean not null default false,
  created_at timestamptz not null default now()
);

create table webhooks (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  url text not null check (url like 'https://%'),
  secret text not null default encode(sha256(gen_random_uuid()::text::bytea), 'hex'),
  created_at timestamptz not null default now()
);

create table subscriptions (
  org_id uuid primary key references organizations on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','pro','business')),
  status text not null default 'active' check (status in ('active','past_due','canceled')),
  stripe_customer_id text,
  stripe_subscription_id text,
  updated_at timestamptz not null default now()
);

create table usage_events (
  id bigint generated always as identity primary key,
  org_id uuid not null references organizations on delete cascade,
  kind text not null,
  credits int not null default 0,
  created_at timestamptz not null default now()
);

create table stripe_events (id text primary key, created_at timestamptz not null default now());

create table lead_requests (
  id uuid primary key default gen_random_uuid(),
  kind text not null,
  name text not null,
  email text not null,
  company text not null default '',
  message text not null,
  created_at timestamptz not null default now()
);

create index on deals (org_id, stage);
create index on contacts (org_id, deal_id);
create index on calls (org_id, created_at desc);
create index on calls (org_id, deal_id);
create index on tasks (org_id, done, due_date);
create index on field_suggestions (org_id, call_id);
create index on outputs (org_id, kind, created_at desc);
create index on chat_messages (org_id, user_id, created_at);
create index on usage_events (org_id, created_at);
create index on subscriptions (stripe_subscription_id);

-- ---------- helpers ----------
create function is_member(o uuid) returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from memberships where org_id = o and user_id = auth.uid()) $$;

create function is_admin(o uuid) returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from memberships where org_id = o and user_id = auth.uid() and role in ('owner','admin')) $$;

-- Called after sign-in: joins an invited workspace (confirmed email only) or creates one.
create function ensure_workspace() returns uuid language plpgsql security definer set search_path = public as $$
declare u record; o uuid; inv record;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  perform pg_advisory_xact_lock(hashtext(auth.uid()::text));
  select org_id into o from memberships where user_id = auth.uid();
  if o is not null then return o; end if;
  select id, email, email_confirmed_at, raw_user_meta_data as meta into u from auth.users where id = auth.uid();
  if u.email_confirmed_at is not null then
    select * into inv from invites where email = lower(u.email) order by created_at limit 1;
  end if;
  if inv.id is not null then
    o := inv.org_id;
    insert into memberships (org_id, user_id, role, email, full_name) values (o, u.id, inv.role, u.email, coalesce(u.meta->>'full_name',''));
    delete from invites where id = inv.id;
  else
    insert into organizations (name) values (left(coalesce(nullif(u.meta->>'company',''), 'My workspace'), 120)) returning id into o;
    insert into memberships (org_id, user_id, role, email, full_name) values (o, u.id, 'owner', u.email, coalesce(u.meta->>'full_name',''));
    insert into subscriptions (org_id) values (o);
  end if;
  return o;
end $$;

-- Atomic usage metering for the current calendar month. Server (service role) only.
create function consume_usage(o uuid, k text, cost int, lim int) returns boolean language plpgsql security definer set search_path = public as $$
declare used int;
begin
  perform pg_advisory_xact_lock(hashtext(o::text));
  if k = 'call' then
    select count(*) into used from usage_events where org_id = o and kind = 'call' and created_at >= date_trunc('month', now());
    if used + 1 > lim then return false; end if;
  else
    select coalesce(sum(credits),0) into used from usage_events where org_id = o and created_at >= date_trunc('month', now());
    if used + cost > lim then return false; end if;
  end if;
  insert into usage_events (org_id, kind, credits) values (o, k, cost);
  return true;
end $$;

revoke all on function consume_usage(uuid, text, int, int) from public, anon, authenticated;
grant execute on function consume_usage(uuid, text, int, int) to service_role;
revoke all on function ensure_workspace() from public, anon;
grant execute on function ensure_workspace() to authenticated;

-- ---------- row level security ----------
do $$
declare t text;
begin
  foreach t in array array['organizations','memberships','invites','accounts','deals','contacts','calls','tasks','field_suggestions','outputs','chat_messages','library_items','snippets','notifications','api_keys','webhooks','subscriptions','usage_events','stripe_events','lead_requests']
  loop execute format('alter table %I enable row level security', t); end loop;
  foreach t in array array['accounts','deals','contacts','calls','tasks','field_suggestions','outputs','library_items','snippets','notifications']
  loop execute format('create policy member_all on %I for all to authenticated using (is_member(org_id)) with check (is_member(org_id))', t); end loop;
  foreach t in array array['invites','api_keys','webhooks']
  loop execute format('create policy admin_all on %I for all to authenticated using (is_admin(org_id)) with check (is_admin(org_id))', t); end loop;
end $$;

create policy org_read on organizations for select to authenticated using (is_member(id));
create policy org_update on organizations for update to authenticated using (is_admin(id)) with check (is_admin(id));
create policy m_read on memberships for select to authenticated using (is_member(org_id));
create policy m_delete on memberships for delete to authenticated using (is_admin(org_id) and role <> 'owner');
create policy chat_own on chat_messages for all to authenticated using (user_id = auth.uid() and is_member(org_id)) with check (user_id = auth.uid() and is_member(org_id));
create policy sub_read on subscriptions for select to authenticated using (is_member(org_id));
create policy usage_read on usage_events for select to authenticated using (is_member(org_id));
-- stripe_events and lead_requests have no policies: service role only.

-- Table access for signed-in users and the server. Row level security (schema.sql) decides which rows.
-- Needed because newer Supabase projects do not grant this automatically. Safe to run more than once.
grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to authenticated, service_role;
grant usage, select on all sequences in schema public to authenticated, service_role;
