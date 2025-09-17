create table tasks (
  id uuid primary key default gen_random_uuid(),
  title text,
  description text,
  location text,
  created_by uuid references profiles(id),
  created_at timestamp default now()
);

create table offers (
  id uuid primary key default gen_random_uuid(),
  task_id uuid references tasks(id),
  provider_id uuid references profiles(id),
  amount numeric,
  status text check (status in ('pending', 'accepted', 'declined')) default 'pending',
  created_at timestamp default now()
);

create table messages (
  id uuid primary key default gen_random_uuid(),
  from_id uuid references profiles(id),
  to_id uuid references profiles(id),
  message text,
  created_at timestamp default now()
);