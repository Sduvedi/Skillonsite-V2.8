create table organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null
);

alter table profiles add column org_id uuid references organizations(id);

-- Allow users to read/write profiles in same org
create policy "Org members can read profiles" on profiles
  for select using (auth.uid() = id or org_id = (select org_id from profiles where id = auth.uid()));

create policy "Org members can see org bookings" on bookings
  for select using (
    seeker_id = auth.uid() or provider_id = auth.uid() or
    (select org_id from profiles where id = seeker_id) = (select org_id from profiles where id = auth.uid())
  );