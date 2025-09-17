create table reviews (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid references profiles(id),
  seeker_id uuid references profiles(id),
  rating int check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamp default now()
);