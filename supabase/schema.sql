create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text check (role in ('seeker', 'provider')),
  created_at timestamp with time zone default timezone('utc', now())
);

create table bookings (
  id uuid primary key default gen_random_uuid(),
  seeker_id uuid references profiles(id),
  provider_id uuid references profiles(id),
  service text,
  status text check (status in ('requested', 'accepted', 'declined')) default 'requested',
  scheduled_time timestamp,
  created_at timestamp with time zone default timezone('utc', now())
);