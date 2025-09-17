export default async function handler(_, res) {
  const policies = [
    'profiles: auth.uid() = id',
    'bookings (seeker): auth.uid() = seeker_id',
    'bookings (provider): auth.uid() = provider_id',
    'admin has full access to all tables'
  ];
  res.status(200).json(policies);
}