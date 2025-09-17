import { createServerClient } from '@supabase/auth-helpers-nextjs';
import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const supabase = createServerClient({ req, res });
  const {
    provider_id,
    service,
    scheduled_time
  } = req.body;

  const {
    data: { user }
  } = await supabase.auth.getUser();

  const { data, error } = await supabase.from('bookings').insert([
    {
      seeker_id: user.id,
      provider_id,
      service,
      scheduled_time
    }
  ]);

  if (error) return res.status(400).json({ error });
  res.status(200).json({ booking: data });
}