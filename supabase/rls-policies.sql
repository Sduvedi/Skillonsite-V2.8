-- Enable RLS
alter table profiles enable row level security;
alter table bookings enable row level security;

-- Allow users to see/edit their own profile
create policy "Users can manage their profile" on profiles
  for all using (auth.uid() = id);

-- Allow seekers to see their bookings
create policy "Seekers can read their bookings" on bookings
  for select using (auth.uid() = seeker_id);

-- Allow providers to see their bookings
create policy "Providers can read their bookings" on bookings
  for select using (auth.uid() = provider_id);