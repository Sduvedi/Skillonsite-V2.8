import { createServerClient } from '@supabase/auth-helpers-nextjs';

export default async function handler(req, res) {
  const supabase = createServerClient({ req, res });
  const query = req.query.q?.toLowerCase() || '';

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'provider');

  if (error) return res.status(500).json({ error });

  const filtered = data.filter(p =>
    p.full_name?.toLowerCase().includes(query) ||
    p.service?.toLowerCase().includes(query)
  );

  res.status(200).json(filtered);
}